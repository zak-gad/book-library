import React from "react";

export default function BookCard({ book, onToggleFavorite, isFavorite }) {
  const { title, authors, imageLinks, description } = book.volumeInfo;
  const thumbnail = imageLinks?.thumbnail || "https://via.placeholder.com/128x192?text=No+Image";

  return (
    <div className="bg-white rounded-2xl shadow p-4 flex flex-col">
      <img src={thumbnail} alt={title} className="rounded-lg mb-4 h-56 object-cover mx-auto" />
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-gray-500">{authors?.join(", ")}</p>
      <p className="text-gray-600 text-sm mt-2 line-clamp-3">{description}</p>
      <button
        onClick={() => onToggleFavorite(book)}
        className={`mt-3 py-2 rounded-lg ${
          isFavorite ? "bg-red-500 text-white" : "bg-blue-500 text-white"
        }`}
      >
        {isFavorite ? "Remove Favorite" : "Add to Favorites"}
      </button>
    </div>
  );
}
