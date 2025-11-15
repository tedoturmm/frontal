import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Promo from './models/Promo.js';

dotenv.config();

const promos = [
  {
    title: 'CHEAPDUO',
    description: 'Get a 30% discount when buying on cheapduo.com! Limited time offer.',
    game: 'Cyberpunk 2077',
    code: 'Q3TSW4RYB-NJ45KDF89-3FEV8LHQJ',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop',
    expiresAt: new Date('2025-12-14T18:48:05.225Z'),
    maxClaims: 100,
    currentClaims: 1,
    active: true
  },
  {
    title: 'BLACKFRIDAY',
    description: 'Get a 50% discount when buying on gameshop.com! Limited time offer.',
    game: 'Red Dead Redemption 2',
    code: 'BF2025-RDR2-50OFF-XMAS',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=200&fit=crop',
    expiresAt: new Date('2025-11-30T23:59:59.000Z'),
    maxClaims: 100,
    currentClaims: 5,
    active: true
  },
  {
    title: 'WINTERSALE',
    description: 'Get a 35% discount when buying on steamsale.com! Limited time offer.',
    game: 'Elden Ring',
    code: 'WINTER35-ELDEN-RING-2025',
    imageUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=200&fit=crop',
    expiresAt: new Date('2026-01-31T23:59:59.000Z'),
    maxClaims: 100,
    currentClaims: 3,
    active: true
  },
  {
    title: 'HOLIDAY2025',
    description: 'Get a 40% discount when buying on epicstore.com! Limited time offer.',
    game: 'Baldur\'s Gate 3',
    code: 'HOLIDAY-BG3-40PERCENT',
    imageUrl: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=200&fit=crop',
    expiresAt: new Date('2025-12-25T23:59:59.000Z'),
    maxClaims: 100,
    currentClaims: 2,
    active: true
  },
  {
    title: 'SPACEDEAL',
    description: 'Get a 45% discount when buying on bethesda.com! Limited time offer.',
    game: 'Starfield',
    code: 'SPACE45-STARFIELD-DEAL',
    imageUrl: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=200&fit=crop',
    expiresAt: new Date('2025-12-15T23:59:59.000Z'),
    maxClaims: 100,
    currentClaims: 7,
    active: true
  },
  {
    title: 'MAGICMONDAY',
    description: 'Get a 40% discount when buying on wbgames.com! Limited time offer.',
    game: 'Hogwarts Legacy',
    code: 'MAGIC40-HOGWARTS-MON',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop',
    expiresAt: new Date('2025-12-25T23:59:59.000Z'),
    maxClaims: 100,
    currentClaims: 4,
    active: true
  },
  {
    title: 'GODOFWAR',
    description: 'Get a 35% discount when buying on playstation.com! Limited time offer.',
    game: 'God of War Ragnarök',
    code: 'GOW35-RAGNAROK-NORSE',
    imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=200&fit=crop',
    expiresAt: new Date('2025-12-10T23:59:59.000Z'),
    maxClaims: 100,
    currentClaims: 6,
    active: true
  },
  {
    title: 'WEBSLINGER',
    description: 'Get a 30% discount when buying on marvel.com! Limited time offer.',
    game: 'Spider-Man 2',
    code: 'SPIDEY30-WEB-SLINGER',
    imageUrl: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=400&h=200&fit=crop',
    expiresAt: new Date('2025-11-28T23:59:59.000Z'),
    maxClaims: 100,
    currentClaims: 8,
    active: true
  }
];

const seedPromos = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/frontal');
    console.log('MongoDB connected');

    // Clear existing promos
    await Promo.deleteMany({});
    console.log('Cleared existing promos');

    // Insert new promos
    await Promo.insertMany(promos);
    console.log('Seeded promos successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding promos:', error);
    process.exit(1);
  }
};

seedPromos();
