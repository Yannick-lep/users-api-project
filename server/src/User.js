const mongoose = require('mongoose');

// Adresse comme sous-document sans _id
const AddressSchema = new mongoose.Schema({
  street: { type: String, required: true },
  city: { type: String, required: true },
  country: { type: String, required: true }
}, { _id: false });

const UserSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /\S+@\S+\.\S+/
  },
  age: { type: Number, required: true, min: 0, max: 120 },
  address: { type: AddressSchema, required: true },
  avatar: { type: String, default: null }
}, {
  timestamps: true
});


UserSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('User', UserSchema);
