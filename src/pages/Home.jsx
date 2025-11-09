import React, { useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import { getFavorites, toggleFavorite } from "../utils/localStorage";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [favorites, setFavorites] = useState(getFavorites());
  const [loading, setLoading] = useState(false);

  const searchBooks = async (query) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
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
      {loading && <p className="text-center mt-4">Loading...</p>}
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={favorites.some((f) => f.id === book.id)}
          />
        ))}
      </div>
    </div>
  );
}
