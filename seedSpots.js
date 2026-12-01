import mongoose from 'mongoose';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import TouristSpot from './backend/models/TouristSpot_fixed.js';

const backendRequire = createRequire(new URL('./backend/package.json', import.meta.url));
const projectDirectory = path.dirname(fileURLToPath(import.meta.url));
backendRequire('dotenv').config({ path: path.join(projectDirectory, 'backend', '.env') });

async function seedSpots() {
  const mongodbUri = process.env.MONGODB_URI;
  if (!mongodbUri) {
    throw new Error('MONGODB_URI environment variable is required');
  }

  await mongoose.connect(mongodbUri);

  try {
    const spots = [
      {
        name: "Betla National Park",
        location: "Jharkhand, India",
        description: "A beautiful wildlife sanctuary.",
        images: ["https://example.com/betla1.jpg", "https://example.com/betla2.jpg"],
        price: 100
      },
      {
        name: "Netarhat Hill Station",
        location: "Jharkhand, India",
        description: "A scenic hill station.",
        images: ["https://example.com/netarhat1.jpg"],
        price: 120
      },
      {
        name: "Hazaribagh Wildlife Sanctuary",
        location: "Jharkhand, India",
        description: "Wildlife and nature reserve.",
        images: ["https://example.com/hazaribagh1.jpg"],
        price: 90
      },
      {
        name: "Rajrappa Temple",
        location: "Jharkhand, India",
        description: "Famous temple and pilgrimage site.",
        images: ["https://example.com/rajrappa1.jpg"],
        price: 50
      }
    ];

    for (const spotData of spots) {
      const spot = new TouristSpot(spotData);
      await spot.save();
      console.log(`Inserted: ${spot.name}`);
    }

    console.log('Seeding complete.');
  } finally {
    await mongoose.disconnect();
  }
}

seedSpots().catch(err => {
  console.error('Error seeding spots:', err);
  process.exitCode = 1;
});
