const express = require('express');
const Promo = require('../models/Promo');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all active promos
router.get('/', auth, async (req, res) => {
  try {
    const promos = await Promo.find({ active: true });
    res.json(promos);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Claim promo
router.post('/claim/:promoId', auth, async (req, res) => {
  try {
    const promo = await Promo.findById(req.params.promoId);
    if (!promo || !promo.active) {
      return res.status(404).json({ message: 'Promo not found' });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Initialize promo_claimed if it doesn't exist
    if (!user.promo_claimed) {
      user.promo_claimed = [];
    }

    const alreadyClaimed = user.promo_claimed.some(
      p => p.promoId === req.params.promoId
    );

    if (alreadyClaimed) {
      return res.status(400).json({ message: 'You Already Claimed this Promo' });
    }

    if (promo.maxClaims && promo.currentClaims >= promo.maxClaims) {
      return res.status(400).json({ message: 'Promo Limit Reached' });
    }

    user.promo_claimed.push({
      promoId: req.params.promoId,
      claimedAt: new Date()
    });

    promo.currentClaims += 1;

    await user.save();
    await promo.save();

    res.json({ message: 'Promo claimed successfully', code: promo.code });
  } catch (error) {
    console.error('Error claiming promo:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

module.exports = router;
