const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  birthdate: {
    type: Date,
    required: true
  },
  promo_claimed: [{
    promoId: String,
    claimedAt: Date
  }],
  systemInfo: {
    cpu: {
      manufacturer: { type: String, default: '' },
      brand: { type: String, default: '' },
      cores: { type: Number, default: 0 },
      speed: { type: Number, default: 0 }
    },
    ram: {
      total: { type: Number, default: 0 }
    },
    gpu: [{
      model: { type: String, default: '' },
      vram: { type: Number, default: 0 },
      vendor: { type: String, default: '' }
    }],
    motherboard: {
      manufacturer: { type: String, default: '' },
      model: { type: String, default: '' }
    },
    storage: [{
      type: { type: String, default: '' },
      name: { type: String, default: '' },
      size: { type: Number, default: 0 }
    }]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
