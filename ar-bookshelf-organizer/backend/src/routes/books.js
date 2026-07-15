const express = require('express');
const booksController = require('../controllers/booksController');

const router = express.Router();

// GET /api/books/search?q=title+author
router.get('/search', booksController.searchBooks);

// GET /api/books/:isbn
router.get('/:isbn', booksController.getByISBN);

module.exports = router;
