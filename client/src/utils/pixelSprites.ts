/**
 * @file pixelSprites.ts
 * @description Deterministic 8-bit sprite data for the DualAgent Nexus PixelAvatar engine.
 * Every agent resolves to one of seventeen 16x16 character sprites drawn from its quota pool and
 * model tier: Pool 3 Claude Direct (warm spectrum, including Claude Fable 5.2 and Claude
 * Mythos 5.2), Pool 1 AGY-Claude (hybrid spectrum with Antigravity orbital frame accents),
 * Pool 2 AGY-Gemini (cool spectrum with a dual-core chest, including flagship Gemini 4 Carbon),
 * and OpenAI Codex (GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna). Sprites are plain
 * character maps so they stay reviewable as text and render as run-length-merged SVG rects under
 * `shape-rendering="crispEdges"`. Also maps an agent's lifecycle and current tool to an avatar
 * state and a short geometric status badge.
 * @author Juan Manuel Arboleda Orozco (github.com/juanmarboledao2304)
 */

import type { ModelTier, ThermalProvider } from "./agentTheme";

/** Side length of every sprite grid, in pixels. */
export const SPRITE_GRID = 16;

/** The seventeen character sprites. */
export type SpriteVariant =
  | "claude-opus"
  | "claude-sonnet"
  | "claude-haiku"
  | "claude-fable"
  | "claude-mythos"
  | "agy-opus"
  | "agy-sonnet"
  | "gemini-carbon"
  | "gemini-argon"
  | "gemini-neon"
  | "gemini-pro"
  | "gemini-flash"
  | "gemini-helium"
  | "codex-astra"
  | "codex-sol"
  | "codex-terra"
  | "codex-luna";

/** Quota pool a sprite belongs to. */
export type SpritePool = "agy-claude" | "agy-gemini" | "claude-direct" | "codex";

/** Animation and badge state an avatar renders in. */
export type PixelAvatarState =
  | "idle"
  | "thinking"
  | "working"
  | "waiting_approval"
  | "completed"
  | "error";

/**
 * Pixel roles used in sprite maps:
 * `.` transparent, `B` body, `D` shade, `L` highlight, `E` eye, `A` accent,
 * `H` headset, `C` core, `R` orbital frame, `S` ground shadow.
 */
export type PixelRole = "B" | "D" | "L" | "E" | "A" | "H" | "C" | "R" | "S";

/** Palette for one sprite: a fill per pixel role it uses. */
export type SpritePalette = Partial<Record<PixelRole, string>>;

/** Static description of one sprite variant. */
export interface SpriteDefinition {
  variant: SpriteVariant;
  pool: SpritePool;
  tier: ModelTier;
  /** Human-readable character name, e.g. "Opus Conductor". */
  label: string;
  /** Pool pill text, e.g. "POOL 3 • CLAUDE DIRECT". */
  poolLabel: string;
  /** Primary chassis color; drives frames, glows, and legend swatches. */
  primaryHex: string;
  palette: SpritePalette;
  /** 16 rows of 16 pixel-role characters. */
  rows: readonly string[];
}

/** One horizontal run of same-colored pixels, ready to render as an SVG rect. */
export interface SpriteRect {
  x: number;
  y: number;
  width: number;
  role: PixelRole;
}

const EMPTY = "................";

// Shared lower body for the full-size Claude silhouette (rows 3-13).
const CLAUDE_BODY = [
  "...LLLLLLLLLL...",
  "...BBBBBBBBBB...",
  "...BBEBBBBEBB...",
  "...BBEBBBBEBB...",
  ".BBBBBBBBBBBBBB.",
  "...BBBBBBBBBB...",
  "...BBBBBBBBBB...",
  "...DDDDDDDDDD...",
  "...D.D....D.D...",
  "...D.D....D.D...",
  "....SSSSSSSS....",
] as const;

