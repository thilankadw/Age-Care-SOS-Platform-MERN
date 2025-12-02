const Review = require('../models/review');
const Emergency = require('../models/emergency')

exports.AddReview = async (req, res) => {
  try {
    const { rating, comment, emergencyId, user } = req.body;
    
    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    if (!user.user._id) {
      return res.status(400).json({ message: "User ID is not found." });
    }

    const userId = user.user._id;

    const emergency = await Emergency.findById(emergencyId)

    const reviewBy = emergency.userId;
    const reviewFor = emergency.helper;

    const newReview = new Review({
      rating,
      comment,
      reviewBy,
      reviewFor,
      emergency,
    });

    await newReview.save();

    res.status(201).json({
      message: 'Review added successfully!',
      review: newReview
    });
  } catch (error) {
    console.error('Error adding review:', error);
    res.status(500).json({ message: 'Error adding review' });
  }
};


exports.GetReviews = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "reviewFor parameter is required." });
    }

    const reviews = await Review.find({ reviewFor: id })
      .populate({
        path: 'reviewBy',
        select: 'userName' 
      });

    return res.status(200).json({
      message: "Reviews retrieved successfully.",
      reviews,
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};