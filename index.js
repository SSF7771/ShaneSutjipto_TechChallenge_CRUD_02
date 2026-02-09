require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bookRouter = require('./src/routes/BookRoutes.js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/books', bookRouter);

app.get('/', (req, res) => {
    res.send('Book CRUD API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});