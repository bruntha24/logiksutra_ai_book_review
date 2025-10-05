const express = require("express");
const { addReview, getReviews } = require("../controllers/reviewController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", protect, addReview);         // POST /api/reviews
router.get("/:bookId", getReviews);           // GET /api/reviews/:bookId

module.exports = router;
