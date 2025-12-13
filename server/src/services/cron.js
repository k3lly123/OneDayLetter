const cron = require('node-cron');
const db = require('../config/db');
const { sendEmail } = require('./email');

const initCronJobs = () => {
    // Cron Job: Check every 5 minutes (or 1 min for MVP demo / checking)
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
};

module.exports = initCronJobs;
