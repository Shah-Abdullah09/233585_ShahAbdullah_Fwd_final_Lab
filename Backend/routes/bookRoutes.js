import express from 'express';
import Book from '../models/Book.js';

const router = express.Router();

// POST /api/books - Add a new book
router.post('/books', async (req, res) => {
  try {
    const { title, author, isbn, publicationYear } = req.body;

    // Validate required fields
    if (!title || !author || !isbn || !publicationYear) {
      return res.status(400).json({ 
        success: false,
        message: 'All fields are required: title, author, isbn, publicationYear' 
      });
    }

    // Check if book with same ISBN already exists
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(400).json({ 
        success: false,
        message: 'A book with this ISBN already exists' 
      });
    }

    // Create new book
    const newBook = new Book({
      title,
      author,
      isbn,
      publicationYear: parseInt(publicationYear)
    });

    const savedBook = await newBook.save();

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      book: savedBook
    });

  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error adding book',
      error: error.message 
    });
  }
});

// GET /api/books - Retrieve all books
router.get('/books', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: books.length,
      books: books
    });

  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching books',
      error: error.message 
    });
  }
});

// DELETE /api/books/:id - Delete a book by ID
router.delete('/books/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid book ID format' 
      });
    }

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ 
        success: false,
        message: 'Book not found' 
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      book: deletedBook
    });

  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error deleting book',
      error: error.message 
    });
  }
});

export default router;
