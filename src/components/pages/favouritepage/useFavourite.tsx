import { useState, useEffect } from 'react';
import type { MovieDetail } from '../../../interfaces/movie.interface';
import { getFavorites } from './helper';

export const useFavourite = () => {
  const [favorites, setFavorites] = useState<MovieDetail[]>([]);

  useEffect(() => {
    const favs = getFavorites();
    setFavorites(favs);
  }, []);

  return { favorites, setFavorites };
};
