// src/controllers/reviewController.js
const Review = require("../models/Review");

// Add a review
const addReview = async (req, res) => {
  try {
    const { bookId, rating, reviewText } = req.body;
    const review = await Review.create({
      bookId,
      userId: req.user._id,
      rating,
      reviewText,
    });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get reviews for a book
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ bookId: req.params.bookId }).populate("userId", "name");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addReview, getReviews };
