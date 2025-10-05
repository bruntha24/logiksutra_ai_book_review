// src/controllers/bookController.js
const Book = require("../models/Book");

// Get all books
const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Add a book
const addBook = async (req, res) => {
  try {
    const { title, author, description, genre, year } = req.body;
    const book = await Book.create({
      title,
      author,
      description,
      genre,
      year,
      addedBy: req.user._id
    });
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getBooks, addBook };
