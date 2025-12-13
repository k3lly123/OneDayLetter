const db = require('../config/db');
const { sendEmail } = require('../services/email');

exports.getAllLetters = async (req, res, next) => {
    try {
        const result = await db.query(
            'SELECT * FROM letters ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
};

exports.sendLetterNow = async (req, res, next) => {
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
        next(err);
    }
};