const SPRITE_ROWS: Record<SpriteVariant, readonly string[]> = {
  // Pool 3 heavy: crimson chassis, gold crest and command visor.
  "claude-opus": [
    EMPTY,
    ".......AA.......",
    "......AAAA......",
    "...LLLLLLLLLL...",
    "...BBBBBBBBBB...",
    "...AAAAAAAAAA...",
    ".BBAEEAAAAEEABB.",
    ".BBAAAAAAAAAABB.",
    "...BBBBBBBBBB...",
    "...BBBBBBBBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
    EMPTY,
  ],
  // Pool 3 standard: orange chassis with a technical headset and mic boom.
  "claude-sonnet": [
    EMPTY,
    EMPTY,
    "...HHHHHHHHHH...",
    "..HLLLLLLLLLLH..",
    "..HBBBBBBBBBBH..",
    ".HHBBEBBBBEBBHH.",
    ".HHBBEBBBBEBBHH.",
    "..AAABBBBBBBB...",
    ".BBBBBBBBBBBBBB.",
    "...BBBBBBBBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
    EMPTY,
  ],
  // Pool 3 light: compact amber scout with a single sensor antenna.
  "claude-haiku": [
    EMPTY,
    EMPTY,
    EMPTY,
    ".......A........",
    ".......D........",
    "....LLLLLLLL....",
    "....BBBBBBBB....",
    "....BEBBBBEB....",
    "..BBBBBBBBBBBB..",
    "....BBBBBBBB....",
    "....BBBBBBBB....",
    "....DDDDDDDD....",
    "....D.D..D.D....",
    ".....SSSSSS.....",
    EMPTY,
    EMPTY,
  ],
  // Pool 1 heavy: fuchsia Claude chassis inside an Antigravity orbital frame.
  "agy-opus": [
    "RR............RR",
    "R......AA......R",
    "......AAAA......",
    ...CLAUDE_BODY.slice(0, 6),
    "RR.BBBBBBBBBB.RR",
    ...CLAUDE_BODY.slice(7),
    "R..............R",
    "RR............RR",
  ],
  // Pool 1 standard: indigo Claude chassis, single antenna, orbital frame.
  "agy-sonnet": [
    "RR............RR",
    "R.......A......R",
    "........D.......",
    ...CLAUDE_BODY.slice(0, 6),
    "RR.BBBBBBBBBB.RR",
    ...CLAUDE_BODY.slice(7),
    "R..............R",
    "RR............RR",
  ],
  // Pool 2 flagship: Gemini 4 Carbon. Graphite chassis crowned by a cyan diamond crest, twin
  // antennas, and a bright dual-core chest. The most powerful Gemini (top-tier plans only).
  "gemini-carbon": [
    "....C..AA..C....",
    "...CCAAAAAACC...",
    "....C......C....",
    "....D......D....",
    "...LLLLLLLLLL...",
    "...BBBBBBBBBB...",
    "...BBEBBBBEBB...",
    "...BBBBBBBBBB...",
    ".BBBBBCCCCBBBBB.",
    "...BBBCAACBBB...",
    "...BBBBCCBBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
  ],
  // Pool 2 heavy: violet chassis, twin antennas, cyan diamond core.
  "gemini-argon": [
    EMPTY,
    "....C......C....",
    "....D......D....",
    "...LLLLLLLLLL...",
    "...BBBBBBBBBB...",
    "...BBEBBBBEBB...",
    "...BBEBBBBEBB...",
    ".BBBBBBCCBBBBBB.",
    "...BBBCCCCBBB...",
    "...BBBBCCBBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
    EMPTY,
  ],
  // Pool 2 upper-mid: Gemini 4 Neon. Electric fuchsia chassis under a glowing cyan neon tube
  // arc, with glowing arms and a lit diamond core. Opus-5.5-class: below Argon, above Hydrogen.
  "gemini-neon": [
    "...RRRRRRRRRR...",
    "..R..........R..",
    "...C........C...",
    "...LLLLLLLLLL...",
    "...BBBBBBBBBB...",
    "...BBEBBBBEBB...",
    "...BBEBBBBEBB...",
    ".RBBBBBCCBBBBBR.",
    "...BBBCAACBBB...",
    "...BBBBCCBBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
    EMPTY,
  ],
  // Pool 2 standard: sapphire chassis, twin antennas, square core.
  "gemini-pro": [
    EMPTY,
    "....C......C....",
    "....D......D....",
    "...LLLLLLLLLL...",
    "...BBBBBBBBBB...",
    "...BBEBBBBEBB...",
    "...BBEBBBBEBB...",
    ".BBBBBBBBBBBBBB.",
    "...BBBBCCBBBB...",
    "...BBBBCCBBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
    EMPTY,
  ],
  // Pool 2 light: compact emerald fan-out specialist with a diamond core.
  "gemini-flash": [
    EMPTY,
    EMPTY,
    EMPTY,
    ".....C....C.....",
    ".....D....D.....",
    "....LLLLLLLL....",
    "....BBBBBBBB....",
    "....BEBBBBEB....",
    "..BBBBBCCBBBBB..",
    "....BBCCCCBB....",
    "....BBBCCBBB....",
    "....DDDDDDDD....",
    "....D.D..D.D....",
    ".....SSSSSS.....",
    EMPTY,
    EMPTY,
  ],
  // Pool 2 light default: Gemini Helium (2026-12-18, Hydrogen's successor). A sky-blue helium
  // balloon with a glossy highlight, floating on a string above its shadow.
  "gemini-helium": [
    ".....LLLLLL.....",
    "...LLLLBBBBBB...",
    "..LLAABBBBBBBB..",
    "..LAABBBBBBBBB..",
    "..LABEBBBBEBBB..",
    "..BBBEBBBBEBBB..",
    "..BBBBBCCBBBBD..",
    "...BBBCCCCBBD...",
    "....BBBCCBBD....",
    ".....DBBBBD.....",
    ".......DD.......",
    "......DDDD......",
    ".......R........",
    "........R.......",
    ".......R........",
    "......SSSS......",
  ],
  // Codex heavy: GPT-6.3 Astra. Midnight-green chassis under a radiant four-point star, with
  // a star core and starlit shoulders. OpenAI's flagship.
  "codex-astra": [
    ".......AA.......",
    "..C....AA....C..",
    ".....AAAAAA.....",
    ".......AA.......",
    "...LLLLLLLLLL...",
    "...BBBBBBBBBB...",
    "...BEEBBBBEEB...",
    "...BCEBBBBCEB...",
    "ABBBBBBAABBBBBBA",
    "...BBBAAAABBB...",
    "...BBBBAABBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
  ],
  // Codex standard: GPT-6.2 Sol. Round solar face ringed by eight rays.
  "codex-sol": [
    ".......AA.......",
    "..A....AA....A..",
    "...A........A...",
    ".....LLLLLL.....",
    "....LBBBBBBL....",
    "...BBBBBBBBBB...",
    ".A.BBEBBBBEBB.A.",
    "AA.BBEBBBBEBB.AA",
    ".A.BBBBBBBBBB.A.",
    "...BBBCCCCBBB...",
    "....DBBBBBBD....",
    "..A..DDDDDD..A..",
    ".A...D....D...A.",
    ".....D....D.....",
    "....SSSSSSSS....",
    EMPTY,
  ],
  // Codex standard: GPT-6.1 Terra. Stocky earthen chassis with a sprouting leaf and
  // continent patches.
  "codex-terra": [
    EMPTY,
    "......AA..AA....",
    ".....AAAAAAA....",
    ".......CAA......",
    ".......C........",
    "..LLLLLLLLLLLL..",
    "..BAABBBBBBAAB..",
    "..BABEBBBBEBAB..",
    "..BBBEBBBBEBBB..",
    ".BBBBBBBBBBBBBB.",
    ".BBAAABBBBAABBB.",
    "..BBAABBBAAABB..",
    "..DDDDDDDDDDDD..",
    "..DDD......DDD..",
    "...SSSSSSSSSS...",
    EMPTY,
  ],
  // Codex light: GPT-6 Luna. Small silver scout carrying a crescent moon.
  "codex-luna": [
    EMPTY,
    "......AAA.......",
    ".....AAA........",
    ".....AA.........",
    ".....AAA..A.....",
    "......AAAAA.....",
    ".......AAA......",
    "....LLLLLLLL....",
    "....BBBBBBBB....",
    "....BEBBBBEB....",
    "..BBBBBBBBBBBB..",
    "....BBDBBBBB....",
    "....DDDDDDDD....",
    "....D.D..D.D....",
    ".....SSSSSS.....",
    EMPTY,
  ],
  // Claude Fable 5.2: Radiant amber chassis with tall, spiky, upswept golden hair and subtle glowing aura.
  "claude-fable": [
    "....R..AA..R....",
    ".RA...AAAA...AR.",
    "..AA..ALLA..AA..",
    "..AAA.ALLA.AAA..",
    "..AAAAAAAAAAAA..",
    "..ALAAAAAAAALA..",
    "..AABBABBABBAA..",
    "..ABBEBBBBEBBA..",
    "...BBEBBBBEBB...",
    ".BBBBBBBBBBBBBB.",
    "...BBBBBBBBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
    EMPTY,
  ],
  // Claude Mythos 5.2: Astral amethyst chassis with celestial floating corona halo.
  "claude-mythos": [
    EMPTY,
    ".....CCCCCC.....",
    "....C......C....",
    "...LLAAAAAALL...",
    "...BBBBBBBBBB...",
    "...AAAAAAAAAA...",
    ".BBAEEAAAAEEABB.",
    ".BBAAAAAAAAAABB.",
    "...BBBBBBBBBB...",
    "...BBBBCCBBBB...",
    "...DDDDDDDDDD...",
    "...D.D....D.D...",
    "...D.D....D.D...",
    "....SSSSSSSS....",
    EMPTY,
    EMPTY,
  ],
};

