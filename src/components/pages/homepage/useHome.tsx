// src/components/pages/homepage/useHome.tsx
import { useEffect, useState } from "react";
import { getTrendingMovies, getNewReleaseMovies } from "../../../services/movies/services";
import type { Movie } from "../../../interfaces/movie.interface";

export const useHome = () => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [newReleases, setNewReleases] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trendingRes, newReleasesRes] = await Promise.all([
          getTrendingMovies(),
          getNewReleaseMovies(),
        ]);
        setTrending(trendingRes.results);
        setNewReleases(newReleasesRes.results);
      } catch (err) {
        console.error("Gagal fetch data homepage", err);
      }
    };

    fetchData();
  }, []);

  return { trending, newReleases };
};
