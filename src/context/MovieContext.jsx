import { useEffect, useState } from "react";
import { MovieContext } from "./MovieContextDefinition";
export { useMovieContext } from "./useMovieContext";
const FAVORITES_STORAGE_KEY = "movieengine:favorites";

const readFavorites = () => {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed)
      ? parsed.filter((movie) => movie && Number.isFinite(Number(movie.id)))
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
    setFavorites((current) =>
      current.some((item) => item.id === movie.id) ? current : [...current, movie],
    );
  };

  const removeFromFavorites = (id) => {
    setFavorites((current) => current.filter((movie) => movie.id !== id));
  };

  const isFavorite = (id) => favorites.some((movie) => movie.id === id);

  return (
    <MovieContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}>
      {children}
    </MovieContext.Provider>
  );
};

