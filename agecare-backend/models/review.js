// models/Review.js
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true,
    maxlength: 500
  },
  reviewBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
  },
  reviewFor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
  },
  emergency: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Emergency',
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Review', reviewSchema);