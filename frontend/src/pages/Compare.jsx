import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GitCompareArrows, ArrowRight } from "lucide-react";
import { CHARACTERS } from "../data/characters";
import { ELEMENT_COLORS, synergyPercent } from "../lib/recommend";
import CharacterPortrait from "../components/CharacterPortrait";
import BuildPanel from "../components/BuildPanel";

const CharacterSelect = ({ value, onChange, label, testId, exclude }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] uppercase tracking-[0.24em] text-yellow-500/80">
      {label}
    </label>
    <select
      data-testid={testId}
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-xl bg-[#121A2F]/60 border border-white/10 text-white focus:outline-none focus:border-yellow-500/40"
    >
      <option value="">Select a character…</option>
      {CHARACTERS.filter((c) => c.id !== exclude).map((c) => (
        <option key={c.id} value={c.id}>
          {c.name} · {c.element}
        </option>
      ))}
    </select>
  </div>
);

const CharacterColumn = ({ character, testId }) => {
  if (!character) {
    return (
      <div
        data-testid={testId}
        className="rounded-3xl border border-dashed border-white/10 bg-[#121A2F]/30 p-10 text-center min-h-[420px] flex items-center justify-center"
      >
        <p className="text-slate-500 text-sm uppercase tracking-widest">
          Select a character to compare
        </p>
      </div>
    );
  }
  const accent = character.accent || ELEMENT_COLORS[character.element];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      data-testid={testId}
      className="rounded-3xl border border-white/10 bg-[#121A2F]/60 backdrop-blur-xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
      style={{ boxShadow: `0 8px 60px ${accent}18 inset` }}
    >
      <div className="flex items-start gap-4">
        <CharacterPortrait
          name={character.name}
          src={character.portrait}
          element={character.element}
          size="lg"
        />
        <div>
          <p
            className="text-[10px] uppercase tracking-[0.24em]"
            style={{ color: accent }}
          >
            {character.title}
          </p>
          <h3
            className="mt-1 text-white text-3xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
          >
            {character.name}
          </h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span
              className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border"
              style={{
                color: accent,
                borderColor: `${accent}55`,
                background: `${accent}12`,
              }}
            >
              {character.element}
            </span>
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-white/10 text-slate-300">
              {character.weapon_type}
            </span>
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-yellow-500/40 text-yellow-300 bg-yellow-500/5">
              {character.availability_tier}
            </span>
          </div>
        </div>
      </div>
      <p className="mt-4 text-slate-400 text-sm leading-relaxed">
        {character.tagline}
      </p>

      <div className="mt-6 border-t border-white/5 pt-5">
        <BuildPanel build={character.build} weapons />
      </div>

      <div className="mt-6 border-t border-white/5 pt-5">
        <p className="text-[10px] uppercase tracking-[0.24em] text-yellow-500/80">
          Best Party Synergy
        </p>
        <div className="mt-3 space-y-2">
          {character.parties.map((p) => (
            <div
              key={p.tier}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0A0F1D]/50 px-3 py-2"
            >
              <div>
                <p className="text-white/95 text-sm">
                  {p.tier} · {p.reaction}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-slate-500">
                  {p.reaction_icon} {p.teammates.length + 1} chars
                </p>
              </div>
              <span className="text-yellow-300 text-sm font-semibold">
                {synergyPercent(character, p.teammates)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <Link
        to={`/character/${character.id}`}
        data-testid={`compare-view-${character.id}`}
        className="mt-6 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-yellow-300 hover:text-yellow-200"
      >
        Full build page
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </motion.div>
  );
};

export default function Compare() {
  const [params, setParams] = useSearchParams();
  const [a, setA] = useState(params.get("a") || "");
  const [b, setB] = useState(params.get("b") || "");

  useEffect(() => {
    const p = new URLSearchParams();
    if (a) p.set("a", a);
    if (b) p.set("b", b);
    setParams(p, { replace: true });
  }, [a, b, setParams]);

  const charA = useMemo(() => CHARACTERS.find((c) => c.id === a), [a]);
  const charB = useMemo(() => CHARACTERS.find((c) => c.id === b), [b]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3">
        <GitCompareArrows className="h-5 w-5 text-yellow-400" />
        <p className="text-[11px] uppercase tracking-[0.32em] text-yellow-500/80">
          Character Comparison
        </p>
      </div>
      <h1
        className="mt-3 text-4xl sm:text-5xl text-white"
        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
      >
        Side by side.
      </h1>
      <p className="mt-2 text-slate-400 max-w-2xl">
        Pick any two DPS and see their builds, party synergies and weapons on one screen.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <CharacterSelect
          label="Character A"
          testId="compare-select-a"
          value={a}
          onChange={setA}
          exclude={b}
        />
        <CharacterSelect
          label="Character B"
          testId="compare-select-b"
          value={b}
          onChange={setB}
          exclude={a}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CharacterColumn character={charA} testId="compare-column-a" />
        <CharacterColumn character={charB} testId="compare-column-b" />
      </div>
    </div>
  );
}
