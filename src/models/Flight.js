const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  flightNumber: {
    type: String,
    required: true,
    trim: true
  },
  airline: {
    type: String,
    required: true
  },
  origin: {
    type: String,
    required: true,
    maxlength: 3
  },
  destination: {
    type: String,
    required: true,
    maxlength: 3
  },
  aircraftType: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['scheduled', 'active', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  scheduledDeparture: {
    type: Date,
    required: true
  },
  scheduledArrival: {
    type: Date,
    required: true
  },
  actualDeparture: Date,
  actualArrival: Date
}, {
  timestamps: true
});

module.exports = mongoose.model('Flight', flightSchema);