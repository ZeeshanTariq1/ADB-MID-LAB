const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');
const FlightPosition = require('../models/FlightPosition');


router.post('/position', async (req, res) => {
  try {
    console.log('Received position data:', req.body);
    
    const {
      flightNumber,
      latitude,
      longitude,
      altitude,
      speed,
      heading,
      source = 'unknown'
    } = req.body;

    
    if (!flightNumber || latitude === undefined || longitude === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: flightNumber, latitude, longitude'
      });
    }

    let flight = await Flight.findOne({ flightNumber });
    if (!flight) {
      return res.status(404).json({
        success: false,
        error: 'Flight not found. Please create flight first.'
      });
    }

   
    if (flight.status === 'scheduled') {
      flight.status = 'active';
      flight.actualDeparture = new Date();
      await flight.save();
    }

   
    const position = new FlightPosition({
      flightId: flight._id,
      flightNumber,
      latitude,
      longitude,
      altitude: altitude || 0,
      speed: speed || 0,
      heading: heading || 0,
      source
    });

    await position.save();

    res.status(201).json({
      success: true,
      data: position
    });
  } catch (error) {
    console.error('Error in position endpoint:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});


router.get('/:flightNumber', async (req, res) => {
  try {
    const { flightNumber } = req.params;
    console.log('Getting tracking for flight:', flightNumber);

    const positions = await FlightPosition.find({ flightNumber })
      .sort({ timestamp: 1 })
      .select('timestamp latitude longitude altitude speed heading');

    const flight = await Flight.findOne({ flightNumber });

    if (!flight) {
      return res.status(404).json({
        success: false,
        error: 'Flight not found'
      });
    }

    res.json({
      success: true,
      data: {
        flight,
        positions
      }
    });
  } catch (error) {
    console.error('Error in tracking endpoint:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});


router.get('/:flightNumber/current', async (req, res) => {
  try {
    const { flightNumber } = req.params;

    const position = await FlightPosition.findOne({ flightNumber })
      .sort({ timestamp: -1 });

    if (!position) {
      return res.status(404).json({
        success: false,
        error: 'No position data found for this flight'
      });
    }

    res.json({
      success: true,
      data: position
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});


router.delete('/position/:id', async(req,res)=>{
  try{
    const position = await FlightPosition.findByIdAndDelete(req.params.id);
    if (!position) {
      return res.status(404).json({
        success: false,
        error: 'Flight position not found'
      });
    }
    res.json({
      success: true,
      message: 'Flight position deleted successfully',
      data: position
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;