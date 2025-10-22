const mongoose = require('mongoose');

const flightPositionSchema = new mongoose.Schema({
  flightId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Flight',
    required: true
  },
  flightNumber: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    required: true,
    default: Date.now
  },
  latitude: {
    type: Number,
    required: true,
    min: -90,
    max: 90
  },
  longitude: {
    type: Number,
    required: true,
    min: -180,
    max: 180
  },
  altitude: {
    type: Number,
    required: true
  },
  speed: {
    type: Number,
    required: true
  },
  heading: {
    type: Number,
    min: 0,
    max: 360
  },
  source: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('FlightPosition', flightPositionSchema);