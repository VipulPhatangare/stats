const mongoose = require('mongoose');

const fitnessDataSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  steps: {
    type: Number,
    default: 0
  },
  heartRate: {
    type: Number,
    default: 0
  },
  sleep: {
    type: Number,
    default: 0
  },
  calories: {
    type: Number,
    default: 0
  },
  bloodOxygen: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Create compound index for efficient queries
fitnessDataSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model('FitnessData', fitnessDataSchema);
