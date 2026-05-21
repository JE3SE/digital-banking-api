const express = require('express');
const router = express.Router();
const { getHistory } = require('../controllers/transactionController');

// GET route for fetching isolated history
router.get('/history/:userId', getHistory);

module.exports = router;