const SHADOW = "rgba(2,6,23,0.55)";

/** Every sprite variant with its palette, pool, and label. */
export const SPRITE_DEFINITIONS: Record<SpriteVariant, SpriteDefinition> = {
  "claude-opus": {
    variant: "claude-opus",
    pool: "claude-direct",
    tier: "heavy",
    label: "Claude Opus 5.6",
    poolLabel: "POOL 3 • CLAUDE DIRECT",
    primaryHex: "#ef4444",
    palette: { B: "#ef4444", D: "#991b1b", L: "#f87171", E: "#1c0a0a", A: "#fbbf24", S: SHADOW },
    rows: SPRITE_ROWS["claude-opus"],
  },
  "claude-sonnet": {
    variant: "claude-sonnet",
    pool: "claude-direct",
    tier: "standard",
    label: "Claude Sonnet 5.6",
    poolLabel: "POOL 3 • CLAUDE DIRECT",
    primaryHex: "#f97316",
    palette: {
      B: "#f97316",
      D: "#9a3412",
      L: "#fb923c",
      E: "#1c0a03",
      H: "#334155",
      A: "#e2e8f0",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["claude-sonnet"],
  },
  "claude-haiku": {
    variant: "claude-haiku",
    pool: "claude-direct",
    tier: "light",
    label: "Claude Haiku 5.5",
    poolLabel: "POOL 3 • CLAUDE DIRECT",
    primaryHex: "#eab308",
    palette: { B: "#eab308", D: "#854d0e", L: "#facc15", E: "#1a1405", A: "#fef08a", S: SHADOW },
    rows: SPRITE_ROWS["claude-haiku"],
  },
  "agy-opus": {
    variant: "agy-opus",
    pool: "agy-claude",
    tier: "heavy",
    label: "Opus 5.5 (Antigravity)",
    poolLabel: "POOL 1 • AGY-CLAUDE",
    primaryHex: "#d946ef",
    palette: {
      B: "#d946ef",
      D: "#86198f",
      L: "#e879f9",
      E: "#1a0520",
      A: "#f5d0fe",
      R: "#22d3ee",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["agy-opus"],
  },
  "agy-sonnet": {
    variant: "agy-sonnet",
    pool: "agy-claude",
    tier: "standard",
    label: "Sonnet 5.5 (Antigravity)",
    poolLabel: "POOL 1 • AGY-CLAUDE",
    primaryHex: "#6366f1",
    palette: {
      B: "#6366f1",
      D: "#3730a3",
      L: "#818cf8",
      E: "#0b0b2a",
      A: "#c7d2fe",
      R: "#22d3ee",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["agy-sonnet"],
  },
  "gemini-carbon": {
    variant: "gemini-carbon",
    pool: "agy-gemini",
    tier: "heavy",
    label: "Gemini 4 Carbon",
    poolLabel: "POOL 2 • AGY-GEMINI",
    primaryHex: "#334155",
    palette: {
      B: "#334155",
      D: "#0f172a",
      L: "#64748b",
      E: "#02040a",
      C: "#22d3ee",
      A: "#67e8f9",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["gemini-carbon"],
  },
  "gemini-argon": {
    variant: "gemini-argon",
    pool: "agy-gemini",
    tier: "heavy",
    label: "Gemini 4 Argon",
    poolLabel: "POOL 2 • AGY-GEMINI",
    primaryHex: "#a855f7",
    palette: { B: "#a855f7", D: "#6b21a8", L: "#c084fc", E: "#12052a", C: "#22d3ee", S: SHADOW },
    rows: SPRITE_ROWS["gemini-argon"],
  },
  "gemini-neon": {
    variant: "gemini-neon",
    pool: "agy-gemini",
    tier: "heavy",
    label: "Gemini 4 Neon",
    poolLabel: "POOL 2 • AGY-GEMINI",
    primaryHex: "#d946ef",
    palette: {
      B: "#d946ef",
      D: "#86198f",
      L: "#f0abfc",
      E: "#1a0420",
      C: "#22d3ee",
      A: "#ecfeff",
      R: "#67e8f9",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["gemini-neon"],
  },
  "gemini-pro": {
    variant: "gemini-pro",
    pool: "agy-gemini",
    tier: "standard",
    label: "Gemini Pro",
    poolLabel: "POOL 2 • AGY-GEMINI",
    primaryHex: "#3b82f6",
    palette: { B: "#3b82f6", D: "#1e40af", L: "#60a5fa", E: "#06122b", C: "#bae6fd", S: SHADOW },
    rows: SPRITE_ROWS["gemini-pro"],
  },
  "gemini-flash": {
    variant: "gemini-flash",
    pool: "agy-gemini",
    tier: "light",
    label: "Gemini 4 Hydrogen",
    poolLabel: "POOL 2 • AGY-GEMINI",
    primaryHex: "#10b981",
    palette: { B: "#10b981", D: "#065f46", L: "#34d399", E: "#03140e", C: "#a7f3d0", S: SHADOW },
    rows: SPRITE_ROWS["gemini-flash"],
  },
  "gemini-helium": {
    variant: "gemini-helium",
    pool: "agy-gemini",
    tier: "light",
    label: "Gemini Helium",
    poolLabel: "POOL 2 • AGY-GEMINI",
    primaryHex: "#38bdf8",
    palette: {
      B: "#38bdf8",
      D: "#0369a1",
      L: "#7dd3fc",
      E: "#04192b",
      C: "#e0f2fe",
      A: "#f0f9ff",
      R: "#94a3b8",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["gemini-helium"],
  },
  "codex-astra": {
    variant: "codex-astra",
    pool: "codex",
    tier: "heavy",
    label: "GPT-6.3 Astra",
    poolLabel: "CODEX • OPENAI",
    primaryHex: "#0f766e",
    palette: {
      B: "#0f766e",
      D: "#134e4a",
      L: "#2dd4bf",
      E: "#021514",
      A: "#fef9c3",
      C: "#99f6e4",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["codex-astra"],
  },
  "codex-sol": {
    variant: "codex-sol",
    pool: "codex",
    tier: "standard",
    label: "GPT-6.2 Sol",
    poolLabel: "CODEX • OPENAI",
    primaryHex: "#a3e635",
    palette: {
      B: "#a3e635",
      D: "#4d7c0f",
      L: "#d9f99d",
      E: "#1a2e05",
      A: "#fde047",
      C: "#3f6212",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["codex-sol"],
  },
  "codex-terra": {
    variant: "codex-terra",
    pool: "codex",
    tier: "standard",
    label: "GPT-6.1 Terra",
    poolLabel: "CODEX • OPENAI",
    primaryHex: "#a16207",
    palette: {
      B: "#a16207",
      D: "#713f12",
      L: "#ca8a04",
      E: "#1c1003",
      A: "#4ade80",
      C: "#15803d",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["codex-terra"],
  },
  "codex-luna": {
    variant: "codex-luna",
    pool: "codex",
    tier: "light",
    label: "GPT-6 Luna",
    poolLabel: "CODEX • OPENAI",
    primaryHex: "#cbd5e1",
    palette: {
      B: "#cbd5e1",
      D: "#64748b",
      L: "#f1f5f9",
      E: "#0f172a",
      A: "#bbf7d0",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["codex-luna"],
  },
  "claude-fable": {
    variant: "claude-fable",
    pool: "claude-direct",
    tier: "heavy",
    label: "Claude Fable 5.2",
    poolLabel: "POOL 3 • CLAUDE DIRECT",
    primaryHex: "#f59e0b",
    palette: {
      B: "#f59e0b",
      D: "#b45309",
      L: "#fef08a",
      E: "#1c0a03",
      A: "#fbbf24",
      R: "#fef9c3",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["claude-fable"],
  },
  "claude-mythos": {
    variant: "claude-mythos",
    pool: "claude-direct",
    tier: "heavy",
    label: "Claude Mythos 5.2",
    poolLabel: "POOL 3 • CLAUDE DIRECT",
    primaryHex: "#8b5cf6",
    palette: {
      B: "#8b5cf6",
      D: "#5b21b6",
      L: "#a78bfa",
      E: "#0f0728",
      A: "#c4b5fd",
      C: "#ede9fe",
      S: SHADOW,
    },
    rows: SPRITE_ROWS["claude-mythos"],
  },
};

/** Sprite variants in legend order: Flagship, Pool 1, Pool 2, Pool 3, Codex; heavy to light. */
export const SPRITE_VARIANT_ORDER: readonly SpriteVariant[] = [
  "claude-fable",
  "claude-mythos",
  "agy-opus",
  "agy-sonnet",
  "gemini-carbon",
  "gemini-argon",
  "gemini-neon",
  "gemini-pro",
  "gemini-helium",
  "gemini-flash",
  "claude-opus",
  "claude-sonnet",
  "claude-haiku",
  "codex-astra",
  "codex-sol",
  "codex-terra",
  "codex-luna",
];

const spriteRectCache = new Map<SpriteVariant, SpriteRect[]>();

/**
 * Merge each sprite row into horizontal runs of identical pixel roles, so a sprite renders as a
 * few dozen rects instead of up to 256. Results are cached per variant.
 *
 * @param variant - Sprite to rasterize.
 * @returns Runs in row-major order; transparent pixels are omitted.
 */
export function buildSpriteRects(variant: SpriteVariant): SpriteRect[] {
  const cached = spriteRectCache.get(variant);
  if (cached) return cached;
  const rects: SpriteRect[] = [];
  SPRITE_DEFINITIONS[variant].rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === ".") {
        x += 1;
        continue;
      }
      let end = x + 1;
      while (end < row.length && row[end] === ch) end += 1;
      rects.push({ x, y, width: end - x, role: ch as PixelRole });
      x = end;
    }
  });
  spriteRectCache.set(variant, rects);
  return rects;
}

/**
 * Pick the sprite for an agent from its resolved thermal provider, model tier, and optional model ID.
 * Flagship models Claude Fable 5.2, Claude Mythos 5.2, and Gemini 4 Carbon resolve to their
 * dedicated sprites.
 * Codex rows resolve by model name (Astra, Sol, Terra, Luna), then by tier. Cursor rows fall back to
 * the Claude Direct sprites.
 *
 * @param provider - Thermal provider from `getAgentThermalTheme`.
 * @param tier - Model tier from `getAgentThermalTheme`.
 * @param model - Optional model identifier (raw or normalized).
 * @returns The matching sprite variant.
 */
export function resolveSpriteVariant(
  provider: ThermalProvider | string,
  tier?: ModelTier,
  model?: string | null
): SpriteVariant {
  const m = String(model || "").toLowerCase();
  if (m.includes("fable")) return "claude-fable";
  if (m.includes("mythos")) return "claude-mythos";
  if (m.includes("carbon")) return "gemini-carbon";

  if (provider === "agy-claude") return tier === "heavy" ? "agy-opus" : "agy-sonnet";
  if (provider === "antigravity" || provider === "agy-gemini") {
    if (m.includes("argon")) return "gemini-argon";
    if (m.includes("neon")) return "gemini-neon";
    if (m.includes("hydrogen") || m.includes("flash")) return "gemini-flash";
    if (tier === "heavy") return "gemini-carbon";
    if (tier === "light") return "gemini-helium";
    return "gemini-pro";
  }
  if (provider === "codex") {
    if (m.includes("astra")) return "codex-astra";
    if (m.includes("terra")) return "codex-terra";
    if (m.includes("luna")) return "codex-luna";
    if (m.includes("sol")) return "codex-sol";
    if (tier === "heavy") return "codex-astra";
    if (tier === "light") return "codex-luna";
    return "codex-sol";
  }
  if (tier === "heavy") return "claude-opus";
  if (tier === "light") return "claude-haiku";
  return "claude-sonnet";
}

/** Minimal agent shape the state resolver reads. */
export interface AvatarStateInput {
  status?: string | null;
  telemetry_status?: string | null;
  current_tool?: string | null;
  awaiting_input_since?: string | null;
  awaiting_reason?: string | null;
}

/**
 * Whether an agent is blocked on an interactive confirmation (a permission prompt or other
 * blocking notification). Waits stamped by `stop` / `session_start` only mean the session is
 * idle between turns, so they do not count.
 *
 * @param agent - Agent row (or a partial with the fields above).
 * @returns True while the agent needs a y/n style approval.
 */
export function isAwaitingApproval(agent: AvatarStateInput | null | undefined): boolean {
  if (!agent) return false;
  const status = String(agent.status || "").toLowerCase();
  if (status === "completed" || status === "error") return false;
  if (String(agent.telemetry_status || "").toLowerCase() === "waiting_approval") return true;
  return Boolean(agent.awaiting_input_since) && agent.awaiting_reason === "notification";
}

/**
 * True when a background Claude Code job stopped to ask the human for a reply (its job state is
 * "blocked"; the server stamps awaiting_reason = "job_blocked"). Distinct from an approval prompt
 * and from an ordinary idle prompt, which needs nobody.
 *
 * @param agent - Agent row (or a partial with the fields above).
 * @returns Whether the agent is waiting on the human's reply.
 */
export function isAwaitingReply(agent: AvatarStateInput | null | undefined): boolean {
  if (!agent) return false;
  const status = String(agent.status || "").toLowerCase();
  if (status === "completed" || status === "error") return false;
  return Boolean(agent.awaiting_input_since) && agent.awaiting_reason === "job_blocked";
}

/**
 * Map an agent's lifecycle to an avatar state. Approval waits win over everything except a
 * finished lifecycle; a working agent with no active tool is thinking.
 *
 * @param agent - Agent row (or a partial with the fields above).
 * @returns The avatar state to render.
 */
export function resolveAvatarState(agent: AvatarStateInput | null | undefined): PixelAvatarState {
  if (!agent) return "idle";
  const status = String(agent.status || "").toLowerCase();
  const telemetry = String(agent.telemetry_status || "").toLowerCase();
  if (status === "error" || telemetry === "error") return "error";
  if (status === "completed") return "completed";
  if (isAwaitingApproval(agent)) return "waiting_approval";
  if (status === "working") {
    if (telemetry === "thinking" || telemetry === "spawning") return "thinking";
    return agent.current_tool || telemetry === "tool_use" ? "working" : "thinking";
  }
  return "idle";
}

const TOOL_BADGES: Array<[RegExp, string]> = [
  [/^(task|agent|invoke_subagent|define_subagent)$/i, "FAN-OUT"],
  [/^git( |$)/i, "GIT"],
  [/^(bash|run_command|powershell|shell|exec)$/i, "BASH"],
  [/^(read|view_file|view_file_outline|notebookread|read_file)$/i, "READ"],
  [/^(edit|write|multiedit|notebookedit|replace_file_content|write_to_file|apply_patch)$/i, "EDIT"],
  [/^(grep|glob|ls|grep_search|find_by_name|codebase_search|search)$/i, "GREP"],
  [/^(webfetch|websearch|read_url_content|search_web)$/i, "WEB"],
  [/^mcp__/i, "MCP"],
];

/**
 * Compress a tool name into a short uppercase status badge (`BASH`, `READ`, `EDIT`, `GREP`,
 * `FAN-OUT`, ...). Unknown tools keep their first eight alphanumeric characters.
 *
 * @param tool - Raw tool name from the agent row or a hook event.
 * @returns Badge text, or null when there is no tool.
 */
export function toolBadgeLabel(tool: string | null | undefined): string | null {
  const raw = String(tool || "").trim();
  if (!raw) return null;
  for (const [re, label] of TOOL_BADGES) {
    if (re.test(raw)) return label;
  }
  const compact = raw.replace(/[^a-z0-9]/gi, "").toUpperCase();
  return compact ? compact.slice(0, 8) : null;
}

/**
 * Badge text for an avatar state, or null when the state shows no badge.
 *
 * @param state - Avatar state.
 * @param tool - Current tool, used for the working badge.
 * @param hasDigest - Whether the agent returned a `===DIGEST===` block.
 * @returns Badge text or null.
 */
export function avatarBadgeLabel(
  state: PixelAvatarState,
  tool?: string | null,
  hasDigest = false
): string | null {
  switch (state) {
    case "working":
      return toolBadgeLabel(tool) ?? "WORKING";
    case "waiting_approval":
      return "APPROVAL REQUIRED";
    case "completed":
      return hasDigest ? "DIGEST" : "DONE";
    case "error":
      return "ERROR";
    default:
      return null;
  }
}
