// WORD FORGE — the screenshot scenes behind ?shot=title|play|forge|end.
// Each one plays the real rules forward from a fresh board, steered by a
// simple autopilot that finds real words on the board and forges them, so the
// frame is what a short game really looks like and the same seed always gives
// the same frame.

import { BOARD, MIN_WORD } from './config.js';
import { isWord, DICTIONARY } from './words.js';
import { forgeTiles, hasGold, isAdjacent, metalValue, wordOf } from './board.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** All prefixes of dictionary words, for pruning the search. */
const PREFIXES = new Set();
for (const word of DICTIONARY) {
  for (let i = 1; i < word.length; i += 1) PREFIXES.add(word.slice(0, i));
}

/**
 * Find a good word on `state`'s board: a path of adjacent tiles spelling a
 * dictionary word. Prefers longer words, then higher metal value. Returns the
 * path (a list of {col,row}) or null when no word is on the board.
 */
function findWord(state) {
  const tiles = state.tiles;
  let best = null;
  let bestScore = -1;
  const dfs = (col, row, path, word) => {
    if (word.length >= MIN_WORD && isWord(word)) {
      const value = metalValue(tiles, path) * word.length;
      if (value > bestScore) {
        bestScore = value;
        best = path.slice();
      }
    }
    if (word.length >= 7) return;
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr === 0 && dc === 0) continue;
        const next = { col: col + dc, row: row + dr };
        if (next.col < 0 || next.col >= BOARD.cols || next.row < 0 || next.row >= BOARD.rows) continue;
        if (path.some((c) => c.col === next.col && c.row === next.row)) continue;
        const letter = tiles[next.row][next.col].letter.toLowerCase();
        const nextWord = word + letter;
        if (!PREFIXES.has(nextWord) && !isWord(nextWord)) continue;
        path.push(next);
        dfs(next.col, next.row, path, nextWord);
        path.pop();
      }
    }
  };
  for (let row = 0; row < BOARD.rows; row += 1) {
    for (let col = 0; col < BOARD.cols; col += 1) {
      const letter = tiles[row][col].letter.toLowerCase();
      dfs(col, row, [{ col, row }], letter);
    }
  }
  return best;
}

/** Forge one word the autopilot found (if any) and update the score. */
function autopilotForge(state) {
  const path = findWord(state);
  if (!path) return false;
  const word = wordOf(state.tiles, path);
  const points = metalValue(state.tiles, path) * word.length + (hasGold(state.tiles, path) ? 15 : 0) + (word.length >= 6 ? 10 : 0);
  forgeTiles(state.tiles, path, state.random);
  state.score += points;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.found.push({ word, points });
  if (!state.bestWord || points > state.bestWord.points) state.bestWord = { word, points };
  if (word.length > state.longestWord.length) state.longestWord = word;
  state.feedback = `"${word.toUpperCase()}" forged! +${points} points.`;
  state.feedbackKind = 'good';
  state.path = [];
  state.word = '';
  state.previewPoints = 0;
  return true;
}

/**
 * Set `state` to the named scene (title, play, forge or end) and return the
 * screen to draw over it.
 */
export function stageShot(name, state) {
  // A fresh board for every scene.
  const fresh = state;
  fresh.path = [];
  fresh.word = '';
  fresh.previewPoints = 0;
  fresh.score = 0;
  fresh.streak = 0;
  fresh.bestStreak = 0;
  fresh.found = [];
  fresh.bestWord = null;
  fresh.longestWord = '';
  fresh.feedback = '';
  fresh.feedbackKind = '';
  fresh.over = false;

  if (name === 'title' || name === 'start') {
    fresh.timeLeft = 90;
    fresh.feedback = 'Click tiles to spell your first word.';
    return { screen: SCREEN_TITLE };
  }

  if (name === 'end') {
    // Play a whole round: forge words while the clock runs down.
    fresh.timeLeft = 90;
    let guard = 0;
    while (fresh.timeLeft > 0 && guard < 60) {
      guard += 1;
      if (!autopilotForge(fresh)) break;
      fresh.timeLeft -= 6;
    }
    fresh.timeLeft = 0;
    fresh.over = true;
    if (fresh.score > fresh.best) fresh.best = fresh.score;
    return { screen: SCREEN_OVER };
  }

  // 'play' and 'forge': a round in progress, a few words already forged.
  fresh.timeLeft = 62;
  autopilotForge(fresh);
  autopilotForge(fresh);
  autopilotForge(fresh);
  if (name === 'forge') {
    // Right after a forge: the feedback line shows the points just earned.
    return { screen: SCREEN_PLAY };
  }
  // 'play': a word half-spelled, so the board shows the selection and the
  // word panel shows what the player is building.
  const path = findWord(fresh);
  if (path) {
    fresh.path = path;
    fresh.word = wordOf(fresh.tiles, path);
    const word = fresh.word;
    const points = metalValue(fresh.tiles, path) * word.length + (hasGold(fresh.tiles, path) ? 15 : 0) + (word.length >= 6 ? 10 : 0);
    fresh.previewPoints = points;
    fresh.feedback = '';
    fresh.feedbackKind = '';
  }
  return { screen: SCREEN_PLAY };
}
