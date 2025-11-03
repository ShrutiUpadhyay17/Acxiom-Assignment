import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function SearchResults() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const query = new URLSearchParams(useLocation().search).get("q");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5000/api/books/search?q=${query}`);
        if (!res.ok) throw new Error("No books found");
        const data = await res.json();
        setBooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (query) fetchBooks();
  }, [query]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div className="search-results">
      <h2 style={{ textAlign: "center" }}>Search Results for "{query}"</h2>
      <div className="book-list">
        {books.map((book) => (
          <div key={book._id} className="book-card">
            <h3>{book.bookName}</h3>
            <p>Author: {book.author}</p>
            <p>Publisher: {book.publisher}</p>
            <p>Language: {book.language}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResults;
