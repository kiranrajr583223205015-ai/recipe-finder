import { useState, useEffect } from 'react';

const STORAGE_KEY = 'recipe-finder-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (recipe) => {
    setFavorites((prev) => {
      if (prev.some((r) => r.idMeal === recipe.idMeal)) return prev;
      return [...prev, recipe];
    });
  };

  const removeFavorite = (idMeal) => {
    setFavorites((prev) => prev.filter((r) => r.idMeal !== idMeal));
  };

  const isFavorite = (idMeal) => {
    return favorites.some((r) => r.idMeal === idMeal);
  };

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
