import { useState, useEffect } from "react";
import api from "../api";
import { FaBook, FaUserAlt, FaDollarSign, FaAlignLeft, FaTimes } from "react-icons/fa";

export default function AddEditBook({ book = null, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [genre, setGenre] = useState("Fiction");

  useEffect(() => {
    if (book) {
      setTitle(book.title || "");
      setAuthor(book.author || "");
      setDescription(book.description || "");
      setPrice(book.price || "");
      setGenre(book.genre || "Fiction");
    }
  }, [book]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { title, author, description, price, genre };

      let savedBook;

      if (book) {
        const res = await api.put(`/books/${book._id}`, payload);
        savedBook = res.data; // updated book from backend
      } else {
        const res = await api.post("/books", payload);
        savedBook = res.data; // newly added book
      }

      // Pass the saved book back to parent
      onSave(savedBook);
    } catch (err) {
      console.error("Error saving book:", err);
      alert("Error saving book. Please try again!");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          backgroundColor: "#171d27",
          color: "#fff",
          padding: "30px",
          borderRadius: "12px",
          width: "400px",
          maxWidth: "90%",
          position: "relative",
          boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
        }}
      >
        <FaTimes
          onClick={onClose}
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            cursor: "pointer",
            fontSize: "20px",
            color: "#f5d38d",
          }}
        />

        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          {book ? "Edit Book" : "Add Book"}
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FaBook />
            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "none" }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FaUserAlt />
            <input
              placeholder="Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "none" }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FaAlignLeft />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "none", resize: "vertical" }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FaDollarSign />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "none" }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FaBook />
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              required
              style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "none" }}
            >
              <option value="Fiction">Fiction</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Biography">Biography</option>
            </select>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
            <button
              type="submit"
              style={{
                padding: "10px 16px",
                fontWeight: "bold",
                borderRadius: "6px",
                backgroundColor: "#f5d38d",
                color: "#171d27",
                border: "none",
                cursor: "pointer",
              }}
            >
              {book ? "Update" : "Add"}
            </button>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "10px 16px",
                fontWeight: "bold",
                borderRadius: "6px",
                backgroundColor: "#444",
                color: "#fff",
                border: "none",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
