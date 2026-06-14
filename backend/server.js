const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB Atlas connection established successfully'))
.catch((err) => console.log('MongoDB connection error: ', err));

// Fallback Route
app.get('/', (req, res) => {
    res.send('Grocery Store Management API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
