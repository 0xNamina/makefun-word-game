// WORD FORGE — every tuning number and colour in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to the
// window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second. */
export const STEP = 1 / 60;

/** The letter board: 5 columns by 5 rows of tiles. */
export const BOARD = {
  cols: 5,
  rows: 5,
  /** Top-left corner of the board, in logical pixels. */
  x: 340,
  y: 150,
  /** Size of one tile and the gap between tiles. */
  tile: 96,
  gap: 10,
};

/** A word must be at least this many letters to forge. */
export const MIN_WORD = 3;

/** Seconds of play in one round. */
export const ROUND_SECONDS = 90;

/** Heat (combo) levels: each valid word in a row raises the heat one step. */
export const HEAT = {
  /** Multiplier at each heat level, index 0 is the cold forge. */
  mult: [1, 2, 3, 4, 5],
  /** How many valid words in a row it takes to reach the top level. */
  maxStreak: 5,
};

/** Metal values on a tile: copper is common, silver is rarer, gold is rare. */
export const METAL = {
  copper: { value: 1, chance: 0.68, label: 'Cu' },
  silver: { value: 2, chance: 0.24, label: 'Ag' },
  gold: { value: 3, chance: 0.08, label: 'Au' },
};

/** Score for a forged word: (sum of tile metal values) * word length * heat. */
export const SCORE = {
  /** Bonus points for a word that uses a gold tile. */
  goldBonus: 15,
  /** Bonus points for a word of 6 letters or more. */
  longBonus: 10,
  longAt: 6,
};

/** Letter frequencies for dealing new tiles (Scrabble-like, vowels boosted). */
export const LETTER_BAG =
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';

export const PALETTE = {
  backdrop: '#14101d',
  panel: '#221c33',
  panelEdge: '#3a2f56',
  board: '#1b1526',
  text: '#f5efe0',
  muted: '#a89ec2',
  accent: '#ffb700',
  accentDim: '#8a6d1f',
  copper: '#c98a4b',
  copperDark: '#7a4e24',
  silver: '#c9d2dc',
  silverDark: '#6e7d8c',
  gold: '#ffd34d',
  goldDark: '#a67c00',
  tile: '#2e2547',
  tileEdge: '#4a3a6e',
  selected: '#ffb700',
  selectedEdge: '#ffe08a',
  good: '#5fd68a',
  bad: '#ff5d6c',
  heat: '#ff7a2f',
  heatHot: '#ff3d5e',
  timer: '#4fc3f7',
  timerLow: '#ff5d6c',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'word-forge.best';

/** The game's own name, shown on the title screen and the cover. */
export const GAME_NAME = 'WORD FORGE';
export const GAME_TAGLINE = 'Forge words. Raise the heat. Beat the clock.';
