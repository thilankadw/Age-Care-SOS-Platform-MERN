const mongoose = require("mongoose");

const emergencySchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  message: {
    type: String,
  },
  category: {
    type: String,
  },
  status: {
    type: String,
    default: 'pending',
  },
  helper: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  location: {  
    type: { 
      type: String,
      enum: ['Point'], 
      default: 'Point'
    },
    coordinates: {
      type: [Number],  
      required: true,
    },
  },
});

emergencySchema.index({ location: "2dsphere" });  

module.exports = mongoose.model("Emergency", emergencySchema);
