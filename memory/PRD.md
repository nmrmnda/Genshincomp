# GenshinComp — Product Requirements

## Original Problem Statement
Build a web application called "GenshinComp" — a team composition and character build recommendation system for Genshin Impact targeted at new players, both F2P and premium.

## Architecture
- **Stack**: React 19 + Tailwind + shadcn/ui + framer-motion + lucide-react. No backend, no MongoDB. Character data lives in `/app/frontend/src/data/*.js`.
- **Routes**: `/` (roster), `/character/:id` (build + parties), `/compare` (side-by-side), `/favorites` (starred list).
- **Persistence**: `localStorage` key `genshincomp:favorites:v1`.
- **Portraits**: `https://enka.network/ui/UI_AvatarIcon_<internal>.png` with initial-based crest fallback.

## User Personas
1. **F2P beginner** — needs teams that clear content without pulling limited banners.
2. **Mid-spender** — has a few 5-star standard/limited chars, wants Budget-tier setups.
3. **Whale / returning veteran** — wants the theoretical BiS Premium team for a chosen DPS.

## Core Requirements (Static)
- 5 main DPS: Mavuika, Arlecchino, Navia, Clorinde, Neuvillette.
- Each DPS displays: full build (artifact set + Sands/Goblet/Circlet + substats + 3 weapon tiers), and THREE tiered parties (Premium / Budget / F2P) with different elemental reactions.
- Each teammate in every party has its own artifact set, main stats and substat priority.
- Content-based filtering algorithm producing a synergy % based on tag complementarity, elemental resonance and role diversity.

## Implemented (Feb 2026)
- Character roster grid with search + element filter + only-favorites filter.
- Character detail bento layout (splash + build panel + 3 party cards + related DPS strip).
- Party cards with tier badge (👑/⚔️/🌿), reaction badge, strategy blurb, 4-portrait line, synergy % and single-open teammate build accordion.
- Compare page with two dropdowns, deep-linkable via `?a=<id>&b=<id>`.
- Favorites page with empty-state and remove action.
- Design system: deep navy + gold palette, Playfair Display + Outfit + Cinzel fonts, starry background overlay, glassmorphism cards.
- Full data-testid coverage; testing agent reports 100% pass on 21 scenarios.

## Prioritized Backlog
### P0 — Deferred / Not Yet Built
- (none — MVP scope complete)

### P1 — Nice to have
- Constellation and talent priority notes per DPS.
- Ability descriptions with rotation guide.
- Localization (JP / KR / ZH).

### P2 — Growth
- "Share this party" URL with copy-to-clipboard.
- Export team image PNG for social sharing.
- Add more DPS (Hu Tao, Raiden, Ayaka, Kinich, etc.).
- Boss-specific team recommendations (Abyss floor 12, Theater).
