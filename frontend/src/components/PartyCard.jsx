import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, Zap } from "lucide-react";
import CharacterPortrait from "./CharacterPortrait";
import BuildPanel from "./BuildPanel";
import { TIER_META, synergyPercent, ELEMENT_COLORS } from "../lib/recommend";
import { TEAMMATES } from "../data/teammates";

export default function PartyCard({ main, party, index }) {
  const [openId, setOpenId] = useState(null);
  const meta = TIER_META[party.tier] || TIER_META.Premium;
  const teammates = party.teammates.map((id) => TEAMMATES[id]).filter(Boolean);
  const synergy = synergyPercent(main, party.teammates);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.5, ease: "easeOut" }}
      data-testid={`party-card-${party.tier.toLowerCase()}`}
      className={`relative rounded-2xl border border-white/10 bg-[#121A2F]/60 backdrop-blur-xl p-5 sm:p-6 ${meta.glow} transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500/40`}
    >
      {/* Tier + reaction badges */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`text-[11px] uppercase tracking-[0.24em] px-3 py-1 rounded-full ${meta.badgeClass}`}
            data-testid={`tier-badge-${party.tier.toLowerCase()}`}
          >
            <span className="mr-1">{meta.icon}</span>
            {party.tier}
          </span>
          <span
            className="text-[11px] px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-200 flex items-center gap-1.5"
            data-testid={`reaction-badge-${party.tier.toLowerCase()}`}
          >
            <span>{party.reaction_icon}</span>
            {party.reaction} Team
          </span>
        </div>
        <div
          className="text-[10px] uppercase tracking-widest text-slate-400 flex items-center gap-1"
          title="Compatibility score computed from synergy tags, elemental resonance and role diversity."
        >
          <Zap className="h-3 w-3 text-yellow-500/80" />
          Synergy&nbsp;<span className="text-yellow-400 font-semibold">{synergy}%</span>
        </div>
      </div>

      {/* Strategy */}
      <p className="mt-4 text-slate-300 text-sm leading-relaxed">
        {party.strategy}
      </p>

      {/* 4-character line */}
      <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
        {/* Main DPS */}
        <div className="flex flex-col items-center text-center">
          <CharacterPortrait
            name={main.name}
            src={main.portrait}
            element={main.element}
            size="md"
            testId={`party-main-${party.tier.toLowerCase()}`}
          />
          <p className="mt-2 text-[11px] text-yellow-400 tracking-widest uppercase">
            Main DPS
          </p>
          <p
            className="text-white text-xs sm:text-sm mt-0.5 leading-tight"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            {main.name}
          </p>
          <p
            className="text-[10px]"
            style={{ color: ELEMENT_COLORS[main.element] }}
          >
            {main.element}
          </p>
        </div>

        {teammates.map((t) => (
          <div key={t.id} className="flex flex-col items-center text-center">
            <CharacterPortrait
              name={t.name}
              src={t.portrait}
              element={t.element}
              size="md"
              testId={`party-teammate-${party.tier.toLowerCase()}-${t.id}`}
            />
            <p className="mt-2 text-[11px] text-slate-400 tracking-widest uppercase">
              {t.role.split("/")[0].trim()}
            </p>
            <p
              className="text-white/90 text-xs sm:text-sm mt-0.5 leading-tight"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              {t.name}
            </p>
            <p
              className="text-[10px]"
              style={{ color: ELEMENT_COLORS[t.element] }}
            >
              {t.element}
            </p>
          </div>
        ))}
      </div>

      {/* Teammate build accordion */}
      <div className="mt-5 space-y-2">
        <p className="text-[10px] uppercase tracking-[0.24em] text-yellow-500/80">
          Teammate Builds
        </p>
        {teammates.map((t) => {
          const isOpen = openId === t.id;
          return (
            <div
              key={t.id}
              className="rounded-xl border border-white/10 bg-[#0A0F1D]/50"
            >
              <button
                data-testid={`teammate-toggle-${party.tier.toLowerCase()}-${t.id}`}
                onClick={() => setOpenId(isOpen ? null : t.id)}
                className="w-full flex items-center justify-between px-3 py-2.5 text-left"
              >
                <div className="flex items-center gap-3">
                  <CharacterPortrait
                    name={t.name}
                    src={t.portrait}
                    element={t.element}
                    size="xs"
                  />
                  <div>
                    <p className="text-white/95 text-sm leading-tight">
                      {t.name}
                    </p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">
                      {t.role} · {t.availability_tier}
                    </p>
                  </div>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {isOpen ? (
                <div className="px-4 pb-4 pt-1 border-t border-white/5">
                  <BuildPanel build={t.build} weapons={false} compact />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
