export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  vote_average: number;
  release_date?: string;
}


export interface MovieDetail {
  id: number;
  title: string;
  release_date: string;
  genres: { id: number; name: string }[];
  vote_average: number;
  runtime: number;
  backdrop_path: string;
  poster_path: string;
  overview: string;
  certification?: string; // 
}

export interface ReleaseDateItem {
  certification: string;
  iso_639_1: string;
  release_date: string;
  type: number;
  note?: string;
}

export interface ReleaseDateRegion {
  iso_3166_1: string;
  release_dates: ReleaseDateItem[];
}

export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface MovieVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}


