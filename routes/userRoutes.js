const express = require('express');
const router = express.Router();
const { onboardCustomer } = require('../controllers/userController');

// POST route for onboarding
router.post('/onboard', onboardCustomer);

module.exports = router;