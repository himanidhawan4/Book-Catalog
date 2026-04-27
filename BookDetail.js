import React from 'react';
import { useParams, Link } from 'react-router-dom'; // Import useParams and Link
import BookData from './BookData';


const BookDetail = () => {
    // Use useParams to get the 'id' from the URL
    const { id } = useParams();

    // Find the book with the matching ID
    const book = BookData.find(book => book.id.toString() === id);


    // Handle case where book is not found
    if (!book) {
        return <div>Book not found!</div>;
    }

    // Render the book details
    return (
        <div>
            <h2>{book.title}</h2>
            <p>by {book.author}</p>
            <p>{book.shortDescription}</p>
            <Link to="/">Back to Home</Link>
        </div>
    );
};

export default BookDetail;