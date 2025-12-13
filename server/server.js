const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config({ path: './.env' }); // Ensure absolute path or explicit path if needed, usually default is fine but being safe

const errorHandler = require('./src/middleware/errorHandler');
const rateLimiter = require('./src/middleware/rateLimiter');
const lettersRoutes = require('./src/routes/letters');
const adminRoutes = require('./src/routes/admin');
const initCronJobs = require('./src/services/cron');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173', // Vite default
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json()); // Parse JSON bodies
app.use(rateLimiter); // Apply rate limiting globally

// Routes
app.use('/api/letters', lettersRoutes);
app.use('/api/admin', adminRoutes);

// Cron Jobs
initCronJobs();

// Error Handling (Must be last)
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    // Check if ngrok is enabled via specific env var (or logic in separate script)
    if (process.env.USE_NGROK === 'true') {
        console.log('Ngrok tunnel requested...');
    }
});
