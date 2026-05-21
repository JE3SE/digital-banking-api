const Account = require('../models/Account');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// 1. Name Enquiry Logic
exports.nameEnquiry = async (req, res) => {
    try {
        const { accountNumber } = req.params;

        const account = await Account.findOne({ accountNumber }).populate('userId', 'fullName');

        if (!account) {
            return res.status(404).json({ message: 'Account not found locally' });
        }

        res.status(200).json({
            message: 'Account verified',
            accountName: account.userId.fullName,
            accountNumber: account.accountNumber,
            bankName: account.bankName
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during Name Enquiry' });
    }
};

// 2. Transfer Funds Logic
exports.transferFunds = async (req, res) => {
    try {
        const { senderAccountNumber, receiverAccountNumber, amount } = req.body;

        if (amount <= 0) return res.status(400).json({ message: 'Amount must be greater than zero' });
        if (senderAccountNumber === receiverAccountNumber) {
            return res.status(400).json({ message: 'Cannot transfer to the same account' });
        }

        const senderAccount = await Account.findOne({ accountNumber: senderAccountNumber });
        const receiverAccount = await Account.findOne({ accountNumber: receiverAccountNumber });

        if (!senderAccount) return res.status(404).json({ message: 'Sender account not found' });
        if (!receiverAccount) return res.status(404).json({ message: 'Receiver account not found' });

        if (senderAccount.balance < amount) {
            return res.status(400).json({ message: 'Insufficient funds' });
        }

        senderAccount.balance -= amount;
        receiverAccount.balance += amount;

        await senderAccount.save();
        await receiverAccount.save();

        const generateRef = 'TXN-' + Date.now();
        const transaction = new Transaction({
            senderId: senderAccount.userId,
            receiverAccountNumber: receiverAccount.accountNumber,
            amount,
            type: 'Intra-bank',
            status: 'Successful',
            reference: generateRef
        });
        await transaction.save();

        res.status(200).json({
            message: 'Transfer successful',
            transaction,
            newBalance: senderAccount.balance
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during transfer' });
    }
};

// 3. Get All Accounts (Perfect for finding lost account numbers!)
exports.getAllAccounts = async (req, res) => {
    try {
        // Fetch all accounts and attach the user's name and email
        const accounts = await Account.find().populate('userId', 'fullName email');
        res.status(200).json(accounts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching accounts' });
    }
};