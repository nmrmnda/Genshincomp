// Main DPS roster and their builds + 3 party recommendations (Premium, Budget, F2P).
// Portraits pulled from Genshin Impact Fandom Wiki via Special:FilePath (redirects to CDN).
// If a portrait fails to load, the CharacterPortrait component renders a stylized
// initial-based fallback so the UI never breaks.

// Enka.network hosts avatar icons from the game data. Internal names differ
// from display names for some characters (see mapping below).
const icon = (internal) => `https://enka.network/ui/UI_AvatarIcon_${internal}.png`;

const wiki = icon; // main-DPS portraits
const wikiPortrait = (name) =>
  `https://genshin-impact.fandom.com/wiki/Special:FilePath/Character_${name}_Full_Wish.png`;

export const CHARACTERS = [
  {
    id: "mavuika",
    name: "Mavuika",
    title: "The Iron Sun of Natlan",
    element: "Pyro",
    role: "Main DPS",
    availability_tier: "5-star limited",
    weapon_type: "Claymore",
    region: "Natlan",
    portrait: wiki("Mavuika"),
    splash: wikiPortrait("Mavuika"),
    accent: "#FF5D5D",
    tagline:
      "The Pyro Archon whose flames rally Natlan's tribes. Explosive burst DPS with unmatched Nightsoul mobility.",
    needs: ["Pyro Resonance", "ATK Buff", "Shielding", "Off-field DPS"],
    provides: ["Pyro Application", "Burst DMG"],
    build: {
      artifact_set: "Obsidian Codex (4pc)",
      artifact_note:
        "Best-in-slot in Nightsoul comps. Alternative: Crimson Witch of Flames (4pc) for general Pyro.",
      main_stats: {
        Sands: "ATK% / ER",
        Goblet: "Pyro DMG Bonus",
        Circlet: "CRIT Rate / CRIT DMG",
      },
      substats: ["CRIT Rate", "CRIT DMG", "ATK%", "Energy Recharge"],
      weapons: {
        premium: {
          name: "A Thousand Blazing Suns",
          type: "5★ Signature",
          note: "Signature claymore — massive CRIT DMG + Nightsoul scaling.",
        },
        gacha: {
          name: "Serpent Spine",
          type: "4★ Battle Pass",
          note: "Great CRIT Rate + stacking DMG% — reliable substitute.",
        },
        f2p: {
          name: "Prototype Archaic",
          type: "4★ Craftable (F2P)",
          note: "Craftable with ATK% substat and AoE splash on hits.",
        },
      },
    },
    parties: [
      {
        tier: "Premium",
        reaction: "Vaporize",
        reaction_icon: "💧",
        strategy:
          "Reverse Vaporize with Furina buffs. Kazuha groups + shreds Pyro RES for maximum multiplier.",
        teammates: ["furina", "kazuha", "bennett"],
      },
      {
        tier: "Budget",
        reaction: "Overload",
        reaction_icon: "⚡",
        strategy:
          "Chevreuse enables Pyro+Electro core with a massive Pyro DMG buff. Fischl provides consistent Electro.",
        teammates: ["chevreuse", "fischl", "bennett"],
      },
      {
        tier: "F2P",
        reaction: "Pyro Resonance",
        reaction_icon: "🔥",
        strategy:
          "Free-to-play mono Pyro. Amber batteries, Traveler Anemo groups, Barbara for emergency healing.",
        teammates: ["amber", "traveler_anemo", "barbara"],
      },
    ],
  },
  {
    id: "arlecchino",
    name: "Arlecchino",
    title: "Knave of the Hearth",
    element: "Pyro",
    role: "Main DPS",
    availability_tier: "5-star limited",
    weapon_type: "Polearm",
    region: "Snezhnaya",
    portrait: wiki("Arlecchino"),
    splash: wikiPortrait("Arlecchino"),
    accent: "#FF5D5D",
    tagline:
      "Fatui Harbinger and Director of the House of the Hearth. Self-sufficient Pyro DPS who thrives on Bond of Life.",
    needs: ["Pyro Resonance", "ATK Buff", "Cleanse", "Off-field DPS"],
    provides: ["Pyro Application", "Consistent DPS"],
    build: {
      artifact_set: "Fragment of Harmonic Whimsy (4pc)",
      artifact_note:
        "Signature set — huge DMG% when Bond of Life changes. Alt: Crimson Witch of Flames (4pc).",
      main_stats: {
        Sands: "ATK%",
        Goblet: "Pyro DMG Bonus",
        Circlet: "CRIT Rate / CRIT DMG",
      },
      substats: ["CRIT Rate", "CRIT DMG", "ATK%", "Energy Recharge"],
      weapons: {
        premium: {
          name: "Crimson Moon's Semblance",
          type: "5★ Signature",
          note: "Signature polearm — Bond of Life scaling and CRIT DMG.",
        },
        gacha: {
          name: "Deathmatch",
          type: "4★ Battle Pass",
          note: "Comfortable CRIT Rate substat, ATK% buff — solid alt.",
        },
        f2p: {
          name: "Blackcliff Pole / Prototype Starglitter",
          type: "4★ Starglitter shop (F2P)",
          note: "Blackcliff for CRIT DMG or Prototype Starglitter for ER + Normal ATK DMG.",
        },
      },
    },
    parties: [
      {
        tier: "Premium",
        reaction: "Vaporize",
        reaction_icon: "💧",
        strategy:
          "Reverse Vape with Yelan hydro application. Kazuha's Viridescent shreds Pyro RES. Furina amplifies all DMG.",
        teammates: ["yelan", "kazuha", "furina"],
      },
      {
        tier: "Budget",
        reaction: "Vaporize",
        reaction_icon: "💧",
        strategy:
          "Xingqiu supplies consistent Hydro for reverse Vape. Bennett buffs ATK. Sucrose groups and shreds RES.",
        teammates: ["xingqiu", "bennett", "sucrose"],
      },
      {
        tier: "F2P",
        reaction: "Pyro Resonance",
        reaction_icon: "🔥",
        strategy:
          "F2P mono Pyro rotation — Amber batteries, Barbara for cleanse & heal, Traveler Anemo shreds RES.",
        teammates: ["amber", "barbara", "traveler_anemo"],
      },
    ],
  },
  {
    id: "navia",
    name: "Navia",
    title: "President of Spina di Rosula",
    element: "Geo",
    role: "Main DPS",
    availability_tier: "5-star limited",
    weapon_type: "Claymore",
    region: "Fontaine",
    portrait: wiki("Navia"),
    splash: wikiPortrait("Navia"),
    accent: "#FBBF24",
    tagline:
      "Charge shells fueled by crystallize shards. Burst-window nuker with satisfying rose-storm combos.",
    needs: ["Elemental Application (Hydro/Pyro/Electro/Cryo)", "ATK Buff", "Off-field DPS"],
    provides: ["Geo Application", "Burst DMG"],
    build: {
      artifact_set: "Nighttime Whispers in the Echoing Woods (4pc)",
      artifact_note:
        "Signature set: massive Geo DMG when shielded. Alt: Golden Troupe (4pc) for pure DMG.",
      main_stats: {
        Sands: "ATK%",
        Goblet: "Geo DMG Bonus",
        Circlet: "CRIT Rate / CRIT DMG",
      },
      substats: ["CRIT Rate", "CRIT DMG", "ATK%", "Energy Recharge"],
      weapons: {
        premium: {
          name: "Verdict",
          type: "5★ Signature",
          note: "Signature claymore — CRIT Rate + ATK stacks on burst.",
        },
        gacha: {
          name: "Serpent Spine",
          type: "4★ Battle Pass",
          note: "CRIT Rate + stacking DMG% — perfect fit for burst nukes.",
        },
        f2p: {
          name: "Prototype Archaic",
          type: "4★ Craftable (F2P)",
          note: "Craftable ATK% claymore with AoE bonus damage.",
        },
      },
    },
    parties: [
      {
        tier: "Premium",
        reaction: "Crystallize (Pyro)",
        reaction_icon: "🔥",
        strategy:
          "Furina + Xilonen enable insane crystallize generation. Bennett buffs ATK and produces Pyro shards for Navia's shells.",
        teammates: ["furina", "xilonen", "bennett"],
      },
      {
        tier: "Budget",
        reaction: "Overload",
        reaction_icon: "⚡",
        strategy:
          "Chevreuse Pyro/Electro DMG buff powers Navia's shells. Fischl+Chevreuse trigger Overload; Bennett buffs.",
        teammates: ["chevreuse", "fischl", "bennett"],
      },
      {
        tier: "F2P",
        reaction: "Crystallize (Cryo)",
        reaction_icon: "❄️",
        strategy:
          "Free-team crystallize with Kaeya for Cryo shards + Barbara/Noelle for shielding & heals.",
        teammates: ["kaeya", "barbara", "noelle"],
      },
    ],
  },
  {
    id: "clorinde",
    name: "Clorinde",
    title: "Champion Duelist of the Court",
    element: "Electro",
    role: "Main DPS",
    availability_tier: "5-star limited",
    weapon_type: "Sword",
    region: "Fontaine",
    portrait: wiki("Clorinde"),
    splash: wikiPortrait("Clorinde"),
    accent: "#C67DFF",
    tagline:
      "Duelist of Fontaine who converts HP into Bond of Life via Hydro allies. Fast-paced hypercarry.",
    needs: ["Hydro Application", "Healing", "ATK Buff", "EM Support"],
    provides: ["Electro Application", "Consistent DPS"],
    build: {
      artifact_set: "Fragment of Harmonic Whimsy (4pc)",
      artifact_note:
        "Signature set — synergizes with Bond of Life. Alt: Thundering Fury (4pc) for reactions.",
      main_stats: {
        Sands: "ATK%",
        Goblet: "Electro DMG Bonus",
        Circlet: "CRIT Rate / CRIT DMG",
      },
      substats: ["CRIT Rate", "CRIT DMG", "ATK%", "Energy Recharge"],
      weapons: {
        premium: {
          name: "Absolution",
          type: "5★ Signature",
          note: "Signature sword — CRIT DMG main stat and Bond of Life buffs.",
        },
        gacha: {
          name: "The Black Sword",
          type: "4★ Battle Pass",
          note: "CRIT Rate + Normal/Charged buff + self-heal.",
        },
        f2p: {
          name: "Prototype Rancour",
          type: "4★ Craftable (F2P)",
          note: "Craftable ATK% sword with stacking Physical/Normal DMG.",
        },
      },
    },
    parties: [
      {
        tier: "Premium",
        reaction: "Aggravate",
        reaction_icon: "🌿",
        strategy:
          "Nahida spreads Dendro, Furina amplifies DMG, Kazuha shreds Electro RES. Massive Aggravate windows.",
        teammates: ["nahida", "furina", "kazuha"],
      },
      {
        tier: "Budget",
        reaction: "Hyperbloom",
        reaction_icon: "💚",
        strategy:
          "Xingqiu + Kuki Shinobu trigger Hyperbloom via Dendro Traveler. Consistent AoE + healing.",
        teammates: ["xingqiu", "kuki", "traveler_dendro"],
      },
      {
        tier: "F2P",
        reaction: "Electro-Charged",
        reaction_icon: "💧",
        strategy:
          "F2P Electro-Charged team — Barbara applies Hydro, Lisa boosts DEF shred, Noelle shields.",
        teammates: ["barbara", "lisa", "noelle"],
      },
    ],
  },
  {
    id: "neuvillette",
    name: "Neuvillette",
    title: "Iudex of Fontaine",
    element: "Hydro",
    role: "Main DPS",
    availability_tier: "5-star limited",
    weapon_type: "Catalyst",
    region: "Fontaine",
    portrait: wiki("Neuvillette"),
    splash: wikiPortrait("Neuvillette"),
    accent: "#33CCFF",
    tagline:
      "The Hydro Dragon Sovereign. Charged-attack juggernaut who scales with HP and shreds through raw Hydro DMG.",
    needs: ["HP Buff", "Off-field DMG", "Elemental RES Shred"],
    provides: ["Hydro Application", "Consistent DPS"],
    build: {
      artifact_set: "Marechaussee Hunter (4pc)",
      artifact_note:
        "Best-in-slot — massive CRIT Rate when HP changes. Alt: Golden Troupe (4pc) for skill-focus builds.",
      main_stats: {
        Sands: "HP%",
        Goblet: "Hydro DMG Bonus",
        Circlet: "CRIT Rate / CRIT DMG",
      },
      substats: ["CRIT Rate", "CRIT DMG", "HP%", "Energy Recharge"],
      weapons: {
        premium: {
          name: "Tome of the Eternal Flow",
          type: "5★ Signature",
          note: "Signature catalyst — HP% + Charged Attack DMG scaling.",
        },
        gacha: {
          name: "The Widsith",
          type: "4★ Standard",
          note: "Massive random buffs at burst — CRIT DMG substat.",
        },
        f2p: {
          name: "Prototype Amber",
          type: "4★ Craftable (F2P)",
          note: "Craftable HP% catalyst that also regenerates burst energy.",
        },
      },
    },
    parties: [
      {
        tier: "Premium",
        reaction: "Hydro Resonance",
        reaction_icon: "💧",
        strategy:
          "Double Hydro with Furina + Kazuha. Baizhu shields, Furina fanfare buffs — endgame ceiling.",
        teammates: ["furina", "kazuha", "baizhu"],
      },
      {
        tier: "Budget",
        reaction: "Freeze",
        reaction_icon: "❄️",
        strategy:
          "Xingqiu Hydro + Kaeya/Rosaria Cryo for Freeze lock. Sucrose groups & shreds RES.",
        teammates: ["xingqiu", "rosaria", "sucrose"],
      },
      {
        tier: "F2P",
        reaction: "Freeze",
        reaction_icon: "❄️",
        strategy:
          "Fully free-team Freeze — Barbara Hydro, Kaeya Cryo, Traveler Anemo for VV RES shred.",
        teammates: ["barbara", "kaeya", "traveler_anemo"],
      },
    ],
  },
];

export const ELEMENTS = [
  "Pyro",
  "Hydro",
  "Electro",
  "Cryo",
  "Anemo",
  "Geo",
  "Dendro",
];

export const getCharacter = (id) => CHARACTERS.find((c) => c.id === id);
