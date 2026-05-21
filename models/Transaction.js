const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiverAccountNumber: { type: String, required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['Intra-bank', 'Inter-bank'], required: true }, // [cite: 24]
    status: { type: String, enum: ['Pending', 'Successful', 'Failed'], default: 'Successful' },
    reference: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', TransactionSchema);