import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import BackgroundImg from "../assets/book2.jpg";

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
        const reviewsRes = await api.get(`/reviews/${id}`);
        setReviews(reviewsRes.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load book");
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <p>Loading book details...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const containerStyle = {
    height: "100vh",
    width: "77vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: `url(${BackgroundImg})`,
    backgroundSize: "contain", // <-- Changed from 'cover' to 'contain'
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  const boxStyle = {
    maxWidth: "500px",
    width: "90%",
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
    backgroundColor: "rgba(210,180,140,0.85)",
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
        <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
          {book.title}
        </h2>
        <p style={{ color: "#333", marginBottom: "0.5rem" }}>
          <strong>Author:</strong> {book.author}
        </p>
        <p style={{ marginBottom: "0.5rem" }}>{book.description}</p>
        <p style={{ fontWeight: "bold", marginBottom: "1rem" }}>Price: ${book.price}</p>

        <div style={{ marginBottom: "1rem" }}>
          <Link to={`/review/${book._id}`}>
            <button
              style={buttonStyle}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#A36A46")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#B97A57")}
            >
              Write a Review
            </button>
          </Link>
        </div>

        <div>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
            Reviews
          </h3>
          {reviews.length === 0 ? (
            <p style={{ color: "#555" }}>No reviews yet.</p>
          ) : (
            reviews.map((review) => (
              <div
                key={review._id}
                style={{
                  borderTop: "1px solid #ccc",
                  paddingTop: "0.5rem",
                  paddingBottom: "0.5rem",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <p style={{ fontWeight: "bold" }}>{review.userId.name}</p>
                <p style={{ color: "#F5C518" }}>Rating: {review.rating}/5</p>
                <p>{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
