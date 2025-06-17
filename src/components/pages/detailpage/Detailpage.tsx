import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { addFavorite } from "../favouritepage/helper";
import Button from "../../ui/Button";
import CardItem from "../../ui/CardDetails/CardDetail";
import { useDetail } from "./useDetail";

const DetailPage = () => {
  const { id } = useParams();
  const { movie, casts, hasTrailer, liked, setLiked } = useDetail(id);

  if (!movie) return <div className="text-white px-4 py-10">Loading...</div>;

  const handleAddFavorite = () => {
    addFavorite(movie);
    setLiked(true);
    toast.success("Success Add to Favorites");
  };

  return (
    <section
      className="bg-cover bg-center w-full min-h-screen"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      <div className="flex flex-col pt-[180px] sm:pt-[220px] px-4 sm:px-[140px] gap-6">
        {/* Title */}
        <div className="flex flex-col sm:flex-row gap-4">
          <img
            src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
            alt="poster"
            className="w-[116px] sm:w-[170px] rounded-xl object-cover"
          />
          <div className="flex flex-col justify-center">
            <h1 className="font-bold text-xl sm:text-3xl text-[#FDFDFD]">{movie.title}</h1>
            <div className="flex items-center gap-1 mt-1">
              <img src="/icon/icon-calendar.svg" alt="calendar" />
              <p className="text-sm text-[#FDFDFD]">{movie.release_date}</p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {hasTrailer && (
            <Button
              title="Watch Trailer"
              color="red"
              iconSrc="/icon/icon-play.svg"
              onClick={() =>
                window.open(
                  `https://www.youtube.com/results?search_query=${movie.title} trailer`,
                  "_blank"
                )
              }
            />
          )}
          <button
            onClick={handleAddFavorite}
            className="bg-[#181D27] rounded-full p-[11px] border border-[#0A0D1260]"
          >
            <img
              src={liked ? "/icon/icon-love-red.svg" : "/icon/icon-love.svg"}
              alt="like"
              className="w-6"
            />
          </button>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CardItem
            iconSrc="/icon/icon-star.svg"
            label="Rating"
            value={`${movie.vote_average.toFixed(1)}/10`}
          />
          <CardItem
            iconSrc="/icon/icon-vidio.svg"
            label="Genre"
            value={movie.genres[0]?.name ?? "N/A"}
          />
          <CardItem
            iconSrc="/icon/icon-smile.svg"
            label="Age Limit"
            value={movie.certification ?? "N/A"}
          />
        </div>

        {/* Overview */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#FDFDFD]">Overview</h2>
          <p className="text-sm text-[#A4A7AE] leading-relaxed">{movie.overview}</p>
        </div>

        {/* Cast & Crew */}
        <div className="flex flex-col gap-2 pb-12">
          <h2 className="text-xl font-bold text-[#FDFDFD]">Cast & Crew</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {casts.map((actor) => (
              <div key={actor.id} className="flex items-center gap-3">
                <img
                  src={
                    actor.profile_path
                      ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                      : "/img/img-placeholder.png"
                  }
                  alt={actor.name}
                  className="w-[55px] h-[84px] rounded-md object-cover"
                />
                <div className="flex flex-col">
                  <p className="text-sm font-semibold text-[#FDFDFD]">{actor.name}</p>
                  <p className="text-sm font-normal text-[#A4A7AE]">{actor.character}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailPage;
