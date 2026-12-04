import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCalendar,
  FiStar,
  FiGlobe,
  FiHeart,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import { fetchTvDetails } from "../services/api";
import { useMovieContext } from "../context/useMovieContext";
import { MovieDetailsSkeleton } from "../components/LoadingSkeletons";
import ScrollReveal from "../components/ScrollReveal";
import MediaImage from "../components/MediaImage";

const TvDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, addToFavorites, removeFromFavorites } = useMovieContext();
  const [seriesResult, setSeriesResult] = useState({ id: null, data: null });
  const loading = seriesResult.id !== id;
  const series = loading ? null : seriesResult.data;
  const isFavorite = favorites.some((item) => item.id === Number(id));

  useEffect(() => {
    let active = true;
    fetchTvDetails(id)
      .then((data) => {
        if (active)
          setSeriesResult({
            id,
            data: {
              ...data,
              id: data.id,
              title: data.name,
              name: data.name,
              media_type: "tv",
              release_date: data.first_air_date,
            },
          });
      })
      .catch((error) => {
        toast.error(error.message || "Unable to load this series.");
        if (active) setSeriesResult({ id, data: null });
      });
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen">
        <MovieDetailsSkeleton />
      </div>
    );
  if (!series)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-neutral-300">
        <p>Series not found.</p>
        <button
          onClick={() => navigate("/discover")}
          className="rounded-lg bg-neutral-800 px-4 py-2"
        >
          Back to Discover
        </button>
      </div>
    );

  const toggleFavorite = () => {
    if (isFavorite) {
      removeFromFavorites(series.id);
      toast.info(`${series.name} removed from favorites`);
    } else {
      addToFavorites(series);
      toast.success(`${series.name} added to favorites ❤️`);
    }
  };

  return (
    <main className="w-full">
      <section className="relative h-[100svh] min-h-screen overflow-hidden bg-neutral-950">
        <MediaImage
          src={
            series.backdrop_path
              ? `https://image.tmdb.org/t/p/original${series.backdrop_path}`
              : series.poster_path
                ? `https://image.tmdb.org/t/p/original${series.poster_path}`
                : null
          }
          alt={series.name}
          className="hero-backdrop absolute inset-0 h-full w-full object-cover object-center"
          fallbackLabel="Backdrop unavailable"
        />
        <div className="absolute inset-0 bg-neutral-950/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/10" />

        {/* Minimal Back Button - Positioned at the top */}
        <div className="absolute top-3 left-0 right-0 z-20">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <button
              onClick={() =>
                window.history.state?.idx > 0
                  ? navigate(-1)
                  : navigate("/discover")
              }
              className="group inline-flex items-center gap-2 text-neutral-300 hover:text-white transition-colors duration-200 text-sm font-medium cursor-pointer"
            >
              <FiArrowLeft
                size={18}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
              <span>Back</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 flex h-full items-end">
          <div className="mx-auto w-full max-w-7xl px-6 pb-12 md:px-12 lg:pb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-red-400">
              TV Series
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              {series.name}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              {series.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-neutral-200"
                >
                  {genre.name}
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 md:text-lg line-clamp-4">
              {series.overview || "No overview is available for this series."}
            </p>
            <button
              onClick={toggleFavorite}
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800/90 px-5 py-3 font-bold text-white hover:bg-neutral-700"
            >
              {isFavorite ? <FaHeart className="text-pink-500" /> : <FiHeart />}{" "}
              {isFavorite ? "In Favorites" : "Add to Favorites"}
            </button>
          </div>
        </div>
      </section>
      <ScrollReveal>
        <section className="mx-auto grid max-w-7xl gap-4 px-6 py-14 sm:grid-cols-2 md:px-12 lg:grid-cols-4">
          <Info
            icon={<FiCalendar />}
            label="First Air Date"
            value={series.first_air_date || "N/A"}
          />
          <Info
            icon={<FiStar />}
            label="Rating"
            value={`${series.vote_average?.toFixed(1) || "N/A"} / 10`}
          />
          <Info
            icon={<FiGlobe />}
            label="Original Language"
            value={series.original_language?.toUpperCase() || "N/A"}
          />
          <Info label="Seasons" value={series.number_of_seasons ?? "N/A"} />
        </section>
      </ScrollReveal>
    </main>
  );
};

const Info = ({ icon, label, value }) => (
  <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4">
    <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-500">
      {icon}
      {label}
    </div>
    <p className="font-semibold text-neutral-200">{value}</p>
  </div>
);
export default TvDetails;
