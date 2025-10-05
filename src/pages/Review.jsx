import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import BackgroundImg from "../assets/book3.jpg"; // Same background

const Review = () => {
  const { id } = useParams(); // bookId from URL
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");

  // Get user info from localStorage
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    fetchReviews();
  }, [id]);

  const fetchReviews = async () => {
    try {
      const { data } = await api.get(`/reviews/${id}`);
      setReviews(data);
    } catch (err) {
      setError("Failed to load reviews");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInfo) {
      setError("Please login to add a review");
      return;
    }

    try {
      await api.post("/reviews", {
        bookId: id,
        userId: userInfo._id,
        comment,
        rating,
      });
      setComment("");
      setRating(5);
      fetchReviews(); // reload reviews
    } catch (err) {
      setError("Failed to add review");
    }
  };

  // Inline styles
  const containerStyle = {
    minHeight: "100vh",
    width: "80vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: `url(${BackgroundImg})`,
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    padding: "2rem",
  };

  const boxStyle = {
    maxWidth: "500px",
    width: "90%",
    padding: "2rem",
    borderRadius: "10px",
    backgroundColor: "rgba(210,180,140,0.85)", // brown/sandal
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
  };

  const textareaStyle = {
    width: "100%",
    padding: "0.5rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginBottom: "0.5rem",
    resize: "vertical",
  };

  const selectStyle = {
    width: "100%",
    padding: "0.5rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginBottom: "1rem",
  };

  const buttonStyle = {
    padding: "0.5rem 1rem",
    backgroundColor: "#B97A57",
    color: "white",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>
          Reviews
        </h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Review List */}
        {reviews.length === 0 ? (
          <p style={{ color: "#555", marginBottom: "1rem" }}>No reviews yet</p>
        ) : (
          <ul style={{ marginBottom: "1rem" }}>
            {reviews.map((rev) => (
              <li key={rev._id} style={{ marginBottom: "0.5rem" }}>
                <strong>{rev.userId?.name || "Anonymous"}:</strong> {rev.comment} (⭐{" "}
                {rev.rating})
              </li>
            ))}
          </ul>
        )}

        {/* Add Review Form */}
        {userInfo && (
          <form onSubmit={handleSubmit}>
            <textarea
              style={textareaStyle}
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />
            <select
              style={selectStyle}
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} Star
                </option>
              ))}
            </select>
            <button
              type="submit"
              style={buttonStyle}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#A36A46")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#B97A57")}
            >
              Submit Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Review;
