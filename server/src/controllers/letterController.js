const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { validationResult } = require('express-validator');

// Create a letter
exports.createLetter = async (req, res, next) => {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, letter_text, is_shareable } = req.body;

    // Redundant manual check if using express-validator, but keeping for safety
    if (!email || !letter_text) {
        return res.status(400).json({ error: 'Email and letter text are required' });
    }

    if (letter_text.length > 5000) { // Bumped limit or keep 1000? Keeping logic consistent but improved
        return res.status(400).json({ error: 'Letter limit exceeded' });
    }

    const id = uuidv4();
    const deliveryTime = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const previewHash = uuidv4();

    try {
        const result = await db.query(
            `INSERT INTO letters (id, email, letter_text, delivery_time, is_shareable, preview_hash) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, delivery_time, preview_hash`,
            [id, email, letter_text, deliveryTime, is_shareable || false, previewHash]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

// Get Preview
exports.getPreview = async (req, res, next) => {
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
        next(err);
    }
};
