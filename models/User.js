const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    // No real BVN/NIN allowed per instructions
    identityNumber: { type: String, required: true, unique: true }, 
    identityType: { type: String, enum: ['BVN', 'NIN'], required: true },
    isVerified: { type: Boolean, default: false }, 
    onboardedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);