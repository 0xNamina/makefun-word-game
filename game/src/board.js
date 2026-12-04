// WORD FORGE — the letter board: a 5x5 grid of tiles, each with a letter and
// a metal. The player picks adjacent tiles to spell a word; forging a valid
// word removes those tiles and new ones drop in from the top (gravity).

import { BOARD, LETTER_BAG, METAL } from './config.js';
import { pick } from './random.js';

/** The three metals, in the order their chances are rolled. */
const METALS = ['copper', 'silver', 'gold'];

/** Roll one metal from the configured chances. */
export function rollMetal(random) {
  const roll = random();
  let acc = 0;
  for (const name of METALS) {
    acc += METAL[name].chance;
    if (roll < acc) return name;
  }
  return 'copper';
}

/** Deal one fresh tile: a letter from the bag and a rolled metal. */
export function dealTile(random) {
  return { letter: pick(random, LETTER_BAG), metal: rollMetal(random), fresh: true };
}

/** Make a fresh board: every cell dealt from `random`. */
export function makeBoard(random) {
  const tiles = [];
  for (let row = 0; row < BOARD.rows; row += 1) {
    const line = [];
    for (let col = 0; col < BOARD.cols; col += 1) line.push(dealTile(random));
    tiles.push(line);
  }
  return tiles;
}

/** The tile at (col, row), or null outside the board. */
export function tileAt(tiles, col, row) {
  if (col < 0 || col >= BOARD.cols || row < 0 || row >= BOARD.rows) return null;
  return tiles[row][col];
}

/** True when two cells touch, including diagonally, and are not the same cell. */
export function isAdjacent(a, b) {
  if (a.col === b.col && a.row === b.row) return false;
  return Math.abs(a.col - b.col) <= 1 && Math.abs(a.row - b.row) <= 1;
}

/** The word spelled by `path` (a list of {col,row}) on `tiles`. */
export function wordOf(tiles, path) {
  return path.map((cell) => tiles[cell.row][cell.col].letter).join('').toLowerCase();
}

/** The metal value of the tiles on `path` (copper 1, silver 2, gold 3). */
export function metalValue(tiles, path) {
  return path.reduce((sum, cell) => sum + METAL[tiles[cell.row][cell.col].metal].value, 0);
}

/** True when any tile on `path` is gold. */
export function hasGold(tiles, path) {
  return path.some((cell) => tiles[cell.row][cell.col].metal === 'gold');
}

/**
 * Forge the tiles on `path`: remove them, let the tiles above fall down, and
 * deal fresh tiles into the empty cells at the top. Returns how many tiles
 * were removed (the word's length).
 */
export function forgeTiles(tiles, path, random) {
  const removed = new Set(path.map((cell) => `${cell.col},${cell.row}`));
  for (let col = 0; col < BOARD.cols; col += 1) {
    let write = BOARD.rows - 1;
    for (let row = BOARD.rows - 1; row >= 0; row -= 1) {
      if (!removed.has(`${col},${row}`)) {
        tiles[write][col] = tiles[row][col];
        write -= 1;
      }
    }
    for (let row = write; row >= 0; row -= 1) tiles[row][col] = dealTile(random);
  }
  return path.length;
}

/** Count how many tiles on the board are of each metal (for the HUD). */
export function metalCounts(tiles) {
  const counts = { copper: 0, silver: 0, gold: 0 };
  for (const line of tiles) {
    for (const tile of line) counts[tile.metal] += 1;
  }
  return counts;
}
