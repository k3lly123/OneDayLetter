const { Pool } = require('pg');
require('dotenv').config();

console.log('Testing Database Connection...');
console.log('Using connection string:', process.env.DATABASE_URL ? 'Loaded (hidden)' : 'MISSING');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

(async () => {
    try {
        const res = await pool.query('SELECT NOW()');
        console.log('Connection Successful!', res.rows[0]);
        process.exit(0);
    } catch (err) {
        console.error('Connection Failed:', err);
        process.exit(1);
    }
})();
