// Content-based filtering compatibility score.
// Score = tag complementarity + elemental resonance + role diversity.

import { TEAMMATES } from "../data/teammates";

/**
 * Compute a compatibility score between a main DPS and a candidate teammate.
 * - +3 per synergy tag the candidate provides that main DPS needs
 * - +2 for elemental resonance (same element)
 * - +1 for role diversity (candidate role differs from main DPS role)
 */
export function compatibilityScore(main, candidate, teamRolesSoFar = []) {
  let score = 0;

  // Tag complementarity
  const needs = main.needs || [];
  const provides = candidate.provides || [];
  for (const need of needs) {
    for (const p of provides) {
      if (
        need.toLowerCase().includes(p.toLowerCase()) ||
        p.toLowerCase().includes(need.toLowerCase())
      ) {
        score += 3;
        break;
      }
    }
  }

  // Elemental resonance
  if (candidate.element === main.element) score += 2;

  // Role diversity vs current team
  const distinctRole = ![main.role, ...teamRolesSoFar].some((r) =>
    (candidate.role || "").toLowerCase().includes(r.toLowerCase().split(" ")[0])
  );
  if (distinctRole) score += 1;

  return score;
}

/**
 * Given a main DPS and a party recipe (list of teammate IDs), compute an
 * aggregate compatibility score. Used for the "Synergy" meter shown on parties.
 */
export function partyScore(main, teammateIds) {
  const roles = [];
  let total = 0;
  for (const id of teammateIds) {
    const t = TEAMMATES[id];
    if (!t) continue;
    total += compatibilityScore(main, t, roles);
    roles.push(t.role);
  }
  return total;
}

/**
 * Normalized 0–100 synergy percentage for UI display.
 */
export function synergyPercent(main, teammateIds) {
  const raw = partyScore(main, teammateIds);
  const max = 3 * 4 + 2 + 1 * 3; // upper bound heuristic
  return Math.min(100, Math.round((raw / max) * 100));
}

export const ELEMENT_COLORS = {
  Pyro: "#FF5D5D",
  Hydro: "#33CCFF",
  Electro: "#C67DFF",
  Cryo: "#7FE7FF",
  Anemo: "#74C2A8",
  Geo: "#FBBF24",
  Dendro: "#95D42A",
};

export const TIER_META = {
  Premium: {
    icon: "👑",
    color: "text-yellow-400",
    ring: "border-yellow-500/40",
    glow: "shadow-[0_0_30px_rgba(212,175,55,0.15)]",
    badgeClass:
      "bg-gradient-to-r from-yellow-600/20 to-yellow-900/20 border border-yellow-500/40 text-yellow-300",
  },
  Budget: {
    icon: "⚔️",
    color: "text-sky-300",
    ring: "border-sky-500/30",
    glow: "shadow-[0_0_30px_rgba(51,204,255,0.12)]",
    badgeClass:
      "bg-gradient-to-r from-sky-600/20 to-blue-900/20 border border-sky-500/40 text-sky-300",
  },
  F2P: {
    icon: "🌿",
    color: "text-emerald-300",
    ring: "border-emerald-500/30",
    glow: "shadow-[0_0_30px_rgba(52,211,153,0.12)]",
    badgeClass:
      "bg-gradient-to-r from-emerald-600/20 to-emerald-900/20 border border-emerald-500/40 text-emerald-300",
  },
};
