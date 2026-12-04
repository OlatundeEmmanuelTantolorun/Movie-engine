import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Discover from "./pages/Discover";
import Favorite from "./pages/Favorite";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import TvDetails from "./pages/TvDetails";

function App() {
  const { pathname } = useLocation();

  // Keep navigation available on Home, Discover, and Favorites.
  // Hide it only on individual movie and TV detail pages.
  const hideNavbar =
    pathname.startsWith("/movie/") || pathname.startsWith("/tv/");

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      <ScrollToTop />
      {!hideNavbar && <Navbar />}

      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/favorites" element={<Favorite />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/tv/:id" element={<TvDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
