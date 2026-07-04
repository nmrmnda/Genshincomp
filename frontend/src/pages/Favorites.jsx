import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { CHARACTERS } from "../data/characters";
import { ELEMENT_COLORS } from "../lib/recommend";
import CharacterPortrait from "../components/CharacterPortrait";
import { getFavorites, toggleFavorite } from "../lib/favorites";

export default function Favorites() {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    setFavs(getFavorites());
  }, []);

  const favChars = CHARACTERS.filter((c) => favs.includes(c.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <p className="text-[11px] uppercase tracking-[0.32em] text-yellow-500/80">
        Personal Vault
      </p>
      <h1
        className="mt-3 text-4xl sm:text-5xl text-white"
        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
      >
        Your favorites.
      </h1>
      <p className="mt-2 text-slate-400 max-w-xl">
        Everything you starred lives here, saved on this device.
      </p>

      {favChars.length === 0 ? (
        <div
          data-testid="favorites-empty"
          className="mt-10 rounded-2xl border border-dashed border-white/10 bg-[#121A2F]/30 p-12 text-center"
        >
          <Star className="h-6 w-6 mx-auto text-yellow-500/60" />
          <p className="mt-3 text-slate-400">
            You haven&apos;t favorited any characters yet.
          </p>
          <Link
            to="/"
            data-testid="favorites-browse-roster"
            className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-yellow-300"
          >
            Browse the roster
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favChars.map((c) => (
            <div
              key={c.id}
              data-testid={`favorite-card-${c.id}`}
              className="rounded-2xl border border-white/10 bg-[#121A2F]/60 p-5"
            >
              <div className="flex items-start gap-4">
                <CharacterPortrait
                  name={c.name}
                  src={c.portrait}
                  element={c.element}
                  size="lg"
                />
                <div className="flex-1">
                  <p
                    className="text-white text-xl"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                  >
                    {c.name}
                  </p>
                  <p
                    className="text-[10px] uppercase tracking-widest mt-0.5"
                    style={{ color: ELEMENT_COLORS[c.element] }}
                  >
                    {c.element} · {c.role}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <Link
                      to={`/character/${c.id}`}
                      data-testid={`favorite-view-${c.id}`}
                      className="text-xs uppercase tracking-[0.24em] text-yellow-300"
                    >
                      Open
                    </Link>
                    <span className="text-slate-600">·</span>
                    <button
                      data-testid={`favorite-remove-${c.id}`}
                      className="text-xs uppercase tracking-[0.24em] text-slate-400 hover:text-red-300"
                      onClick={() => setFavs(toggleFavorite(c.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
