import React, { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import { getFavorites, toggleFavorite } from "../utils/localStorage";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [favorites, setFavorites] = useState(getFavorites());
  const [loading, setLoading] = useState(false);

  // Fetch Top 100 Books on page load
  useEffect(() => {
    fetchTopBooks();
  }, []);

  const fetchTopBooks = async () => {
    setLoading(true);
    try {
      const allResults = [];
      const query = "bestseller";
      const maxResults = 40; // API limit per request

      // Make 3 requests to get about 100 books
      for (let startIndex = 0; startIndex < 120; startIndex += maxResults) {
        const res = await axios.get(
          `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=${maxResults}&startIndex=${startIndex}`
        );
        if (res.data.items) {
          allResults.push(...res.data.items);
        }
      }
      setBooks(allResults.slice(0, 100)); // Keep only 100
    } catch (error) {
      console.error("Error fetching top books:", error);
    } finally {
      setLoading(false);
    }
  };

  // Search manually
  const searchBooks = async (query) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=40`
      );
      setBooks(res.data.items || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleToggleFavorite = (book) => {
    const updated = toggleFavorite(book);
    setFavorites(updated);
  };

  return (
    <div className="p-6">
      <SearchBar onSearch={searchBooks} />
      {loading ? (
        <p className="text-center mt-4">Loading books...</p>
      ) : (
        <>
          <h2 className="text-2xl font-bold mt-6 mb-4 text-center">
            {books.length > 0 ? "Top 100 Books 📚" : "No books found"}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={favorites.some((f) => f.id === book.id)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
