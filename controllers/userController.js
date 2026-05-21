const User = require('../models/User');
const Account = require('../models/Account');

exports.onboardCustomer = async (req, res) => {
    try {
        const { fullName, email, identityNumber, identityType } = req.body;

        // 1. Check if user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // 2. TODO: Call NibssByPhoenix API here to verify BVN/NIN later
        // For now, we will assume it's verified so we can keep building!
        const isVerified = true; 

        if (!isVerified) {
            return res.status(400).json({ message: 'Identity verification failed' });
        }

        // 3. Create the User
        user = new User({
            fullName,
            email,
            identityNumber,
            identityType,
            isVerified
        });
        await user.save();

        // 4. Automatically create their pre-funded account (₦15,000)
        const generateAccountNumber = '00' + Math.floor(Math.random() * 100000000); // Simple random 10-digit generator
        
        const account = new Account({
            userId: user._id,
            accountNumber: generateAccountNumber,
            balance: 15000 
        });
        await account.save();

        res.status(201).json({ 
            message: 'Customer onboarded successfully', 
            user, 
            account 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during onboarding' });
    }
};