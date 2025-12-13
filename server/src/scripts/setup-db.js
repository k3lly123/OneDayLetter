const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const schemaPath = path.join(__dirname, '../database/schema.sql');

(async () => {
    try {
        console.log('🔌 Connecting to database...');
        const client = await pool.connect();

        console.log('📄 Reading schema...');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        console.log('⚡ Execute schema...');
        // Split commands if necessary or run as whole
        await client.query(schema);

        console.log('✅ Database setup successfully!');
        client.release();
        process.exit(0);
    } catch (err) {
        console.error('❌ Database setup failed:', err.message);
        if (err.message.includes('does not exist')) {
            console.error('\n⚠️  It looks like the database name in .env might not exist.');
            console.error('   Please create it manually: `createdb onedayletter`');
        }
        process.exit(1);
    }
})();
