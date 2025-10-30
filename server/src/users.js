// server/src/routes/users.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const User = require('./User');

// GET /api/users
// Optionally support ?limit= & ?page= & ?search=
router.get('/', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const skip = (page - 1) * limit;

    // simple search by name or email
    const q = req.query.q;
    let filter = {};
    if (q) {
      const regex = new RegExp(q, 'i');
      filter = { $or: [{ firstName: regex }, { lastName: regex }, { email: regex }] };
    }

    const total = await User.countDocuments(filter);
    const users = await User.find(filter).skip(skip).limit(limit).lean();

    res.json({
      total,
      page,
      limit,
      data: users.map(u => ({
        id: u._id,
        firstName: u.firstName,
        lastName: u.lastName,
        email: u.email,
        age: u.age,
        address: u.address,
        avatar: u.avatar
      }))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});


router.get('/:id', async (req, res) => {
  try {
    // Valider l'ObjectId avant d'interroger la base
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const u = await User.findById(req.params.id).lean();
    if (!u) return res.status(404).json({ message: 'User not found' });
    res.json({
      id: u._id,
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      age: u.age,
      address: u.address,
      avatar: u.avatar
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

