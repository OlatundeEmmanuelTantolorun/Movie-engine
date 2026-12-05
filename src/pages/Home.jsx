import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import MovieCard from "../components/MovieCard";
import { MovieGridSkeleton } from "../components/LoadingSkeletons";
import { fetchMovies, searchMovies } from "../services/api";
import desktopImage from "../assets/desktopImage.jpg";
import mobileImage from "../assets/mobileImage.jpg";

const Home = () => {
  const [mostWatched, setMostWatched] = useState([]);
  const [moviesLoading, setMoviesLoading] = useState(true);
  // The submitted search lives in the URL (?q=...) so the browser Back button
  // from a movie page returns to the same results instead of a blank page.
  const [searchParams, setSearchParams] = useSearchParams();
  const submittedQuery = searchParams.get("q")?.trim() || "";
  const [searchQuery, setSearchQuery] = useState(submittedQuery);
  const [syncedQuery, setSyncedQuery] = useState(submittedQuery);
  const [searchState, setSearchState] = useState({ query: "", results: [], error: "" });
  const [error, setError] = useState("");
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  if (syncedQuery !== submittedQuery) {
    setSyncedQuery(submittedQuery);
    setSearchQuery(submittedQuery);
  }
  const searchLoading = Boolean(submittedQuery) && searchState.query !== submittedQuery;
  const searchResults = searchState.query === submittedQuery ? searchState.results : [];
  const searchError = searchState.query === submittedQuery ? searchState.error : "";
  const searchResultsRef = useRef(null);

  useEffect(() => {
    let isActive = true;

    const loadMovies = async () => {
      try {
        const movies = await fetchMovies();
        if (!isActive) return;

        setMostWatched(movies.slice(0, 8));
      } catch (err) {
        if (isActive) {
          console.error("Failed to load landing page movies:", err);
          setError(
            "We couldn't load the movie selection. Please try again shortly.",
          );
        }
      } finally {
        if (isActive) setMoviesLoading(false);
      }
    };

    loadMovies();
    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (!submittedQuery) return;
    let isActive = true;

    searchMovies(submittedQuery)
      .then((results) => {
        if (isActive) setSearchState({ query: submittedQuery, results, error: "" });
      })
      .catch((err) => {
        console.error("Movie search failed:", err);
        if (isActive)
          setSearchState({
            query: submittedQuery,
            results: [],
            error: err.message || "Search is unavailable right now. Please try again.",
          });
      });

    return () => {
      isActive = false;
    };
  }, [submittedQuery]);

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();

    if (!query) {
      setSearchParams({}, { replace: true });
      return;
    }
    if (query === submittedQuery) return;
    setSearchParams({ q: query });
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchParams({}, { replace: true });
  };

  useEffect(() => {
    if (!submittedQuery || searchLoading) return;

    searchResultsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [submittedQuery, searchLoading]);

  return (
    <main className="min-h-screen bg-[#101010] text-white">
      <section className="landing-hero relative isolate flex min-h-[680px] items-center overflow-hidden border-b border-white/[0.06] sm:min-h-[720px]">
        {!heroImageFailed ? (
          <picture>
            <source media="(max-width: 767px)" srcSet={mobileImage} />
            <img
              src={desktopImage}
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              onError={() => setHeroImageFailed(true)}
              className="hero-backdrop absolute inset-0 -z-20 h-full w-full object-cover object-center"
            />
          </picture>
        ) : (
          <div
            className="absolute inset-0 -z-20 bg-gradient-to-br from-[#271014] via-[#101010] to-black"
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101010]/85 via-[#101010]/45 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101010] via-transparent to-[#101010]/25" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_45%,rgba(190,25,42,0.12),transparent_48%)]" />

        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 md:pb-24 md:pt-36 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-red-400 sm:text-xs">
              <span className="h-px w-7 bg-red-500" /> Your next story starts
              here
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Find something
              <span className="block text-red-500">worth watching.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-neutral-300 sm:text-base sm:leading-8">
              Discover unforgettable stories, revisit the classics, and find the
              movie that fits your mood.
            </p>

            <form
              onSubmit={handleSearch}
              role="search"
              className="mt-9 flex w-full max-w-2xl items-center gap-2 rounded-xl border border-white/15 bg-[#171717]/90 p-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl transition focus-within:border-red-500/70"
            >
              <FiSearch
                aria-hidden="true"
                className="ml-3 shrink-0 text-neutral-400"
                size={19}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search movies and TV shows by title..."
                aria-label="Search movies and TV shows"
                className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm text-white outline-none placeholder:text-neutral-500 sm:text-base"
              />
              <button
                type="submit"
                disabled={searchLoading}
                className="shrink-0 rounded-lg bg-red-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-red-500 disabled:cursor-wait disabled:opacity-70 sm:px-6 sm:text-sm"
              >
                {searchLoading ? "Searching..." : "Search"}
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/discover"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-950/30 transition duration-200 hover:-translate-y-0.5 hover:bg-red-500 hover:shadow-red-900/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
              >
                Discover Movies
                <FiArrowRight
                  className="transition-transform group-hover:translate-x-1"
                  size={17}
                />
              </Link>
              <span className="text-xs text-neutral-400">
                Browse movies, genres, and more
              </span>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 md:pt-16 lg:px-12">
        {(error || searchError) && (
          <p
            role="alert"
            className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {searchError || error}
          </p>
        )}

        {submittedQuery ? (
          <section
            ref={searchResultsRef}
            aria-live="polite"
            aria-busy={searchLoading}
            className="scroll-mt-24"
          >
            <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-red-400">
                  Movie search
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Results for “{submittedQuery}”
                </h2>
              </div>
              <button
                onClick={clearSearch}
                className="text-sm font-semibold text-neutral-400 transition hover:text-white"
              >
                Clear search
              </button>
            </div>
            {searchLoading ? (
              <MovieGridSkeleton count={8} columns="grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5" />
            ) : searchResults.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                {searchResults.map((movie) => (
                  <MovieCard key={`${movie.media_type}-${movie.id}`} movie={movie} />
                ))}
              </div>
            ) : !searchError ? (
              <p className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-5 py-10 text-center text-sm text-neutral-400">
                No movies found. Try another title or search term.
              </p>
            ) : null}
          </section>
        ) : (
          <section aria-label="Most watched movies" aria-busy={moviesLoading}>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-red-400">
                  A good place to start
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Most Watched
                </h2>
                <p className="mt-2 text-sm text-neutral-400">
                  A few popular picks to get your next movie night started.
                </p>
              </div>
              <Link
                to="/discover"
                className="group inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-red-400"
              >
                Discover all movies
                <FiArrowRight
                  className="transition-transform group-hover:translate-x-1"
                  size={16}
                />
              </Link>
            </div>

            {moviesLoading ? (
              <MovieGridSkeleton count={4} columns="grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4" />
            ) : mostWatched.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {mostWatched.slice(0, 4).map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-5 py-10 text-center text-sm text-neutral-400">
                Movie selections are unavailable right now. You can still head
                to Discover to browse.
              </p>
            )}

            <div className="mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#211416] via-[#191315] to-[#151515] px-6 py-8 sm:px-9 sm:py-10">
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-red-400">
                    More to discover
                  </p>
                  <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Your next favourite is out there.
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-neutral-400">
                    Browse the full collection and find something for every
                    mood.
                  </p>
                </div>
                <Link
                  to="/discover"
                  className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-xl border border-red-500/40 bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:border-red-400 hover:bg-red-500"
                >
                  Discover Movies
                  <FiArrowRight
                    className="transition-transform group-hover:translate-x-1"
                    size={17}
                  />
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default Home;
