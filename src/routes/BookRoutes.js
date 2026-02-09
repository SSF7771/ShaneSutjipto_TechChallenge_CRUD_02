const express = require('express');
const router = express.Router();
const 
{
    createBook,
    updateBook,
    getAllBooks,
    deleteBook
} = require('../controllers/BookController.js');

// Read
router.get('/', getAllBooks);

// Create
router.post('/create', createBook);

// Update
router.put('/:id', updateBook);

// Delete
router.delete('/:id', deleteBook);

module.exports = router;