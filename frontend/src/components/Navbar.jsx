import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  `flex min-w-[84px] flex-col items-center justify-center gap-1 rounded-none border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition ${
    isActive
      ? "border-black bg-black text-white shadow-floating"
      : "border-transparent bg-transparent text-slate-600 hover:border-black/70 hover:bg-white hover:text-black"
  }`;

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    if (location.pathname.startsWith("/search")) {
      setSearchInput(searchParams.get("query") || "");
      return;
    }

    setSearchInput("");
  }, [location.pathname, searchParams]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchInput.trim();

    if (!trimmed) {
      if (location.pathname.startsWith("/search")) {
        navigate("/");
      }
      return;
    }

    navigate(`/search?query=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-[#fbf8f2]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black bg-black font-display text-lg font-bold text-white shadow-floating">
            S
          </div>
          <div className="hidden md:block">
            <p className="font-display text-lg font-bold tracking-tight text-black">ShowcaseHub</p>
            <p className="text-[11px] uppercase tracking-[0.26em] text-slate-600">Student showcase portal</p>
          </div>
        </Link>

        <form
          onSubmit={handleSearchSubmit}
          className="hidden max-w-xl flex-1 lg:block"
        >
          <div className="flex items-center gap-3 rounded-full border border-black/15 bg-white px-4 py-3 shadow-card">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Search</span>
            <input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search student profiles..."
              className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-500"
            />
          </div>
        </form>

        <nav className="ml-auto flex items-center gap-1">
          <NavLink
            to="/"
            className={navLinkClass}
          >
            <span className="text-lg leading-none">⌂</span>
            Feed
          </NavLink>
          {user && (
            <NavLink
              to="/create"
              className={navLinkClass}
            >
              <span className="text-lg leading-none">+</span>
              Create
            </NavLink>
          )}
          {user && (
            <NavLink
              to="/profile"
              className={navLinkClass}
            >
              <span className="text-lg leading-none">●</span>
              Profile
            </NavLink>
          )}
          {user && isAdmin && (
            <NavLink
              to="/admin"
              className={navLinkClass}
            >
              <span className="text-lg leading-none">■</span>
              Admin
            </NavLink>
          )}
          {user ? (
            <div className="ml-2 flex items-center gap-3 border-l border-slate-300 pl-3">
              <div className="hidden text-right md:block">
                <p className="text-sm font-semibold text-slate-900">{user.fullName}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Batch {user.batchYear}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white font-semibold text-black shadow-card">
                {user.fullName?.slice(0, 1)}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:border-black hover:bg-black hover:text-white"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="ml-2 flex items-center gap-3 border-l border-slate-200 pl-3">
              <Link to="/signup" className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-black">
                Join now
              </Link>
              <Link to="/login" className="rounded-full border border-black px-4 py-2 text-sm font-semibold text-black">
                Sign in
              </Link>
            </div>
          )}
        </nav>
      </div>
      <div className="border-t border-black/10 px-4 py-3 lg:hidden">
        <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-7xl items-center gap-3 rounded-full border border-black/15 bg-white px-4 py-3 shadow-card">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Search</span>
          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search student profiles..."
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-500"
          />
        </form>
      </div>
    </header>
  );
};

export default Navbar;
