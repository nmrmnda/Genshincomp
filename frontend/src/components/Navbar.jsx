import { Link, useLocation } from "react-router-dom";
import { Sparkles, GitCompareArrows, Star } from "lucide-react";

export default function Navbar() {
  const { pathname } = useLocation();
  const link = (to, label, Icon, testId) => {
    const active = pathname === to || (to !== "/" && pathname.startsWith(to));
    return (
      <Link
        to={to}
        data-testid={testId}
        className={`inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] px-3 py-2 rounded-full transition-all border ${
          active
            ? "border-yellow-500/40 text-yellow-300 bg-yellow-500/5"
            : "border-transparent text-slate-400 hover:text-yellow-200 hover:border-yellow-500/20"
        }`}
      >
        <Icon className="h-3.5 w-3.5" />
        {label}
      </Link>
    );
  };

  return (
    <header
      data-testid="app-navbar"
      className="sticky top-0 z-30 backdrop-blur-xl bg-[#0A0F1D]/70 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          to="/"
          data-testid="brand-home-link"
          className="flex items-center gap-3 group"
        >
          <div className="relative">
            <div className="h-9 w-9 rounded-xl border border-yellow-500/40 bg-gradient-to-br from-yellow-600/30 to-yellow-900/10 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-yellow-400" />
            </div>
            <div className="absolute inset-0 rounded-xl blur-lg bg-yellow-500/20 opacity-60 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="leading-tight">
            <p
              className="text-white text-lg sm:text-xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
            >
              GenshinComp
            </p>
            <p className="text-[10px] uppercase tracking-[0.32em] text-yellow-500/70">
              Team Builder
            </p>
          </div>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {link("/", "Roster", Sparkles, "nav-roster")}
          {link("/compare", "Compare", GitCompareArrows, "nav-compare")}
          {link("/favorites", "Favorites", Star, "nav-favorites")}
        </nav>
      </div>
    </header>
  );
}
