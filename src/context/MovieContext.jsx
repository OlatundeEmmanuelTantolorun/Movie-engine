import { useEffect, useState } from "react";
import { MovieContext } from "./MovieContextDefinition";
const FAVORITES_STORAGE_KEY = "movieengine:favorites";

// Movies and TV shows can share the same TMDB id, so favorites are keyed by type + id.
const mediaTypeOf = (item) => (item?.media_type === "tv" ? "tv" : "movie");
const sameItem = (item, id, mediaType) =>
  Number(item.id) === Number(id) && mediaTypeOf(item) === mediaType;

const readFavorites = () => {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed)
      ? parsed
          .filter((movie) => movie && Number.isFinite(Number(movie.id)))
          .map((movie) => ({ ...movie, media_type: mediaTypeOf(movie) }))
      : [];
  } catch (error) {
    console.warn("Could not read saved favorites:", error);
    return [];
  }
};

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(readFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.warn("Could not save favorites in this browser:", error);
    }
  }, [favorites]);

  const addToFavorites = (movie) => {
    if (!movie?.id) return;
    const mediaType = mediaTypeOf(movie);
    setFavorites((current) =>
      current.some((item) => sameItem(item, movie.id, mediaType))
        ? current
        : [...current, { ...movie, media_type: mediaType }],
    );
  };

  const removeFromFavorites = (id, mediaType = "movie") => {
    setFavorites((current) =>
      current.filter((item) => !sameItem(item, id, mediaType)),
    );
  };

  const isFavorite = (id, mediaType = "movie") =>
    favorites.some((item) => sameItem(item, id, mediaType));

  return (
    <MovieContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}>
      {children}
    </MovieContext.Provider>
  );
};

