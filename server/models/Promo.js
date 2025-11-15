const mongoose = require('mongoose');

const promoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  game: String,
  code: String,
  imageUrl: String,
  expiresAt: Date,
  maxClaims: Number,
  currentClaims: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Promo', promoSchema);
