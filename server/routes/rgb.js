const express = require('express');
const rgbService = require('../services/rgbService');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all RGB devices
router.get('/devices', auth, async (req, res) => {
  try {
    const devices = await rgbService.getDevices();
    res.json({
      connected: rgbService.connected,
      devices: devices.map(d => ({
        id: d.id,
        name: d.name,
        type: d.type,
        vendor: d.vendor,
        description: d.description,
        location: d.location,
      }))
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching RGB devices',
      connected: false,
      devices: []
    });
  }
});

// Reconnect to OpenRGB
router.post('/reconnect', auth, async (req, res) => {
  try {
    const connected = await rgbService.connect();
    res.json({ 
      success: connected, 
      message: connected ? 'Connected to OpenRGB' : 'Failed to connect to OpenRGB'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
