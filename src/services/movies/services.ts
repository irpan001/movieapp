import { MOVIE_ENDPOINTS } from './endpoints';
import type { ReleaseDateRegion } from '../../interfaces/movie.interface';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const getTrendingMovies = async () => {
  const res = await fetch(`${BASE_URL}${MOVIE_ENDPOINTS.TRENDING}?api_key=${API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch trending movies');
  return res.json();
};

export const getNewReleaseMovies = async () => {
  const res = await fetch(`${BASE_URL}${MOVIE_ENDPOINTS.NEW_RELEASE}&api_key=${API_KEY}`);
  const data = await res.json();
  console.log("New Release Data:", data);
  if (!res.ok) throw new Error('Failed to fetch new release movies');
  return data;
};


export const getMovieDetail = async (id: string) => {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`);
  const detail = await res.json();

  const resCert = await fetch(`${BASE_URL}/movie/${id}/release_dates?api_key=${API_KEY}`);
  const certData = await resCert.json();

  const usRelease = (certData.results as ReleaseDateRegion[]).find(
    (r) => r.iso_3166_1 === 'US'
  );
  const certification = usRelease?.release_dates?.[0]?.certification || 'N/A';

  return {
    ...detail,
    certification,
  };
};

export const getMovieCredits = async (id: string) => {
  const res = await fetch(`${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch movie credits');
  return res.json();
};

export const getMovieVideos = async (id: string) => {
  const res = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch videos');
  return res.json();
};

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  vote_average: number;
  release_date?: string;
}







