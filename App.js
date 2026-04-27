import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import BookList from './component/BookList';
import BookDetail from './component/BookDetail';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      {/* The entire application is wrapped in a single parent element: a React Fragment */}
      <div className="app-container">
        <header className="app-header">
          <h1>Book Catalog</h1>
          <nav>
            <Link to="/" className="home-link">Home</Link>
          </nav>
        </header>

        <main className="app-main">
          {/* Routes defines the different paths in the application */}
          <Routes>
            <Route path="/" element={<BookList />} />
            {/* The :id is a route parameter that captures the book's ID */}
            <Route path="/books/:id" element={<BookDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
