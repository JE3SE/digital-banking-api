const Transaction = require('../models/Transaction');
const Account = require('../models/Account');

exports.getHistory = async (req, res) => {
    try {
        // In a fully authenticated app, this ID comes from a JWT token.
        // For this speed-run, we will pass it in the URL parameters.
        const { userId } = req.params; 

        // 1. Find the user's account to get their account number
        const account = await Account.findOne({ userId });
        if (!account) {
            return res.status(404).json({ message: 'Account not found' });
        }

        // 2. Fetch isolated history (Only where they sent OR received money)
        const history = await Transaction.find({
            $or: [
                { senderId: userId },
                { receiverAccountNumber: account.accountNumber }
            ]
        }).sort({ createdAt: -1 }); // -1 puts the newest transactions at the top

        res.status(200).json({
            message: 'Transaction history retrieved',
            count: history.length,
            history
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching history' });
    }
};