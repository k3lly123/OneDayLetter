const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
const db = require('./db');
const { sendEmail } = require('./email');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes

// 1. Create a letter
app.post('/api/letters', async (req, res) => {
    const { email, letter_text, is_shareable } = req.body;

    if (!email || !letter_text) {
        return res.status(400).json({ error: 'Email and letter text are required' });
    }

    if (letter_text.length > 1000) {
        return res.status(400).json({ error: 'Letter must be 1000 characters or less' });
    }

    // Delivery time = now + 24 hours
    const deliveryTime = new Date(Date.now() + 24 * 60 * 60 * 1000);
    // const deliveryTime = new Date(Date.now() + 1 * 60 * 1000); // Debug: 1 minute

    try {
        const result = await db.query(
            `INSERT INTO letters (email, letter_text, delivery_time, is_shareable) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, delivery_time, preview_hash`,
            [email, letter_text, deliveryTime, is_shareable || false]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// 2. Get preview (only if shareable or for the author - simplified for MVP to just shareable link check)
app.get('/api/letters/preview/:hash', async (req, res) => {
    const { hash } = req.params;
    try {
        const result = await db.query(
            'SELECT letter_text, created_at, delivery_time FROM letters WHERE preview_hash = $1',
            [hash]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Letter not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// 3. Admin - List all letters
app.get('/api/admin/letters', async (req, res) => {
    // In a real app, you'd add authentication here
    try {
        const result = await db.query(
            'SELECT * FROM letters ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// 4. Admin - Force send a letter
app.post('/api/admin/letters/:id/send', async (req, res) => {
    const { id } = req.params;
    try {
        // Get letter details
        const letterRes = await db.query('SELECT * FROM letters WHERE id = $1', [id]);
        if (letterRes.rows.length === 0) {
            return res.status(404).json({ error: 'Letter not found' });
        }
        const letter = letterRes.rows[0];

        // Send email
        const success = await sendEmail(
            letter.email,
            'Your OneDayLetter has arrived',
            letter.letter_text,
            `<div style="font-family: serif; padding: 20px; background-color: #f9f9f9;">
         <p>You wrote this to yourself 24 hours ago:</p>
         <hr/>
         <p style="white-space: pre-wrap;">${letter.letter_text}</p>
       </div>`
        );

        if (success) {
            await db.query('UPDATE letters SET delivered = TRUE WHERE id = $1', [id]);
            res.json({ message: 'Letter sent successfully' });
        } else {
            res.status(500).json({ error: 'Failed to send email' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Cron Job: Check every 5 minutes (or 1 min for MVP demo)
cron.schedule('*/5 * * * *', async () => {
    console.log('Running cron job: Checking for letters to deliver...');
    try {
        const result = await db.query(
            `SELECT * FROM letters 
       WHERE delivery_time <= NOW() AND delivered = FALSE`
        );

        for (const letter of result.rows) {
            console.log(`Sending letter ${letter.id} to ${letter.email}`);
            const success = await sendEmail(
                letter.email,
                'Your OneDayLetter has arrived',
                letter.letter_text,
                `<div style="font-family: serif; padding: 20px; background-color: #f9f9f9; color: #333;">
           <p style="font-style: italic; color: #666;">You wrote this 24 hours ago...</p>
           <br/>
           <div style="background: #fff; padding: 20px; border: 1px solid #eee; border-radius: 4px;">
             <p style="white-space: pre-wrap; font-size: 16px; line-height: 1.6;">${letter.letter_text}</p>
           </div>
         </div>`
            );

            if (success) {
                await db.query('UPDATE letters SET delivered = TRUE WHERE id = $1', [letter.id]);
            }
        }
    } catch (err) {
        console.error('Error in cron job:', err);
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
