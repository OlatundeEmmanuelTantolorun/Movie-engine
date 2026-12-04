import { Link, useLocation } from "react-router-dom";
import Logo from "../../assets/myLogoB.png";
import MediaImage from "../MediaImage";

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const linkClass = (active) =>
    `relative py-2 text-xs font-semibold tracking-wide transition-colors duration-200 sm:text-sm ${
      active ? "text-red-400" : "text-neutral-400 hover:text-white"
    }`;

  return (
    <nav className="fixed left-0 top-0 z-50 flex h-16 w-full items-center justify-between border-b border-white/[0.07] bg-[#101010]/85 px-5 shadow-[0_4px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:px-8 lg:px-12">
      <Link to="/" aria-label="Movie Room home" className="group flex shrink-0 items-center">
        <MediaImage
          src={Logo}
          alt="Movie Room"
          fallbackLabel="Movie Room"
          className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </Link>

      <div className="flex items-center gap-4 sm:gap-7">
        <Link to="/" aria-current={isActive("/") ? "page" : undefined} className={linkClass(isActive("/"))}>
          Home
          {isActive("/") && <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-red-500" />}
        </Link>
        <Link to="/discover" aria-current={isActive("/discover") ? "page" : undefined} className={linkClass(isActive("/discover"))}>
          Discover
          {isActive("/discover") && <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-red-500" />}
        </Link>
        <Link to="/favorites" aria-current={isActive("/favorites") ? "page" : undefined} className={linkClass(isActive("/favorites"))}>
          Favorites
          {isActive("/favorites") && <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-red-500" />}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
