import { useState } from "react";
import { AiFillHeart } from "react-icons/ai";
import { fetchMovieTrailer, fetchTvTrailer } from "../services/api";
import { useMovieContext } from "../context/useMovieContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import MediaImage from "./MediaImage";

const MovieCard = ({ movie, variant = "default" }) => {
  const [trailerKey, setTrailerKey] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const { addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();
  const isDefault = variant === "default";
  const isFeatured = variant === "featured";
  const isTv = movie.media_type === "tv";
  const mediaType = isTv ? "tv" : "movie";
  const displayTitle = movie.title || movie.name || "Untitled";
  const displayDate = movie.release_date || movie.first_air_date;

  const liked = (e) => {
    e.stopPropagation();
    if (isFavorite(movie.id, mediaType)) {
      removeFromFavorites(movie.id, mediaType);
      toast.info(`${displayTitle} removed from favorites`);
    } else {
      addToFavorites(movie);
      toast.success(`${displayTitle} added to favorites ❤️`);
    }
  };

  const handleWatchTrailer = async (e) => {
    e.stopPropagation();
    if (!trailerKey) {
      try {
        const key = await (isTv ? fetchTvTrailer(movie.id) : fetchMovieTrailer(movie.id));
        if (key) {
          setTrailerKey(key);
          setIsModalOpen(true);
        } else {
          toast.info("Sorry, no trailer is available for this movie.");
        }
      } catch (error) {
        toast.error(error.message || "Unable to load the trailer. Please try again.");
      }
    } else {
      setIsModalOpen(true);
    }
  };

  const releaseDate = displayDate
    ? new Date(displayDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "N/A";

  return (
    <>
      <div
        onClick={() => navigate(isTv ? `/tv/${movie.id}` : `/movie/${movie.id}`)}
        role="link"
        tabIndex={0}
        aria-label={`View ${displayTitle} details`}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            navigate(isTv ? `/tv/${movie.id}` : `/movie/${movie.id}`);
          }
        }}
        className={isDefault
          ? "group relative cursor-pointer bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between"
          : `group relative flex h-full min-h-[190px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-600 hover:shadow-xl hover:shadow-black/30 ${isFeatured ? "sm:min-h-[360px]" : "sm:min-h-[220px]"}`}
      >
        {isDefault ? (
          <>
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-neutral-950">
              <MediaImage
                src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null}
                alt={displayTitle}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent translate-y-full translate-x-full group-hover:translate-y-0 group-hover:translate-x-0 transition-transform duration-300 ease-out z-20" />
              <div className="absolute top-3 right-3 z-30">
                <button type="button" aria-label={isFavorite(movie.id, mediaType) ? `Remove ${displayTitle} from favorites` : `Add ${displayTitle} to favorites`} className="cursor-pointer text-neutral-400 hover:text-red-500 bg-neutral-950/70 p-2 rounded-full backdrop-blur-md transition-colors duration-300" onClick={liked}>
                  <AiFillHeart className={isFavorite(movie.id, mediaType) ? "text-red-500" : "text-neutral-400"} size={18} />
                </button>
              </div>
            </div>
            <div className="p-1 bg-neutral-900/50 flex items-end justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-bold text-neutral-200 group-hover:text-white transition-colors duration-200 line-clamp-2 min-h-[2.5rem] leading-5" title={displayTitle}>{displayTitle}</h2>
                <p className="text-xs text-neutral-500 mt-1 font-medium">{releaseDate}</p>
              </div>
              <button type="button" onClick={handleWatchTrailer} className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-2 rounded-md transition-colors duration-200 whitespace-nowrap cursor-pointer">Watch Trailer</button>
            </div>
          </>
        ) : (
          <>
            <div className="absolute inset-0 h-full w-full overflow-hidden bg-neutral-950">
              <MediaImage
                src={movie.poster_path ? `https://image.tmdb.org/t/p/w780${movie.poster_path}` : null}
                alt={displayTitle}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className={`absolute inset-0 ${isFeatured ? "bg-gradient-to-t from-black/85 via-black/15 to-transparent" : "bg-gradient-to-t from-black/80 via-black/10 to-transparent"}`} />
              <button type="button" aria-label={isFavorite(movie.id, mediaType) ? `Remove ${displayTitle} from favorites` : `Add ${displayTitle} to favorites`} aria-pressed={isFavorite(movie.id, mediaType)} className="absolute right-3 top-3 z-30 rounded-full bg-neutral-950/75 p-2 text-neutral-300 backdrop-blur-md transition-colors hover:text-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400" onClick={liked}>
                <AiFillHeart className={isFavorite(movie.id, mediaType) ? "text-red-500" : "text-neutral-400"} size={18} />
              </button>
              {isFeatured && <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">Featured pick</div>}
            </div>
            <div className="relative z-10 mt-auto flex min-w-0 items-end justify-between gap-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 pt-14 sm:p-4 sm:pt-16">
              <div className="min-w-0 flex-1">
                <h2 className={`line-clamp-2 font-bold leading-tight text-white ${isFeatured ? "text-xl sm:text-2xl" : "text-sm sm:text-base"}`} title={displayTitle}>{displayTitle}</h2>
                <p className="mt-1.5 text-xs font-medium text-neutral-300">{releaseDate}</p>
              </div>
              <button type="button" onClick={handleWatchTrailer} className="shrink-0 cursor-pointer whitespace-nowrap rounded-md bg-red-600 px-2.5 py-2 text-[10px] font-semibold text-white transition-colors hover:bg-red-500 sm:px-3 sm:text-xs">Trailer</button>
            </div>
          </>
        )}
      </div>

      {isModalOpen && trailerKey && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[100] flex flex-col items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`${displayTitle} trailer`}>
          <div className="w-full max-w-3xl bg-neutral-950 rounded-xl overflow-hidden border border-neutral-800 flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-900 bg-neutral-900/50">
              <button type="button" onClick={() => setIsModalOpen(false)} className="flex items-center gap-2 text-neutral-400 hover:text-white text-xs font-bold uppercase tracking-wider cursor-pointer bg-neutral-800 hover:bg-neutral-700 px-3 py-1.5 rounded-md transition-colors"><span>←</span> Close</button>
              <span className="text-xs font-semibold text-neutral-400 truncate max-w-[60%]">{displayTitle} - Trailer</span>
            </div>
            <div className="relative w-full aspect-video">
              <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`} title={`${displayTitle} Official Trailer`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MovieCard;
