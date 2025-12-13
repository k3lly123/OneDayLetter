const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const letterController = require('../controllers/letterController');

// Validation rules
const letterValidation = [
    body('email').isEmail().withMessage('Must be a valid email address'),
    body('letter_text').isLength({ min: 10, max: 5000 }).withMessage('Letter must be between 10 and 5000 characters')
];

// Routes
router.post('/', letterValidation, letterController.createLetter);
router.get('/preview/:hash', letterController.getPreview);

module.exports = router;
