import { useRef } from "react";
import { FiChevronLeft, FiChevronRight, FiUser } from "react-icons/fi";
import MediaImage from "./MediaImage";

const CastList = ({ cast = [] }) => {
  const trackRef = useRef(null);
  const members = cast.filter((person) => person?.name).slice(0, 20);

  const move = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * Math.max(track.clientWidth * 0.8, 240),
      behavior: "smooth",
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-10 border-t border-neutral-900">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-neutral-100">Top Cast</h2>
        {members.length > 4 && (
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Scroll cast left" className="grid h-9 w-9 place-items-center rounded-full border border-neutral-700 bg-neutral-900 text-neutral-100 transition hover:border-red-500 hover:bg-red-600">
              <FiChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Scroll cast right" className="grid h-9 w-9 place-items-center rounded-full border border-neutral-700 bg-neutral-900 text-neutral-100 transition hover:border-red-500 hover:bg-red-600">
              <FiChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {members.length === 0 ? (
        <p className="text-neutral-500 text-sm">Cast information isn't available yet.</p>
      ) : (
        <div ref={trackRef} className="movie-carousel-track flex snap-x gap-4 overflow-x-auto pb-4">
          {members.map((person) => (
            <div key={person.credit_id || person.id} className="w-[120px] shrink-0 snap-start sm:w-[140px]">
              <div className="aspect-[2/3] overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
                {person.profile_path ? (
                  <MediaImage
                    src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                    alt={person.name}
                    loading="lazy"
                    fallbackLabel="No photo"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-neutral-700">
                    <FiUser size={34} />
                  </div>
                )}
              </div>
              <p className="mt-2 line-clamp-2 text-sm font-semibold leading-tight text-neutral-200" title={person.name}>{person.name}</p>
              {person.character && (
                <p className="mt-0.5 line-clamp-2 text-xs text-neutral-500" title={person.character}>{person.character}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CastList;
