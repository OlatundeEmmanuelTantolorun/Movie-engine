import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import MovieCarousel from "../components/MovieCarousel";
import MovieRoomFooter from "../components/MovieRoomFooter";
import SearchBar from "../components/SearchBar";
import ScrollReveal from "../components/ScrollReveal";
import {
  MovieGridSkeleton,
  MovieBentoSkeleton,
  MovieCarouselSkeleton,
} from "../components/LoadingSkeletons";
import {
  searchMovies,
  fetchMovies,
  fetchUpcomingMovies,
  fetchTopRatedMovies,
  fetchNowPlayingMovies,
  fetchTrendingMovies,
  fetchAnimeSeries,
  fetchKoreanDramas,
} from "../services/api";

const Discover = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const submittedQuery = searchParams.get("q")?.trim() || "";
  const [searchQuery, setSearchQuery] = useState(submittedQuery);
  const [syncedQuery, setSyncedQuery] = useState(submittedQuery);
  const [searchState, setSearchState] = useState({ query: "", results: [], error: "" });
  if (syncedQuery !== submittedQuery) {
    setSyncedQuery(submittedQuery);
    setSearchQuery(submittedQuery);
  }
  const searchLoading = Boolean(submittedQuery) && searchState.query !== submittedQuery;
  const searchResults = searchState.query === submittedQuery ? searchState.results : [];
  const searchError = searchState.query === submittedQuery ? searchState.error : "";
  const [movies, setMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [error, setError] = useState(null);
  const [sectionLoading, setSectionLoading] = useState({
    popular: true,
    upcoming: true,
    topRated: true,
    nowPlaying: true,
    trending: true,
    anime: true,
    kdrama: true,
  });
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [animeSeries, setAnimeSeries] = useState([]);
  const [koreanDramas, setKoreanDramas] = useState([]);
  const searchResultsRef = useRef(null);

  useEffect(() => {
    let isActive = true;
    const loadSection = async (key, fetcher, setter) => {
      try {
        const results = await fetcher();
        if (isActive)
          setter(
            key === "anime" || key === "kdrama"
              ? results.map((item) => ({
                  ...item,
                  title: item.name,
                  release_date: item.first_air_date,
                  media_type: "tv",
                }))
              : results,
          );
      } catch (err) {
        console.error(`Failed to load ${key} movies:`, err);
        if (isActive) setError("Some movie sections could not be loaded.");
      } finally {
        if (isActive)
          setSectionLoading((current) => ({ ...current, [key]: false }));
      }
    };

    loadSection("popular", fetchMovies, setMovies);
    loadSection("upcoming", fetchUpcomingMovies, setUpcomingMovies);
    loadSection("topRated", fetchTopRatedMovies, setTopRatedMovies);
    loadSection("nowPlaying", fetchNowPlayingMovies, setNowPlayingMovies);
    loadSection("trending", fetchTrendingMovies, setTrendingMovies);
    loadSection("anime", fetchAnimeSeries, setAnimeSeries);
    loadSection("kdrama", fetchKoreanDramas, setKoreanDramas);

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
        console.error(err);
        if (isActive)
          setSearchState({ query: submittedQuery, results: [], error: "Failed to search movies." });
      });

    return () => {
      isActive = false;
    };
  }, [submittedQuery]);

  const handleInputChange = (value) => {
    setSearchQuery(value);
    if (!value.trim() && submittedQuery) setSearchParams({}, { replace: true });
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      if (submittedQuery) setSearchParams({}, { replace: true });
      return;
    }
    if (query === submittedQuery) return;
    setSearchParams({ q: query });
  };

  useEffect(() => {
    if (!submittedQuery || searchLoading) return;
    searchResultsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [submittedQuery, searchLoading]);

  return (
    <>
      <main className="min-h-screen bg-[#101010] px-5 pb-16 pt-24 text-neutral-100 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/[0.07] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.24em] text-red-400">
                Your movie destination
              </p>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                Discover Movies
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-400">
                Explore what's trending, find upcoming releases, and browse
                highly rated films.
              </p>
            </div>
            <SearchBar
              value={searchQuery}
              onChange={handleInputChange}
              onSubmit={handleSearch}
              isLoading={searchLoading}
              placeholder="Search movies and TV shows..."
              className="group relative flex w-full max-w-md items-center rounded-xl border border-neutral-800 bg-neutral-900 p-1.5 transition focus-within:border-red-500/60"
              inputClassName="w-full bg-transparent py-2.5 pl-3 pr-24 text-sm text-neutral-100 outline-none placeholder:text-neutral-500"
              buttonClassName="absolute right-1.5 top-1.5 bottom-1.5 rounded-lg bg-red-600 px-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-500 disabled:cursor-wait disabled:opacity-70"
            />
          </div>

          {(error || searchError) && (
            <p role="alert" className="mb-6 text-center text-sm text-red-400">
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
              <div className="mb-6">
                <h2 className="text-xl font-extrabold tracking-tight">
                  Search Results for “{submittedQuery}”
                </h2>
              </div>
              {searchLoading ? (
                <MovieGridSkeleton count={10} />
              ) : searchResults.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                  {searchResults.map((movie) => (
                    <MovieCard key={`${movie.media_type}-${movie.id}`} movie={movie} />
                  ))}
                </div>
              ) : !searchError ? (
                <p className="py-12 text-center text-sm text-neutral-400">
                  No movies found. Try another search.
                </p>
              ) : null}
            </section>
          ) : (
            <div className="space-y-16">
              <ScrollReveal>
                <section>
                  <SectionHeading
                    title="Trending Movies"
                    description="Movies gaining attention right now."
                  />
                  {sectionLoading.trending ? (
                    <MovieBentoSkeleton />
                  ) : (
                    <MovieGrid movies={trendingMovies} />
                  )}
                </section>
              </ScrollReveal>
              <ScrollReveal>
                <section>
                  <SectionHeading
                    title="Recent Releases & Upcoming"
                    description="New arrivals and highly anticipated releases."
                  />
                  {sectionLoading.upcoming ? (
                    <MovieBentoSkeleton />
                  ) : (
                    <MovieGrid movies={upcomingMovies.slice(0, 6)} />
                  )}
                </section>
              </ScrollReveal>
              <ScrollReveal>
                <section>
                  <SectionHeading
                    title="Now Playing"
                    description="Movies currently playing in theaters."
                  />
                  {sectionLoading.nowPlaying ? (
                    <MovieBentoSkeleton />
                  ) : (
                    <MovieGrid movies={nowPlayingMovies} />
                  )}
                </section>
              </ScrollReveal>
              <ScrollReveal>
                <section>
                  <SectionHeading
                    title="Top Rated Movies"
                    description="Highly rated movies worth adding to your watchlist."
                  />
                  {sectionLoading.topRated ? (
                    <MovieCarouselSkeleton />
                  ) : (
                    <MovieCarousel
                      movies={topRatedMovies}
                      label="top rated movies"
                    />
                  )}
                </section>
              </ScrollReveal>
              <ScrollReveal>
                <section>
                  <SectionHeading
                    title="Popular Movies"
                    description="More movies to add to your list."
                  />
                  {sectionLoading.popular ? (
                    <MovieBentoSkeleton />
                  ) : (
                    <MovieGrid movies={movies} />
                  )}
                </section>
              </ScrollReveal>
              <ScrollReveal>
                <section>
                  <SectionHeading
                    title="Anime"
                    description="Popular Japanese animated series, from new discoveries to fan favourites."
                  />
                  {sectionLoading.anime ? (
                    <MovieCarouselSkeleton />
                  ) : (
                    <MovieCarousel movies={animeSeries} label="anime series" />
                  )}
                </section>
              </ScrollReveal>
              <ScrollReveal>
                <section>
                  <SectionHeading
                    title="K-Dramas"
                    description="Popular Korean dramas worth adding to your watchlist."
                  />
                  {sectionLoading.kdrama ? (
                    <MovieCarouselSkeleton />
                  ) : (
                    <MovieCarousel
                      movies={koreanDramas}
                      label="Korean dramas"
                    />
                  )}
                </section>
              </ScrollReveal>
            </div>
          )}
        </div>
      </main>
      <MovieRoomFooter />
    </>
  );
};

const SectionHeading = ({ title, description }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h2 className="text-xl font-extrabold tracking-tight text-neutral-100">
        {title}
      </h2>
      <p className="mt-1 text-xs text-neutral-500">{description}</p>
    </div>
    <span
      className="h-px min-w-10 flex-1 bg-gradient-to-r from-red-500/30 to-transparent"
      aria-hidden="true"
    />
  </div>
);

const MovieGrid = ({ movies }) => {
  if (!movies.length)
    return (
      <p className="py-8 text-sm text-neutral-500">
        No movies available in this section right now.
      </p>
    );
  const featuredMovies = movies.slice(0, 6);
  const remainingMovies = movies.slice(6);

  return (
    <>
      <div className="discover-bento-grid">
        {featuredMovies.map((movie, index) => (
          <div className="discover-bento-item" key={movie.id}>
            <MovieCard
              movie={movie}
              variant={index === 0 ? "featured" : "tile"}
            />
          </div>
        ))}
      </div>
      {remainingMovies.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {remainingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </>
  );
};

export default Discover;
