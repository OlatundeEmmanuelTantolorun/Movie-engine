const SkeletonBlock = ({ className = "" }) => (
  <div className={`rounded-lg bg-neutral-800/80 animate-pulse ${className}`} />
);

// Mirrors the default MovieCard: poster, title + date, and the Trailer button.
export const MovieCardSkeleton = () => (
  <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
    <SkeletonBlock className="aspect-[2/3] w-full rounded-none" />
    <div className="flex items-end justify-between gap-3 p-1">
      <div className="min-w-0 flex-1">
        <div className="min-h-[2.5rem] space-y-1.5 pt-1">
          <SkeletonBlock className="h-3.5 w-4/5" />
          <SkeletonBlock className="h-3.5 w-3/5" />
        </div>
        <SkeletonBlock className="mt-1 h-3 w-2/5" />
      </div>
      <SkeletonBlock className="h-8 w-[88px] shrink-0" />
    </div>
  </div>
);

export const MovieGridSkeleton = ({
  count = 10,
  columns = "grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5",
}) => (
  <div className={`grid ${columns}`} aria-hidden="true">
    {Array.from({ length: count }, (_, index) => (
      <MovieCardSkeleton key={index} />
    ))}
  </div>
);

// Mirrors Discover's bento layout (1 featured tile + 5 tiles).
export const MovieBentoSkeleton = () => (
  <div className="discover-bento-grid" aria-hidden="true">
    {Array.from({ length: 6 }, (_, index) => (
      <div className="discover-bento-item" key={index}>
        <SkeletonBlock
          className={`h-full min-h-[190px] w-full rounded-xl ${
            index === 0 ? "sm:min-h-[360px]" : "sm:min-h-[220px]"
          }`}
        />
      </div>
    ))}
  </div>
);

// Mirrors MovieCarousel: arrow buttons on top, then a row of cards.
export const MovieCarouselSkeleton = ({ count = 8 }) => (
  <div aria-hidden="true">
    <div className="mb-3 flex justify-end gap-2">
      <SkeletonBlock className="h-10 w-10 rounded-full" />
      <SkeletonBlock className="h-10 w-10 rounded-full" />
    </div>
    <div className="flex gap-4 overflow-hidden pb-5 pr-2">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="w-[min(43vw,190px)] shrink-0 sm:w-[210px] lg:w-[220px]">
          <MovieCardSkeleton />
        </div>
      ))}
    </div>
  </div>
);

export const HomeLoadingSkeleton = () => (
  <div className="space-y-14" aria-label="Loading movies" aria-busy="true">
    {[5, 6, 6, 5, 6].map((count, sectionIndex) => (
      <section key={sectionIndex}>
        <div className="mb-6 space-y-2">
          <SkeletonBlock className="h-6 w-44" />
          <SkeletonBlock className="h-3 w-64 max-w-full" />
        </div>
        <MovieGridSkeleton count={count} />
      </section>
    ))}
  </div>
);

const SECTION = "mx-auto max-w-7xl border-t border-neutral-900 px-6 md:px-12";

const StorylineSkeleton = () => (
  <section className={`${SECTION} py-10`}>
    <SkeletonBlock className="mb-4 h-8 w-36" />
    <div className="max-w-3xl space-y-4">
      <SkeletonBlock className="h-4 w-full" />
      <SkeletonBlock className="h-4 w-11/12" />
      <SkeletonBlock className="h-4 w-2/3" />
    </div>
  </section>
);

const CastSkeleton = () => (
  <section className={`${SECTION} py-10`}>
    <div className="mb-6 flex items-center justify-between gap-4">
      <SkeletonBlock className="h-8 w-32" />
      <div className="flex gap-2">
        <SkeletonBlock className="h-9 w-9 rounded-full" />
        <SkeletonBlock className="h-9 w-9 rounded-full" />
      </div>
    </div>
    <div className="flex gap-4 overflow-hidden pb-4">
      {Array.from({ length: 10 }, (_, index) => (
        <div key={index} className="w-[120px] shrink-0 sm:w-[140px]">
          <SkeletonBlock className="aspect-[2/3] w-full rounded-xl" />
          <SkeletonBlock className="mt-2 h-4 w-4/5" />
          <SkeletonBlock className="mt-1.5 h-3 w-3/5" />
        </div>
      ))}
    </div>
  </section>
);

