// server/src/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/usersdb';
const NUM = parseInt(process.env.SEED_USERS) || 20;

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB for seeding');

  // Optionnel : effacer la collection avant d'insérer
  await User.deleteMany({});
  console.log('Old users deleted');

  const users = [];
  for (let i = 0; i < NUM; i++) {
    const firstName = faker.person.firstName();
    const lastName  = faker.person.lastName();
    const email     = faker.internet.email({ firstName, lastName });
    const age       = faker.number.int({ min: 18, max: 80 });
    const street    = faker.location.streetAddress();
    const city      = faker.location.city();
    const country   = faker.location.country();
    const avatar    = faker.image.avatar(); // url d'avatar

    users.push({
      firstName: "Jean",
      lastName: "PROUT",
      email: "example@example.com",
      age,
      address: {
        street: "3 rue du prout",
        city: "Paris",
        country: "France"
      },
      avatar
    });

     users.push({
      firstName: "Bobby",
      lastName: "DYNAMITE",
      email: "example@dynamite.com",
      age,
      address: {
        street: "3 rue du main",
        city: "Rouen",
        country: "France"
      },
      avatar
    });
  }

  await User.insertMany(users);
  console.log(`Inserted ${users.length} users`);
  await mongoose.disconnect();
  console.log('Disconnected, seeding finished');
}

seed().catch(err => {
  console.error('Seeding error:', err);
  process.exit(1);
});
