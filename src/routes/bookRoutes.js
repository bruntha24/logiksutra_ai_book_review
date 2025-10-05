// src/routes/bookRoutes.js
import express from "express";
import Book from "../models/Book.js"; // make sure path is correct

const router = express.Router();

// GET all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find(); // fetch all books from MongoDB
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
