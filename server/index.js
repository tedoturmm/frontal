require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const promoRoutes = require('./routes/promo');
const rgbRoutes = require('./routes/rgb');
const rgbService = require('./services/rgbService');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/frontal')
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/promo', promoRoutes);
app.use('/api/rgb', rgbRoutes);

// Initialize RGB service
rgbService.connect().catch(err => {
  console.log('OpenRGB will be available when started');
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
