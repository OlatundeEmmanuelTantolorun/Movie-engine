export class MovieApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "MovieApiError";
    this.status = status;
  }
}

const fetchFromProxy = async (endpoint, query = "") => {
  const url = `/api/movies?endpoint=${encodeURIComponent(endpoint)}${
    query ? `&query=${encodeURIComponent(query)}` : ""
  }`;

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new MovieApiError(
      "Could not connect to the movie service. Check your internet connection and try again.",
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new MovieApiError(
      `The movie service returned an invalid response (HTTP ${response.status}).`,
      response.status,
    );
  }

  if (!response.ok) {
    const message =
      typeof data?.error === "string"
        ? data.error
        : `The movie service request failed (HTTP ${response.status}).`;
    throw new MovieApiError(message, response.status);
  }

  return data;
};

const resultsFrom = (data) =>
  Array.isArray(data?.results) ? data.results : [];

export const fetchMovies = async () =>
  resultsFrom(await fetchFromProxy("/movie/popular"));

export const fetchMovieDetails = async (id) => {
  if (!id) throw new MovieApiError("A movie ID is required.", 400);
  return fetchFromProxy(`/movie/${encodeURIComponent(id)}`);
};

const uniqueById = (items) => {
  const seen = new Set();

  return items.filter((item) => {
    const key = `${item.media_type || "tv"}-${item.id}`;

    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });
};

export const searchMovies = async (query) => {
  if (!query?.trim()) return [];

  const term = query.trim();

  // Search movies and TV series together.
  const [movieResponse, tvResponse] = await Promise.allSettled([
    fetchFromProxy("/search/movie", term),
    fetchFromProxy("/search/tv", term),
  ]);

  const movieResults =
    movieResponse.status === "fulfilled"
      ? resultsFrom(movieResponse.value).map((item) => ({
          ...item,
          media_type: "movie",
        }))
      : [];

  const tvResults =
    tvResponse.status === "fulfilled"
      ? resultsFrom(tvResponse.value).map((item) => ({
          ...item,
          media_type: "tv",
        }))
      : [];

  if (movieResponse.status === "rejected" && tvResponse.status === "rejected") {
    throw movieResponse.reason;
  }

  return uniqueById([...movieResults, ...tvResults]).sort(
    (a, b) => (b.popularity || 0) - (a.popularity || 0),
  );
};

export const fetchMovieTrailer = async (movieId) => {
  if (!movieId) throw new MovieApiError("A movie ID is required.", 400);
  const data = await fetchFromProxy(
    `/movie/${encodeURIComponent(movieId)}/videos`,
  );
  const trailer =
    resultsFrom(data).find(
      (video) => video.type === "Trailer" && video.site === "YouTube",
    ) || resultsFrom(data).find((video) => video.site === "YouTube");
  return trailer ? trailer.key : null;
};

export const fetchMovieReviews = async (movieId) =>
  resultsFrom(
    await fetchFromProxy(`/movie/${encodeURIComponent(movieId)}/reviews`),
  );

export const fetchSimilarMovies = async (id) =>
  resultsFrom(await fetchFromProxy(`/movie/${encodeURIComponent(id)}/similar`));

export const fetchUpcomingMovies = async () =>
  resultsFrom(await fetchFromProxy("/movie/upcoming"));
export const fetchTopRatedMovies = async () =>
  resultsFrom(await fetchFromProxy("/movie/top_rated"));
export const fetchNowPlayingMovies = async () =>
  resultsFrom(await fetchFromProxy("/movie/now_playing"));
export const fetchTrendingMovies = async () =>
  resultsFrom(await fetchFromProxy("/trending/movie/week"));

// TV discovery endpoints are used for Anime and Korean dramas.
export const fetchAnimationMovies = async () =>
  resultsFrom(
    await fetchFromProxy(
      "/discover/movie?with_genres=16&sort_by=popularity.desc&include_adult=false",
    ),
  );

export const fetchAnimeSeries = async () =>
  resultsFrom(
    await fetchFromProxy(
      "/discover/tv?with_genres=16&with_origin_country=JP&sort_by=first_air_date.desc&include_adult=false",
    ),
  );

export const fetchKoreanMovies = async () =>
  resultsFrom(
    await fetchFromProxy(
      "/discover/movie?with_original_language=ko&primary_release_date.gte=2020-01-01&primary_release_date.lte=2026-12-31&sort_by=primary_release_date.desc&include_adult=false",
    ),
  );

export const fetchKoreanDramas = async () => {
  const base =
    "/discover/tv?with_origin_country=KR&with_original_language=ko&include_adult=false";

  const [recentResponse, popularResponse] = await Promise.allSettled([
    fetchFromProxy(`${base}&sort_by=first_air_date.desc&page=1`),
    fetchFromProxy(`${base}&sort_by=popularity.desc&page=1`),
  ]);

  const recent =
    recentResponse.status === "fulfilled"
      ? resultsFrom(recentResponse.value)
      : [];

  const popular =
    popularResponse.status === "fulfilled"
      ? resultsFrom(popularResponse.value)
      : [];

  if (
    recentResponse.status === "rejected" &&
    popularResponse.status === "rejected"
  ) {
    throw recentResponse.reason;
  }

  return uniqueById([...recent, ...popular]);
};

export const fetchTvDetails = async (id) => {
  if (!id) throw new MovieApiError("A TV series ID is required.", 400);
  return fetchFromProxy(`/tv/${encodeURIComponent(id)}`);
};

export const fetchTvTrailer = async (seriesId) => {
  if (!seriesId) throw new MovieApiError("A TV series ID is required.", 400);
  const data = await fetchFromProxy(
    `/tv/${encodeURIComponent(seriesId)}/videos`,
  );
  const trailer =
    resultsFrom(data).find(
      (video) => video.type === "Trailer" && video.site === "YouTube",
    ) || resultsFrom(data).find((video) => video.site === "YouTube");
  return trailer ? trailer.key : null;
};

export const fetchMovieRecommendations = async (id) => {
  if (!id) throw new MovieApiError("A movie ID is required.", 400);
  return resultsFrom(
    await fetchFromProxy(`/movie/${encodeURIComponent(id)}/recommendations`),
  );
};

export const fetchMovieCredits = async (id) => {
  if (!id) throw new MovieApiError("A movie ID is required.", 400);
  const data = await fetchFromProxy(`/movie/${encodeURIComponent(id)}/credits`);
  return Array.isArray(data?.cast) ? data.cast : [];
};

export const fetchTvCredits = async (id) => {
  if (!id) throw new MovieApiError("A TV series ID is required.", 400);
  const data = await fetchFromProxy(`/tv/${encodeURIComponent(id)}/credits`);
  return Array.isArray(data?.cast) ? data.cast : [];
};

export const fetchTvReviews = async (id) => {
  if (!id) throw new MovieApiError("A TV series ID is required.", 400);
  return resultsFrom(await fetchFromProxy(`/tv/${encodeURIComponent(id)}/reviews`));
};
