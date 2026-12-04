import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import MovieCard from "./MovieCard";

const MovieCarousel = ({ movies = [], label = "movies" }) => {
  const trackRef = useRef(null);

  const move = (direction) => {
    if (!trackRef.current) return;
    const distance = Math.max(trackRef.current.clientWidth * 0.8, 260);
    trackRef.current.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <div className="group/carousel relative">
      <div className="mb-3 flex justify-end gap-2">
        <button type="button" onClick={() => move(-1)} aria-label={`Scroll ${label} left`} className="grid h-10 w-10 place-items-center rounded-full border border-neutral-700 bg-neutral-900 text-neutral-100 shadow-lg transition hover:border-red-500 hover:bg-red-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400">
          <FiChevronLeft size={19} />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={`Scroll ${label} right`} className="grid h-10 w-10 place-items-center rounded-full border border-neutral-700 bg-neutral-900 text-neutral-100 shadow-lg transition hover:border-red-500 hover:bg-red-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400">
          <FiChevronRight size={19} />
        </button>
      </div>
      <div ref={trackRef} className="movie-carousel-track flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 pr-2">
        {movies.map((movie) => (
          <div key={movie.id} className="w-[min(43vw,190px)] shrink-0 snap-start sm:w-[210px] lg:w-[220px]">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieCarousel;
