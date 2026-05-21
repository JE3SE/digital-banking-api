require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

// Import Routes
const userRoutes = require('./routes/userRoutes');
const accountRoutes = require('./routes/accountRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

// Connect to MongoDB Atlas
connectDB();

// Mount the Routes
app.use('/api/users', userRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/transactions', transactionRoutes);

// Health check route
app.get('/', (req, res) => {
    res.send('Digital Banking API is Online');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));