const ReviewsSkeleton = () => (
  <section className={`${SECTION} py-10`}>
    <SkeletonBlock className="mb-6 h-8 w-32" />
    <div className="space-y-4">
      {[1, 2].map((item) => (
        <div key={item} className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <SkeletonBlock className="h-5 w-1/4" />
            <SkeletonBlock className="h-6 w-14 rounded-full" />
          </div>
          <div className="space-y-2.5">
            <SkeletonBlock className="h-3 w-full" />
            <SkeletonBlock className="h-3 w-full" />
            <SkeletonBlock className="h-3 w-5/6" />
          </div>
        </div>
      ))}
    </div>
  </section>
);

const InfoCardSkeleton = () => (
  <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4">
    <SkeletonBlock className="mb-3 h-3 w-2/3" />
    <SkeletonBlock className="h-5 w-4/5" />
  </div>
);

/**
 * Page skeleton that mirrors MovieDetails (variant="movie") and
 * TvDetails (variant="tv"): same hero height, same sections, same order.
 */
export const MovieDetailsSkeleton = ({ variant = "movie" }) => {
  const isTv = variant === "tv";

  return (
    <main className="w-full" aria-label={isTv ? "Loading series details" : "Loading movie details"} aria-busy="true">
      <section className="relative h-[100svh] min-h-screen w-full overflow-hidden bg-neutral-950">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/10 to-transparent via-30%" />

        {/* Back link, same spot as the real page */}
        <div className="absolute left-0 right-0 top-3 z-20">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <SkeletonBlock className="h-[22px] w-16" />
          </div>
        </div>

        <div className="relative z-10 flex h-full items-end">
          <div className="mx-auto w-full max-w-7xl px-6 pb-12 md:px-12 lg:pb-14">
            <div className="max-w-3xl">
              {isTv && <SkeletonBlock className="mb-3 h-4 w-24" />}
              <SkeletonBlock className="h-11 w-3/4 sm:h-[60px] md:h-[75px]" />
              <div className="mt-4 flex flex-wrap gap-2">
                {[1, 2, 3].map((item) => (
                  <SkeletonBlock key={item} className="h-[26px] w-20 rounded-full" />
                ))}
              </div>
              <div className={`mt-6 space-y-2.5 ${isTv ? "max-w-2xl" : ""}`}>
                <SkeletonBlock className="h-4 w-full" />
                <SkeletonBlock className="h-4 w-full" />
                <SkeletonBlock className="h-4 w-11/12" />
                <SkeletonBlock className="h-4 w-2/3" />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {!isTv && <SkeletonBlock className="h-[50px] w-44 rounded-xl" />}
                <SkeletonBlock className={`h-[50px] rounded-xl ${isTv ? "w-48" : "w-52"}`} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {isTv ? (
        <section className="mx-auto grid max-w-7xl gap-4 px-6 py-14 sm:grid-cols-2 md:px-12 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <InfoCardSkeleton key={index} />
          ))}
        </section>
      ) : (
        <section className="mx-auto grid max-w-7xl items-start gap-10 px-6 py-16 md:px-12 lg:grid-cols-[280px_1fr]">
          <SkeletonBlock className="mx-auto aspect-[2/3] w-full max-w-xs rounded-2xl lg:mx-0" />
          <div>
            <SkeletonBlock className="mb-6 h-8 w-44" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <InfoCardSkeleton key={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      <StorylineSkeleton />
      <CastSkeleton />
      <ReviewsSkeleton />

      {!isTv && (
        <section className={`${SECTION} py-12`}>
          <SkeletonBlock className="mb-2 h-8 w-44" />
          <SkeletonBlock className="mb-6 h-4 w-80 max-w-full" />
          <MovieCarouselSkeleton count={8} />
        </section>
      )}
    </main>
  );
};
