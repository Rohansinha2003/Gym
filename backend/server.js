const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/gym-vending')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Routes
const productRoutes = require('./routes/productRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const iotRoutes = require('./routes/iotRoutes');

app.use('/api/products', productRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/iot', iotRoutes);

app.get('/', (req, res) => {
    res.send('Gym Vending Machine API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
