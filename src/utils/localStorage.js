const FAVORITES_KEY = "favoriteBooks";

export const getFavorites = () => {
  const saved = localStorage.getItem(FAVORITES_KEY);
  return saved ? JSON.parse(saved) : [];
};

export const toggleFavorite = (book) => {
  const favorites = getFavorites();
  const exists = favorites.some((b) => b.id === book.id);
  let updated;
  if (exists) {
    updated = favorites.filter((b) => b.id !== book.id);
  } else {
    updated = [...favorites, book];
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  return updated;
};
