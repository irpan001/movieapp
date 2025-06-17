import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useHome } from "./useHome";
import Button from "../../ui/Button";
import type { Movie } from "../../../interfaces/movie.interface";

const Homepage = () => {
  const { trending, newReleases } = useHome(); // ✅ hook dipanggil DI DALAM komponen
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const scrollRight = () => {
    if (scrollRef.current && cardRef.current) {
      const cardWidth = cardRef.current.offsetWidth + 16;
      scrollRef.current.scrollBy({ left: cardWidth * 2, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[url('/img/bg-hero.png')] bg-cover bg-center w-full min-h-screen">
        <div className="pt-[223px] sm:pt-[298px] px-4 sm:px-[140px] sm:w-[635px]">
          <div className="flex flex-col justify-start gap-6 sm:gap-12">
            <div className="flex flex-col justify-start gap-[6px] sm:gap-4">
              <div className="font-bold text-5xl text-[#FDFDFD]">The Gorge</div>
              <div className="font-normal text-sm text-[#A4A7AE]">
                Two highly trained operatives grow close from a distance after being sent to guard opposite sides of a mysterious gorge. When an evil below emerges, they must work together to survive what lies within.
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                title="Watch Trailer"
                color="red"
                iconSrc="/icon/icon-play.svg"
                onClick={() => console.log("nonton bro!")}
              />
              <Button
                title="See Detail"
                color="grey"
                onClick={() => console.log("nonton bro!")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="relative flex flex-col gap-6 sm:gap-10 px-4 sm:px-[140px] py-12 bg-black text-white">
        <h2 className="text-lg sm:text-4xl font-bold mb-6">Trending Now</h2>
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hidden scroll-smooth"
          >
            {trending.map((movie: Movie, index: number) => (
              <div
                key={movie.id}
                ref={index === 0 ? cardRef : null}
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="flex-shrink-0 w-[160px] sm:w-[200px] rounded-xl overflow-hidden relative cursor-pointer"
              >
                <div className="absolute top-2 left-2 bg-[#0A0D12]/60 rounded-full flex items-center justify-center text-sm font-semibold w-8 h-8 text-white">
                  {index + 1}
                </div>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-[240px] object-cover rounded-xl"
                />
                <div className="flex flex-col gap-2 mt-2">
                  <div className="text-sm font-semibold">{movie.title}</div>
                  <div className="flex items-center gap-1">
                    <img src="/icon/icon-star.svg" alt="star" className="w-4" />
                    <div className="text-sm text-[#A4A7AE]">
                      {movie.vote_average.toFixed(1)}/10
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={scrollRight}
            className="flex items-center justify-center absolute -right-0.5 top-1/3 bg-[#0A0D12] text-white w-10 h-10 rounded-full z-10"
          >
            <img src="/icon/icon-next.svg" alt="next" className="w-6" />
          </button>
        </div>
      </section>

      {/* New Release */}
      <section className="flex flex-col gap-6 sm:gap-10 px-4 sm:px-[140px] py-12 bg-black text-white">
        <h2 className="text-lg sm:text-4xl font-bold mb-6">New Release</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-5">
          {newReleases
            .filter((movie) => movie.poster_path)
            .map((movie, index) => (
              <div
                key={movie.id}
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="rounded-xl overflow-hidden relative cursor-pointer"
              >
                <div className="absolute top-2 left-2 bg-[#0A0D12]/60 rounded-full flex items-center justify-center text-sm font-semibold w-8 h-8">
                  {index + 1}
                </div>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full object-cover rounded-xl"
                />
                <div className="flex flex-col gap-2">
                  <div className="pt-4 text-base font-semibold">{movie.title}</div>
                  <div className="flex items-center justify-start gap-1">
                    <img src="/icon/icon-star.svg" alt="star" className="w-4" />
                    <div className="text-sm font-normal text-[#A4A7AE]">
                      {movie.vote_average.toFixed(1)}/10
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>
    </>
  );
};

export default Homepage;
