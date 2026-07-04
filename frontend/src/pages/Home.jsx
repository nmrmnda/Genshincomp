import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Star, StarOff, ArrowRight, Filter } from "lucide-react";
import { CHARACTERS, ELEMENTS } from "../data/characters";
import { ELEMENT_COLORS } from "../lib/recommend";
import CharacterPortrait from "../components/CharacterPortrait";
import { getFavorites, toggleFavorite as toggleFav } from "../lib/favorites";

const TIER_COLORS = {
  "5-star limited": "text-yellow-300 border-yellow-500/40 bg-yellow-500/5",
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [element, setElement] = useState("All");
  const [favs, setFavs] = useState(getFavorites());
  const [onlyFavs, setOnlyFavs] = useState(false);

  useEffect(() => {
    setFavs(getFavorites());
  }, []);

  const filtered = useMemo(() => {
    return CHARACTERS.filter((c) => {
      if (element !== "All" && c.element !== element) return false;
      if (query && !c.name.toLowerCase().includes(query.toLowerCase()))
        return false;
      if (onlyFavs && !favs.includes(c.id)) return false;
      return true;
    });
  }, [query, element, onlyFavs, favs]);

  const handleFav = (id) => setFavs(toggleFav(id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121A2F]/50 backdrop-blur-xl p-8 sm:p-12">
        <div
          className="absolute inset-0 opacity-30 mix-blend-screen pointer-events-none"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1483401757487-2ced3fa77952?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxkYXJrJTIwZmFudGFzeSUyMHN0YXJyeSUyMG5pZ2h0JTIwc2t5JTIwZ2FsYXh5JTIwYmFja2dyb3VuZHxlbnwwfHx8fDE3ODMxNDE2NTZ8MA&ixlib=rb-4.1.0&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative">
          <p className="text-[11px] uppercase tracking-[0.32em] text-yellow-500/80">
            Genshin Impact Companion
          </p>
          <h1
            className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
          >
            Build the party.
            <br />
            <span className="italic text-yellow-300/90">Ignite the reaction.</span>
          </h1>
          <p className="mt-5 max-w-xl text-slate-300 leading-relaxed">
            Curated builds and three-tier team compositions for Genshin Impact&apos;s
            most powerful DPS. Whether you&apos;re free-to-play or spending, we&apos;ve
            got a team that actually clears content.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="mt-10 flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            data-testid="character-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a character..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#121A2F]/60 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-500/40 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 text-slate-500 text-xs uppercase tracking-widest pr-1">
            <Filter className="h-3.5 w-3.5" /> Element
          </div>
          {["All", ...ELEMENTS.filter((e) => CHARACTERS.some((c) => c.element === e))].map(
            (e) => (
              <button
                key={e}
                data-testid={`element-filter-${e.toLowerCase()}`}
                onClick={() => setElement(e)}
                className={`text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border transition-colors ${
                  element === e
                    ? "border-yellow-500/40 text-yellow-300 bg-yellow-500/5"
                    : "border-white/10 text-slate-400 hover:text-white"
                }`}
                style={
                  element === e && e !== "All"
                    ? { color: ELEMENT_COLORS[e], borderColor: `${ELEMENT_COLORS[e]}55` }
                    : undefined
                }
              >
                {e}
              </button>
            )
          )}
          <button
            data-testid="only-favorites-toggle"
            onClick={() => setOnlyFavs((v) => !v)}
            className={`text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border transition-colors inline-flex items-center gap-1 ${
              onlyFavs
                ? "border-yellow-500/40 text-yellow-300 bg-yellow-500/5"
                : "border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            <Star className="h-3 w-3" />
            Favorites
          </button>
        </div>
      </section>

      {/* Character grid */}
      <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.length === 0 ? (
          <p
            data-testid="no-results"
            className="col-span-full text-center text-slate-500 py-20"
          >
            No characters match your filters.
          </p>
        ) : null}
        {filtered.map((c, i) => {
          const fav = favs.includes(c.id);
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.4 }}
              data-testid={`character-card-${c.id}`}
              className="group relative rounded-2xl border border-white/10 bg-[#121A2F]/60 backdrop-blur-xl p-5 hover:-translate-y-1 hover:border-yellow-500/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  boxShadow: `0 0 40px ${c.accent}22 inset`,
                }}
              />
              <div className="flex items-start gap-4">
                <CharacterPortrait
                  name={c.name}
                  src={c.portrait}
                  element={c.element}
                  size="lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="min-w-0">
                      <p
                        className="text-white text-xl truncate"
                        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                      >
                        {c.name}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-yellow-500/70 mt-0.5">
                        {c.title}
                      </p>
                    </div>
                    <button
                      data-testid={`favorite-toggle-${c.id}`}
                      onClick={() => handleFav(c.id)}
                      aria-label="Toggle favorite"
                      className="text-slate-500 hover:text-yellow-300 transition-colors"
                    >
                      {fav ? (
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ) : (
                        <StarOff className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span
                      className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border"
                      style={{
                        color: ELEMENT_COLORS[c.element],
                        borderColor: `${ELEMENT_COLORS[c.element]}55`,
                        background: `${ELEMENT_COLORS[c.element]}12`,
                      }}
                    >
                      {c.element}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-white/10 text-slate-300">
                      {c.weapon_type}
                    </span>
                    <span
                      className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                        TIER_COLORS[c.availability_tier] ||
                        "border-white/10 text-slate-300"
                      }`}
                    >
                      {c.availability_tier}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm mt-3 leading-relaxed line-clamp-3">
                    {c.tagline}
                  </p>
                </div>
              </div>
              <Link
                to={`/character/${c.id}`}
                data-testid={`character-view-${c.id}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-yellow-300 hover:text-yellow-200 group/link"
              >
                View builds & parties
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
