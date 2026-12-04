import { Link } from "react-router-dom";

const MovieRoomFooter = () => (
  <footer className="mt-20 border-t border-white/[0.07] bg-[#0b0b0b]">
    <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
      <div>
        <Link to="/" className="text-sm font-black tracking-[0.16em] text-white">MOVIE <span className="text-red-500">ROOM</span></Link>
        <p className="mt-2 text-xs text-neutral-500">Find your next story.</p>
      </div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-neutral-400">
        <Link to="/" className="transition hover:text-white">Home</Link>
        <Link to="/discover" className="transition hover:text-white">Discover</Link>
        <Link to="/favorites" className="transition hover:text-white">Favorites</Link>
      </nav>
      <p className="text-[11px] text-neutral-600">Movie information provided by TMDB.</p>
    </div>
  </footer>
);

export default MovieRoomFooter;
