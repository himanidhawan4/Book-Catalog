import React from 'react';
import { Link } from 'react-router-dom';
import BookData from './BookData';
import '../App.css';

const BookList = () => {
    return (
        <div className="book-list-container">
            <h2>Book Catalog</h2>
            <div className="book-cards-grid">
                {/* Use .map() to iterate over the bookData array */}
                {BookData.map(book => (
                    <div key={book.id} className="book-card">
                        <img src={book.imageUrl} alt={book.title} className="book-image" />
                        <h3 className="book-title">{book.title}</h3>
                        <p className="book-author">by {book.author}</p>
                        <div className="book-actions">
                            {/* Use <Link> for smooth, client-side navigation */}
                            <Link to={`/books/${book.id}`} className="read-more-button">Read More</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BookList;
