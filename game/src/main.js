// WORD FORGE — the game itself: state, rules, scoring, the clock, and the
// loop. The board is a 5x5 grid of letter tiles; the player picks adjacent
// tiles to spell a word, then forges it. A real word scores, its tiles melt
// away, and new ones drop in. Words in a row raise the heat, which multiplies
// the points; one wrong word cools the forge back to x1. Ninety seconds a round.

import { BEST_KEY, BOARD, FIELD, HEAT, MIN_WORD, ROUND_SECONDS, SCORE, STEP } from './config.js';
import { forgeTiles, hasGold, isAdjacent, makeBoard, metalValue, wordOf } from './board.js';
import { isWord } from './words.js';
import { makeRandom } from './random.js';
import { bindInput } from './input.js';
import { render, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** Read the best score kept in this browser (0 when there is none). */
function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}

/** Keep the best score in this browser. */
function saveBest(score) {
  try {
    localStorage.setItem(BEST_KEY, String(score));
  } catch {
    // A browser that blocks storage still plays fine.
  }
}

/** The multiplier the next forged word earns at the current streak. */
function heatMult(streak) {
  return HEAT.mult[Math.min(streak, HEAT.maxStreak - 1)];
}

/** Points a word on `path` would earn right now (0 when it is not a word). */
function pointsFor(state, path) {
  const word = wordOf(state.tiles, path);
  if (word.length < MIN_WORD || !isWord(word)) return 0;
  if (state.found.some((entry) => entry.word === word)) return 0;
  let points = metalValue(state.tiles, path) * word.length * heatMult(state.streak);
  if (hasGold(state.tiles, path)) points += SCORE.goldBonus;
  if (word.length >= SCORE.longAt) points += SCORE.longBonus;
  return points;
}

/** A fresh game state for `seed`. */
export function makeState(seed) {
  const random = makeRandom(seed);
  return {
    seed,
    random,
    tiles: makeBoard(random),
    path: [],
    word: '',
    previewPoints: 0,
    score: 0,
    best: loadBest(),
    timeLeft: ROUND_SECONDS,
    streak: 0,
    bestStreak: 0,
    found: [],
    bestWord: null,
    longestWord: '',
    feedback: 'Click tiles to spell your first word.',
    feedbackKind: '',
    over: false,
  };
}

/** Recompute the current word and its preview points from the path. */
function refreshWord(state) {
  state.word = wordOf(state.tiles, state.path);
  state.previewPoints = pointsFor(state, state.path);
}

/** Clear the current selection. */
function clearPath(state) {
  state.path = [];
  refreshWord(state);
}

/** Start (or restart) a round on a fresh board. */
function startRound(state, seed) {
  const fresh = makeState(seed);
  fresh.best = state.best;
  Object.assign(state, fresh);
  state.feedback = 'Click tiles to spell your first word.';
  state.feedbackKind = '';
}

/** Handle a click on the tile at `cell`. */
function onTile(state, cell) {
  if (state.over) return;
  const path = state.path;
  const last = path[path.length - 1];
  // Clicking the last tile again takes it back off.
  if (last && last.col === cell.col && last.row === cell.row) {
    path.pop();
    refreshWord(state);
    return;
  }
  // Clicking a tile already in the path (but not last) does nothing.
  if (path.some((c) => c.col === cell.col && c.row === cell.row)) return;
  // A new tile must touch the last one picked.
  if (last && !isAdjacent(last, cell)) {
    state.feedback = 'Tiles must touch — pick one next to the last letter.';
    state.feedbackKind = 'bad';
    return;
  }
  path.push({ col: cell.col, row: cell.row });
  state.feedback = '';
  state.feedbackKind = '';
  refreshWord(state);
}

/** Forge the current word (Enter or the FORGE button). */
function onForge(state) {
  if (state.over) return;
  const word = state.word;
  if (word.length < MIN_WORD) {
    state.feedback = `A word needs at least ${MIN_WORD} letters.`;
    state.feedbackKind = 'bad';
    return;
  }
  if (state.found.some((entry) => entry.word === word)) {
    state.feedback = `"${word.toUpperCase()}" is already forged — find a new word.`;
    state.feedbackKind = 'bad';
    clearPath(state);
    return;
  }
  if (!isWord(word)) {
    state.feedback = `"${word.toUpperCase()}" is not a word — the forge cools to x1.`;
    state.feedbackKind = 'bad';
    state.streak = 0;
    clearPath(state);
    return;
  }
  const points = pointsFor(state, state.path);
  const path = state.path.slice();
  forgeTiles(state.tiles, path, state.random);
  state.score += points;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.found.push({ word, points });
  if (!state.bestWord || points > state.bestWord.points) state.bestWord = { word, points };
  if (word.length > state.longestWord.length) state.longestWord = word;
  const heat = heatMult(state.streak);
  state.feedback = `"${word.toUpperCase()}" forged! +${points} points. Heat is now x${heat}.`;
  state.feedbackKind = 'good';
  clearPath(state);
}

/** One fixed step of the clock (only while playing). */
function step(state, dt) {
  if (state.over) return;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.over = true;
    if (state.score > state.best) {
      state.best = state.score;
      saveBest(state.best);
    }
  }
}

/** Read a query parameter (?shot=, ?seed=) from the page's URL. */
function queryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/** Boot the game on `canvas`. */
export function boot(canvas) {
  const ctx = canvas.getContext('2d');
  const seedParam = Number(queryParam('seed') ?? 7);
  const seed = Number.isFinite(seedParam) ? seedParam : 7;
  const state = makeState(seed);
  let screen = SCREEN_TITLE;

  const resize = () => {
    const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
    canvas.width = FIELD.width;
    canvas.height = FIELD.height;
    canvas.style.width = `${Math.floor(FIELD.width * scale)}px`;
    canvas.style.height = `${Math.floor(FIELD.height * scale)}px`;
  };
  window.addEventListener('resize', resize);
  resize();

  const shot = queryParam('shot');
  if (shot) {
    // A staged screenshot: play the real rules forward, then draw one frame.
    const staged = stageShot(shot, state);
    screen = staged.screen;
    render(ctx, state, screen);
    return { state, screen };
  }

  // A tiny testing hook (?debug=1): expose the state so an automated
  // playtest can read the board and the score. Harmless in normal play.
  if (queryParam('debug')) {
    window.__wordForge = { state, screen: () => screen };
  }

  bindInput(canvas, () => screen, {
    onTile: (cell) => {
      if (screen === SCREEN_PLAY) onTile(state, cell);
    },
    onForge: () => {
      if (screen === SCREEN_PLAY) onForge(state);
    },
    onClear: () => {
      if (screen === SCREEN_PLAY) clearPath(state);
    },
    onPlay: () => {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
        startRound(state, (Math.random() * 1e9) | 0);
        screen = SCREEN_PLAY;
      }
    },
  });

  let last = performance.now();
  let acc = 0;
  const frame = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (screen === SCREEN_PLAY) {
      acc += dt;
      while (acc >= STEP) {
        step(state, STEP);
        acc -= STEP;
      }
      if (state.over) screen = SCREEN_OVER;
    }
    render(ctx, state, screen);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return { state, screen: () => screen };
}

// Start the game when this module loads.
const canvas = document.getElementById('game');
if (canvas) boot(canvas);
