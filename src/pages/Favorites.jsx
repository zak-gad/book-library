import React, { useState } from "react";
import { getFavorites, toggleFavorite } from "../utils/localStorage";
import BookCard from "../components/BookCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState(getFavorites());

  const handleToggleFavorite = (book) => {
    const updated = toggleFavorite(book);
    setFavorites(updated);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Favorite Books ❤️</h2>
      {favorites.length === 0 ? (
        <p>No favorite books yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {favorites.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onToggleFavorite={handleToggleFavorite}
              isFavorite={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
