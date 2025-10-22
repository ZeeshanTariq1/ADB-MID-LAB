const mongoose = require('mongoose');

const trackingPointSchema = new mongoose.Schema({
  timestamp: Date,
  latitude: Number,
  longitude: Number,
  altitude: Number,
  speed: Number,
  heading: Number
});

const flightLogSchema = new mongoose.Schema({
  flightId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Flight',
    required: true
  },
  flightNumber: {
    type: String,
    required: true
  },
  airline: String,
  origin: String,
  destination: String,
  aircraftType: String,
  scheduledDeparture: Date,
  scheduledArrival: Date,
  actualDeparture: Date,
  actualArrival: Date,
  trackingData: [trackingPointSchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('FlightLog', flightLogSchema);