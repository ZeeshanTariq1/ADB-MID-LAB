const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const flightRoutes = require('./src/routes/flights');
const trackingRoutes = require('./src/routes/tracking');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/flight_tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Basic test route
app.get('/', (req, res) => {
  res.json({ message: 'Flight Tracker API is running!' });
});

// Import routes

// Use routes - MAKE SURE THESE LINES ARE PRESENT
app.use('/api/flights', flightRoutes);
app.use('/api/tracking', trackingRoutes);  

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});