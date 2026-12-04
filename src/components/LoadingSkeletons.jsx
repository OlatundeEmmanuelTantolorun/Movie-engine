const SkeletonBlock = ({ className = "" }) => (
  <div className={`rounded-lg bg-neutral-800/80 animate-pulse ${className}`} />
);

export const MovieCardSkeleton = () => (
  <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
    <SkeletonBlock className="aspect-[2/3] w-full rounded-none" />
    <div className="space-y-2 p-3">
      <SkeletonBlock className="h-4 w-4/5" />
      <SkeletonBlock className="h-3 w-2/5" />
    </div>
  </div>
);

export const MovieGridSkeleton = ({ count = 10 }) => (
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5" aria-hidden="true">
    {Array.from({ length: count }, (_, index) => (
      <MovieCardSkeleton key={index} />
    ))}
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

export const MovieDetailsSkeleton = () => (
  <main className="w-full animate-pulse" aria-label="Loading movie details" aria-busy="true">
    <section className="relative h-[calc(100vh-4rem)] min-h-[550px] overflow-hidden bg-neutral-900">
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/50 to-transparent" />
      <div className="relative z-10 flex h-full items-end">
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 md:px-12 lg:pb-14">
          <SkeletonBlock className="mb-6 h-9 w-24" />
          <SkeletonBlock className="h-12 w-3/4 max-w-2xl" />
          <div className="mt-5 flex gap-2">
            {[1, 2, 3].map((item) => <SkeletonBlock key={item} className="h-7 w-20 rounded-full" />)}
          </div>
          <div className="mt-6 space-y-2">
            <SkeletonBlock className="h-4 w-full max-w-2xl" />
            <SkeletonBlock className="h-4 w-5/6 max-w-xl" />
            <SkeletonBlock className="h-4 w-2/3 max-w-lg" />
          </div>
          <div className="mt-8 flex gap-3">
            <SkeletonBlock className="h-12 w-40 rounded-xl" />
            <SkeletonBlock className="h-12 w-44 rounded-xl" />
          </div>
        </div>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[280px_1fr] md:px-12">
      <SkeletonBlock className="mx-auto aspect-[2/3] w-full max-w-xs rounded-2xl" />
      <div>
        <SkeletonBlock className="mb-6 h-7 w-44" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4">
              <SkeletonBlock className="mb-3 h-3 w-2/3" />
              <SkeletonBlock className="h-5 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl space-y-4 border-t border-neutral-900 px-6 py-8 md:px-12">
      <SkeletonBlock className="h-7 w-32" />
      {[1, 2].map((item) => (
        <div key={item} className="space-y-3 rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
          <SkeletonBlock className="h-4 w-1/3" />
          <SkeletonBlock className="h-3 w-full" />
          <SkeletonBlock className="h-3 w-5/6" />
        </div>
      ))}
    </section>
  </main>
);
