import { useNavigate } from 'react-router-dom';
import Button from '../../ui/Button';
import { useFavourite } from './useFavourite';

const Favouritepage = () => {
  const { favorites } = useFavourite();
  const navigate = useNavigate();

  return (
    <>

      <section className="bg-black min-h-screen text-white px-4 sm:px-[140px] pt-[88px] sm:pt-[154px]">
        <h2 className="text-2xl sm:text-4xl font-bold mb-6">Favorites</h2>

        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 pt-20">
            <img src="/icon/icon-empty.png" alt="empty" className="w-24" />
            <p className="text-sm text-[#A4A7AE]">Data Empty</p>
            <Button title="Explore Movie" color="red" onClick={() => navigate('/')} />
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {favorites.map((movie) => (
              <div key={movie.id} className="flex items-start justify-between gap-4">
                <img
                  src={`https://image.tmdb.org/t/p/w185${movie.poster_path}`}
                  alt={movie.title}
                  className="w-[80px] h-[120px] rounded-md object-cover"
                />
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-semibold">{movie.title}</h3>
                  <p className="text-sm text-[#A4A7AE] line-clamp-3">{movie.overview}</p>
                  <Button
                    title="Watch Trailer"
                    color="red"
                    iconSrc="/icon/icon-play.svg"
                    onClick={() =>
                      window.open(
                        `https://www.youtube.com/results?search_query=${movie.title} trailer`,
                        '_blank'
                      )
                    }
                  />
                </div>
                <img src='/icon/icon-love-red.svg' alt="like" className="w-6" />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Favouritepage;
