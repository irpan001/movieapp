// src/components/pages/detailpage/useDetail.tsx
import { useEffect, useState } from "react";
import {
  getMovieDetail,
  getMovieCredits,
  getMovieVideos,
} from "../../../services/movies/services";
import type { Cast, MovieDetail, MovieVideo } from "../../../interfaces/movie.interface";
import { isFavorite } from "../favouritepage/helper";

export const useDetail = (id: string | undefined) => {
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [casts, setCasts] = useState<Cast[]>([]);
  const [hasTrailer, setHasTrailer] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;

      try {
        const res = await getMovieDetail(id);
        setMovie(res);
        setLiked(isFavorite(res.id));

        const creditRes = await getMovieCredits(id);
        setCasts(creditRes.cast.slice(0, 5));

        const videoRes = await getMovieVideos(id);
        const trailer = (videoRes.results as MovieVideo[]).find(
          (v) => v.type === "Trailer" && v.site === "YouTube"
        );

        setHasTrailer(!!trailer);
      } catch (err) {
        console.error("Gagal fetch detail", err);
      }
    };

    fetchDetail();
  }, [id]);

  return { movie, casts, hasTrailer, liked, setLiked };
};
