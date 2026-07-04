import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, StarOff, Flame } from "lucide-react";
import { CHARACTERS, getCharacter } from "../data/characters";
import { ELEMENT_COLORS } from "../lib/recommend";
import CharacterPortrait from "../components/CharacterPortrait";
import BuildPanel from "../components/BuildPanel";
import PartyCard from "../components/PartyCard";
import {
  getFavorites,
  isFavorite,
  toggleFavorite as toggleFav,
} from "../lib/favorites";

export default function CharacterDetail() {
  const { id } = useParams();
  const character = getCharacter(id);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setFav(isFavorite(id));
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!character) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="text-slate-300">Character not found.</p>
        <Link
          to="/"
          data-testid="back-home-not-found"
          className="mt-6 inline-flex items-center gap-2 text-yellow-300"
        >
          <ArrowLeft className="h-4 w-4" /> Back to roster
        </Link>
      </div>
    );
  }

  const accent = character.accent || ELEMENT_COLORS[character.element];

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
      data-testid={`character-detail-${character.id}`}
    >
      <Link
        to="/"
        data-testid="back-to-roster"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400 hover:text-yellow-300 transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Roster
      </Link>

      {/* Bento hero */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 relative overflow-hidden rounded-3xl border border-white/10 bg-[#121A2F]/60 backdrop-blur-xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
          style={{ boxShadow: `0 8px 60px ${accent}18 inset` }}
        >
          <div
            className="absolute -right-20 -bottom-24 h-96 w-96 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: accent }}
          />
          <div className="relative flex items-start gap-6">
            <CharacterPortrait
              name={character.name}
              src={character.portrait}
              element={character.element}
              size="xl"
            />
            <div className="min-w-0 flex-1">
              <p
                className="text-[11px] uppercase tracking-[0.32em]"
                style={{ color: accent }}
              >
                {character.title}
              </p>
              <h1
                className="mt-1 text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
              >
                {character.name}
              </h1>
              <div className="mt-4 flex flex-wrap gap-2">
                <span
                  className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full border"
                  style={{
                    color: accent,
                    borderColor: `${accent}55`,
                    background: `${accent}12`,
                  }}
                >
                  {character.element}
                </span>
                <span className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 text-slate-300">
                  {character.role}
                </span>
                <span className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 text-slate-300">
                  {character.weapon_type}
                </span>
                <span className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full border border-yellow-500/40 text-yellow-300 bg-yellow-500/5">
                  {character.availability_tier}
                </span>
              </div>
              <p className="mt-5 text-slate-300 leading-relaxed max-w-2xl">
                {character.tagline}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  data-testid="detail-favorite-toggle"
                  onClick={() => setFav(toggleFav(character.id).includes(character.id))}
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] px-4 py-2 rounded-full border transition-all ${
                    fav
                      ? "border-yellow-500/40 text-yellow-300 bg-yellow-500/10"
                      : "border-white/10 text-slate-300 hover:text-yellow-200"
                  }`}
                >
                  {fav ? (
                    <>
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      Favorited
                    </>
                  ) : (
                    <>
                      <StarOff className="h-3.5 w-3.5" />
                      Add to favorites
                    </>
                  )}
                </button>
                <Link
                  to={`/compare?a=${character.id}`}
                  data-testid="detail-compare-link"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] px-4 py-2 rounded-full border border-white/10 text-slate-300 hover:text-yellow-300 hover:border-yellow-500/30 transition-colors"
                >
                  Compare with…
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Build panel */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          data-testid="character-build-panel"
          className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#121A2F]/60 backdrop-blur-xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
        >
          <div className="flex items-center justify-between">
            <h2
              className="text-white text-2xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Optimal Build
            </h2>
            <Flame className="h-4 w-4 text-yellow-500/70" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-yellow-500/70 mt-1">
            Artifacts · Stats · Weapons
          </p>
          <div className="mt-5">
            <BuildPanel build={character.build} weapons />
          </div>
        </motion.section>
      </div>

      {/* Parties */}
      <section className="mt-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-yellow-500/80">
              Recommended Teams
            </p>
            <h2
              className="text-white text-3xl sm:text-4xl mt-2"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
            >
              Three tiers, one victory.
            </h2>
          </div>
          <p className="text-slate-500 text-sm hidden sm:block max-w-xs text-right">
            Each party triggers a different reaction focus, gated by your account tier.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {character.parties.map((p, i) => (
            <PartyCard key={p.tier} main={character} party={p} index={i} />
          ))}
        </div>
      </section>

      {/* Related characters */}
      <section className="mt-14">
        <p className="text-[11px] uppercase tracking-[0.32em] text-yellow-500/80">
          Explore more DPS
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {CHARACTERS.filter((c) => c.id !== character.id).map((c) => (
            <Link
              key={c.id}
              to={`/character/${c.id}`}
              data-testid={`related-${c.id}`}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#121A2F]/50 px-3 py-2 hover:border-yellow-500/30 transition-colors"
            >
              <CharacterPortrait
                name={c.name}
                src={c.portrait}
                element={c.element}
                size="xs"
              />
              <div>
                <p
                  className="text-white text-sm leading-tight"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  {c.name}
                </p>
                <p
                  className="text-[10px]"
                  style={{ color: ELEMENT_COLORS[c.element] }}
                >
                  {c.element}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
