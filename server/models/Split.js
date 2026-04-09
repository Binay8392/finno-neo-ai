const mongoose = require('mongoose');

const splitSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    friendName: { type: String, required: true },
    friendEmail: { type: String },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'settled'], default: 'pending' },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Split', splitSchema);
