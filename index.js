const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const PORT = 5001;

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

let books = [];

app.get('/', (req, res) => {
    console.log('Book Library Dashboard Loaded Successfully!');
    res.render('dashboard', {
        books,
        totalBooks: books.length,
        readBooks: books.filter(book => book.isRead).length
    });
});

app.get('/add-book', (req, res) => {
    console.log('Add Book Page Loaded Successfully!');
    res.render('add-book');
});

app.post('/add-book', (req, res) => {
    const newBook = {
        id: Date.now(),
        title: req.body.bookname,
        category: req.body.category,
        isRead: false
    };

    books.push(newBook);
    console.log('Book Added Successfully:', newBook);
    res.redirect('/view-book');
});

app.get('/view-book', (req, res) => {
    console.log('View Book Page Loaded Successfully!');
    res.render('view-book', { books });
});

app.get('/single-book/:id', (req, res) => {
    const { id } = req.params;
    const book = books.find(book => book.id == id);

    if (!book) {
        console.log('Book Not Found!');
        return res.redirect('/view-book');
    }

    console.log('Single Book Details Page Loaded Successfully!');
    res.render('single-book', { book });
});

app.get('/edit-book/:id', (req, res) => {
    const { id } = req.params;
    const book = books.find(book => book.id == id);

    if (!book) {
        console.log('Book Not Found!');
        return res.redirect('/view-book');
    }

    console.log('Edit Book Page Loaded Successfully!');
    res.render('edit-book', { book });
});

app.post('/update-book/:id', (req, res) => {
    const { id } = req.params;
    const bookIndex = books.findIndex(book => book.id == id);

    if (bookIndex === -1) {
        console.log('Book Not Found!');
        return res.redirect('/view-book');
    }

    books[bookIndex] = {
        ...books[bookIndex],
        title: req.body.bookname,
        category: req.body.category
    };

    console.log('Book Updated Successfully:', books[bookIndex]);
    res.redirect('/view-book');
});

app.get('/delete-book/:id', (req, res) => {
    const { id } = req.params;
    const bookIndex = books.findIndex(book => book.id == id);

    if (bookIndex === -1) {
        console.log('Book Not Found!');
        return res.redirect('/view-book');
    }

    const deletedBook = books.splice(bookIndex, 1)[0];
    console.log('Book Deleted Successfully:', deletedBook);
    res.redirect('/view-book');
});

app.get('/read-book/:id', (req, res) => {
    const { id } = req.params;
    const book = books.find(book => book.id == id);

    if (!book) {
        console.log('Book Not Found!');
        return res.redirect('/view-book');
    }

    book.isRead = true;
    console.log('Book Marked As Read Successfully!');
    res.redirect('/view-book');
});

app.listen(PORT, () => {
    console.log(`Server Running on: http://localhost:${PORT}`);
});
