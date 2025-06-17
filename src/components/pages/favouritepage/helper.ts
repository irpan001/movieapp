import type { MovieDetail } from '../../../interfaces/movie.interface';
const FAVORITE_KEY = 'favorite_movies';

export const getFavorites = (): MovieDetail[] => {
  const stored = localStorage.getItem(FAVORITE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const addFavorite = (movie: MovieDetail): void => {
  const current = getFavorites();
  if (!current.find((m) => m.id === movie.id)) {
    localStorage.setItem(FAVORITE_KEY, JSON.stringify([...current, movie]));
  }
};

export const removeFavorite = (id: number): void => {
  const updated = getFavorites().filter((m) => m.id !== id);
  localStorage.setItem(FAVORITE_KEY, JSON.stringify(updated));
};

export const isFavorite = (id: number): boolean => {
  return getFavorites().some((m) => m.id === id);
};
