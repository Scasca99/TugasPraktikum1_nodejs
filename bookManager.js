const Book = require('./book');

class BookManager {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        if (!(book instanceof Book)) {
            throw new Error("Parameter must be a Book instance");
        }
        this.books.push(book);
    }

    removeBook(title) {
        if (!title) {
            throw new Error("Title cannot be empty or null");
        }
        const index = this.books.findIndex(b => b.title === title);
        if (index !== -1) {
            this.books.splice(index, 1);
            return true;
        }
        return false;
    }

    getBookCount() {
        return this.books.length;
    }

    findBooksByAuthor(author) {
        return this.books.filter(book => book.author === author);
    }

    findBooksByYear(year) {
        return this.books.filter(book => book.year === year);
    }

    containsBook(title) {
        return this.books.some(book => book.title === title);
    }

    clearAllBooks() {
        this.books = []; // reset array ke kosong
    }
}

module.exports = BookManager;
