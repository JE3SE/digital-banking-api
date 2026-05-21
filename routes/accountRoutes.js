const express = require('express');
const router = express.Router();
const { nameEnquiry, transferFunds, getAllAccounts } = require('../controllers/accountController');

// GET route to fetch ALL accounts (Use this to find your lost account numbers!)
router.get('/', getAllAccounts);

// GET route for Name Enquiry
router.get('/name-enquiry/:accountNumber', nameEnquiry);

// POST route for Transfers
router.post('/transfer', transferFunds);

module.exports = router;