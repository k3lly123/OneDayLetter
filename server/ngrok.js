const ngrok = require('ngrok');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

(async function () {
    try {
        const url = await ngrok.connect({
            proto: 'http',
            addr: PORT,
            authtoken: process.env.NGROK_AUTH_TOKEN // Optional: from env
        });
        console.log(`\n >>> Ngrok Tunnel Created: ${url} <<<\n`);
        console.log(`Update your CLIENT .env with: VITE_API_DIR=${url}`);
    } catch (err) {
        console.error('Error starting ngrok:', err);
    }
})();
