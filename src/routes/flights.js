const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');
const FlightPosition = require('../models/FlightPosition');
const FlightLog = require('../models/FlightLog');


router.get('/', async (req, res) => {
  try {
    const flights = await Flight.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: flights
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

router.get('/:id/log', async(req,res)=>{
  try{
    const flightLog = await FlightLog.findOne({flightId: req.params.id});
    if (!flightLog) {
      return res.status(404).json({
        success: false,
        error: 'Flight log not found'
      });
    }
    res.json({
      success: true,
      message: 'Flight log found successfully',
      data: flightLog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});


router.post('/', async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.status(201).json({
      success: true,
      data: flight
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});




router.post('/:id/complete', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) {
      return res.status(404).json({
        success: false,
        error: 'Flight not found'
      });
    }

    
    const trackingData = await FlightPosition.find({ flightId: flight._id })
      .sort({ timestamp: 1 })
      .select('timestamp latitude longitude altitude speed heading');

  
    const flightLog = new FlightLog({
      flightId: flight._id,
      flightNumber: flight.flightNumber,
      airline: flight.airline,
      origin: flight.origin,
      destination: flight.destination,
      aircraftType: flight.aircraftType,
      scheduledDeparture: flight.scheduledDeparture,
      scheduledArrival: flight.scheduledArrival,
      actualDeparture: flight.actualDeparture,
      actualArrival: flight.actualArrival,
      trackingData: trackingData
    });

    await flightLog.save();

   
    flight.status = 'completed';
    flight.actualArrival = new Date();
    await flight.save();

    
    await FlightPosition.deleteMany({ flightId: flight._id });

    res.json({
      success: true,
      message: 'Flight completed and archived',
      data: flightLog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});




router.delete('/:id/log', async(req,res)=>{
  try{
    const flightLog = await FlightLog.findOneAndDelete({flightId: req.params.id});
    if (!flightLog) {
      return res.status(404).json({
        success: false,
        error: 'Flight log not found'
      });
    }
    res.json({
      success: true,
      message: 'Flight log deleted successfully',
      data: flightLog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});
router.delete('/:id/complete', async (req, res) => {
  try {
    const flightId = req.params.id;

   
    const flight = await Flight.findById(flightId);
    if (!flight) {
      return res.status(404).json({
        success: false,
        error: 'Flight not found'
      });
    }

    const flightNumber = flight.flightNumber;

   
    const deleteResults = await Promise.all([
    
      Flight.findByIdAndDelete(flightId),
      
      
      FlightPosition.deleteMany({ 
        $or: [
          { flightId: flightId },
          { flightNumber: flightNumber }
        ]
      }),
      
      FlightLog.deleteMany({ 
        $or: [
          { flightId: flightId },
          { flightNumber: flightNumber }
        ]
      })
    ]);

    res.json({
      success: true,
      message: 'Flight completely deleted from database',
      data: {
        flightDeleted: deleteResults[0] ? true : false,
        positionsDeleted: deleteResults[1].deletedCount,
        logsDeleted: deleteResults[2].deletedCount,
        flightNumber: flightNumber
      }
    });
  } catch (error) {
    console.error('Error in complete flight deletion:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});


router.delete('/:id', async(req,res)=>{
  try{
    const flight = await Flight.findByIdAndDelete(req.params.id);
    if (!flight) {
      return res.status(404).json({
        success: false,
        error: 'Flight not found'
      });
    }
    res.json({
      success: true,
      message: 'Flight deleted successfully',
      data: flight
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});


module.exports = router;