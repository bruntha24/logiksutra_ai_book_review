import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- import navigate
import api from "../api";
import Background from "../assets/book1.jpg";
import { FaBook, FaUserAlt, FaStar, FaQuestionCircle, FaPlus, FaPen } from "react-icons/fa";
import AddEditBook from "./AddEditBook";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [openFAQ, setOpenFAQ] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editBook, setEditBook] = useState(null);

  const navigate = useNavigate(); // <-- initialize navigate
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genreFilter === "All" || book.genre === genreFilter;
    const matchesRating =
      ratingFilter === "All" || (book.rating && Math.round(book.rating) >= parseInt(ratingFilter));
    return matchesSearch && matchesGenre && matchesRating;
  });

  const faqs = [
    { q: "How can I add a book?", a: "Use the 'Add Book' button if you are logged in." },
    { q: "Can I filter books by rating and genre?", a: "Yes, use the filters above the list." },
    { q: "Are ratings editable?", a: "Only admin or the user who added the book can edit ratings." },
    { q: "Can I delete a book?", a: "Only admins or the owner can delete books." },
    { q: "How are ratings calculated?", a: "Ratings are based on user reviews." },
    { q: "Can I edit a book after adding it?", a: "Yes, click the 'Edit Book' button on the book card to update details." },
  ];

  const renderStars = (rating) => {
    if (rating) return `${rating} / 5`;
    return "★★★☆☆";
  };

  const handleEdit = (book) => {
    setEditBook(book);
    setShowForm(true);
  };

  const handleAddReview = (bookId) => {
    navigate(`/review/${bookId}`); // <-- navigate to review page
  };

  const handleSave = (updatedBook) => {
    if (updatedBook._id) {
      setBooks((prevBooks) =>
        prevBooks.map((b) => (b._id === updatedBook._id ? updatedBook : b))
      );
    } else {
      setBooks((prevBooks) => [...prevBooks, updatedBook]);
    }
    setShowForm(false);
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        overflowX: "hidden",
        position: "relative",
        backgroundImage: `url(${Background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#E3C9A8",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(227, 201, 168, 0.6)",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "80vw",
          minHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "rgba(255, 245, 220, 0.95)",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 6px 25px rgba(0,0,0,0.15)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#A56B46",
            fontSize: "28px",
            textShadow: "1px 1px 2px #fff",
          }}
        >
          📚 All Books
        </h2>

        {userInfo && (
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <button
              onClick={() => {
                setEditBook(null);
                setShowForm(true);
              }}
              style={{
                padding: "10px 20px",
                backgroundColor: "#D9A679",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.backgroundColor = "#C48B5F";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.backgroundColor = "#D9A679";
              }}
            >
              <FaPlus /> Add Book
            </button>
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <input
            type="text"
            placeholder="🔍 Search by title or author"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #A56B46",
              width: "250px",
              outline: "none",
              transition: "0.2s",
            }}
            onFocus={(e) => (e.currentTarget.style.boxShadow = "0 0 8px #A56B46")}
            onBlur={(e) => (e.currentTarget.style.boxShadow = "none")}
          />
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #A56B46" }}
          >
            <option value="All">All Genres</option>
            <option value="Fiction">Fiction</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Biography">Biography</option>
          </select>
          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #A56B46" }}
          >
            <option value="All">All Ratings</option>
            <option value="3">3⭐ & above</option>
            <option value="4">4⭐ & above</option>
            <option value="5">5⭐</option>
          </select>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "20px",
            width: "100%",
          }}
        >
          {filteredBooks.length === 0 ? (
            <p style={{ textAlign: "center", fontStyle: "italic", color: "#555", gridColumn: "1/-1" }}>
              No books found
            </p>
          ) : (
            filteredBooks.map((book) => (
              <div
                key={book._id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#FFE9D6",
                  color: "#4B3B2A",
                  borderRadius: "12px",
                  padding: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px", cursor: "pointer" }}>
                  <FaBook style={{ color: "#A56B46", fontSize: "20px" }} />
                  <span style={{ fontWeight: "bold", color: "#A56B46", textDecoration: "underline" }}>
                    {book.title}
                  </span>
                  <span style={{ marginLeft: "auto", color: "#D9A679", fontWeight: "bold" }}>
                    <FaStar /> {renderStars(book.rating)}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontStyle: "italic" }}>
                  <FaUserAlt /> {book.author}
                </div>
                <div style={{ marginTop: "8px" }}>
                  <strong>Genre:</strong> {book.genre || "N/A"}
                </div>

                {userInfo && (
                  <div style={{ marginTop: "10px", display: "flex", gap: "6px" }}>
                    <button
                      onClick={() => handleEdit(book)}
                      style={{
                        padding: "6px 10px",
                        backgroundColor: "#C48B5F",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "14px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <FaPen /> Edit
                    </button>

                    <button
                      onClick={() => handleAddReview(book._id)}
                      style={{
                        padding: "6px 10px",
                        backgroundColor: "#A56B46",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "14px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <FaStar /> Add Review
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div style={{ marginTop: "30px", width: "100%" }}>
          <h3
            style={{
              color: "#A56B46",
              marginBottom: "15px",
              textAlign: "center",
              textShadow: "1px 1px 2px #fff",
            }}
          >
            <FaQuestionCircle /> FAQ
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "15px",
            }}
          >
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#FFEBD7",
                  color: "#4B3B2A",
                  padding: "15px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
                onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
              >
                <strong>{faq.q}</strong>
                <div
                  style={{
                    maxHeight: openFAQ === idx ? "200px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.5s ease",
                    marginTop: "10px",
                    color: "#555",
                  }}
                >
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showForm && (
        <AddEditBook
          book={editBook}
          onClose={() => setShowForm(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default BookList;
