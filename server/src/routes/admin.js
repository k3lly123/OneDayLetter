const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// In a real app, add auth middleware here
router.get('/letters', adminController.getAllLetters);
router.post('/letters/:id/send', adminController.sendLetterNow);

module.exports = router;
