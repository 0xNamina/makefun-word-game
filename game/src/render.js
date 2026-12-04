// WORD FORGE — everything the player sees, drawn on one canvas.
// Screens: title (how to play), play (the board), over (final score).
// The layout is a fixed 1280x720 logical area scaled to the window.

import { BOARD, FIELD, FONT, GAME_NAME, GAME_TAGLINE, HEAT, METAL, PALETTE, ROUND_SECONDS } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** Rounded-rectangle path on `ctx`. */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** The metal colour pair for a tile. */
function metalColors(metal) {
  if (metal === 'gold') return { fill: '#4a3405', edge: PALETTE.gold, text: PALETTE.gold, tag: PALETTE.goldDark };
  if (metal === 'silver') return { fill: '#2c3440', edge: PALETTE.silver, text: PALETTE.silver, tag: PALETTE.silverDark };
  return { fill: '#3a2413', edge: PALETTE.copper, text: PALETTE.copper, tag: PALETTE.copperDark };
}

/** Centre of the tile at (col, row), in logical pixels. */
export function tileCenter(col, row) {
  return {
    x: BOARD.x + col * (BOARD.tile + BOARD.gap) + BOARD.tile / 2,
    y: BOARD.y + row * (BOARD.tile + BOARD.gap) + BOARD.tile / 2,
  };
}

/** Top-left of the tile at (col, row). */
export function tileTopLeft(col, row) {
  return { x: BOARD.x + col * (BOARD.tile + BOARD.gap), y: BOARD.y + row * (BOARD.tile + BOARD.gap) };
}

/** The FORGE button's rectangle (logical pixels). */
export function forgeButtonRect() {
  return { x: 900, y: 300, w: 340, h: 76 };
}

/** The CLEAR button's rectangle (logical pixels). */
export function clearButtonRect() {
  return { x: 900, y: 388, w: 340, h: 52 };
}

/** The PLAY / PLAY AGAIN button's rectangle (title and game-over screens). */
export function playButtonRect() {
  return { x: 470, y: 560, w: 340, h: 76 };
}

/** True when point (x, y) is inside rect {x, y, w, h}. */
export function insideRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

/** Which board cell point (x, y) is over, or null. */
export function cellAt(x, y) {
  for (let row = 0; row < BOARD.rows; row += 1) {
    for (let col = 0; col < BOARD.cols; col += 1) {
      const top = tileTopLeft(col, row);
      if (x >= top.x && x <= top.x + BOARD.tile && y >= top.y && y <= top.y + BOARD.tile) {
        return { col, row };
      }
    }
  }
  return null;
}

/** Draw the backdrop and the side panels shared by every screen. */
function drawBackdrop(ctx) {
  ctx.fillStyle = PALETTE.backdrop;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  // A faint anvil glow behind the board.
  const glow = ctx.createRadialGradient(600, 400, 60, 600, 400, 520);
  glow.addColorStop(0, 'rgba(255, 183, 0, 0.07)');
  glow.addColorStop(1, 'rgba(255, 183, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
}

/** Draw the top bar: name, score, best, and the time bar. */
function drawTopBar(ctx, state) {
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `800 34px ${FONT}`;
  ctx.fillText(GAME_NAME, 28, 52);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 15px ${FONT}`;
  ctx.fillText(GAME_TAGLINE, 28, 76);

  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.text;
  ctx.font = `800 34px ${FONT}`;
  ctx.fillText(`SCORE  ${state.score}`, 1252, 52);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 15px ${FONT}`;
  ctx.fillText(`BEST  ${state.best}`, 1252, 76);

  // Time bar under the top bar.
  const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, 28, 92, 1224, 14, 7);
  ctx.fill();
  ctx.fillStyle = frac < 0.2 ? PALETTE.timerLow : PALETTE.timer;
  if (frac > 0) {
    roundRect(ctx, 28, 92, 1224 * frac, 14, 7);
    ctx.fill();
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = frac < 0.2 ? PALETTE.timerLow : PALETTE.text;
  ctx.font = `700 15px ${FONT}`;
  ctx.fillText(`TIME  ${Math.ceil(state.timeLeft)}s`, 28, 128);
}

/** Draw the heat meter: five flame steps, lit up to the current heat level. */
function drawHeat(ctx, state) {
  const x = 28;
  const y = 170;
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.text;
  ctx.font = `800 18px ${FONT}`;
  ctx.fillText('FORGE HEAT', x, y);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 14px ${FONT}`;
  ctx.fillText('Chain valid words — heat multiplies points', x, y + 22);
  const level = Math.min(state.streak, HEAT.maxStreak);
  for (let i = 0; i < HEAT.maxStreak; i += 1) {
    const lit = i < level;
    const fx = x + i * 52;
    const fy = y + 48;
    ctx.fillStyle = lit ? (i >= 3 ? PALETTE.heatHot : PALETTE.heat) : PALETTE.panel;
    roundRect(ctx, fx, fy, 44, 34, 8);
    ctx.fill();
    ctx.fillStyle = lit ? '#fff' : PALETTE.muted;
    ctx.font = `800 20px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(`x${HEAT.mult[i]}`, fx + 22, fy + 24);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = state.streak > 0 ? PALETTE.heat : PALETTE.muted;
  ctx.font = `700 15px ${FONT}`;
  ctx.fillText(state.streak > 0 ? `${state.streak} in a row — keep the chain!` : 'Forge a word to light the forge.', x, y + 108);
}

/** Draw the list of words already forged this round. */
function drawFound(ctx, state) {
  const x = 28;
  const y = 330;
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.text;
  ctx.font = `800 18px ${FONT}`;
  ctx.fillText(`WORDS FORGED  (${state.found.length})`, x, y);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 15px ${FONT}`;
  const shown = state.found.slice(-8);
  if (shown.length === 0) {
    ctx.fillText('No words yet — pick letters on the board.', x, y + 30);
  } else {
    shown.forEach((entry, i) => {
      ctx.fillStyle = PALETTE.text;
      ctx.font = `700 17px ${FONT}`;
      ctx.fillText(entry.word.toUpperCase(), x, y + 30 + i * 26);
      ctx.fillStyle = PALETTE.accent;
      ctx.textAlign = 'right';
      ctx.fillText(`+${entry.points}`, x + 250, y + 30 + i * 26);
      ctx.textAlign = 'left';
    });
  }
  if (state.bestWord) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `400 15px ${FONT}`;
    ctx.fillText(`Best word: ${state.bestWord.word.toUpperCase()}  (+${state.bestWord.points})`, x, y + 268);
  }
}

/** Draw one board tile. */
function drawTile(ctx, tile, col, row, selected, selectedIndex) {
  const top = tileTopLeft(col, row);
  const colors = metalColors(tile.metal);
  ctx.fillStyle = selected ? PALETTE.selected : colors.fill;
  roundRect(ctx, top.x, top.y, BOARD.tile, BOARD.tile, 12);
  ctx.fill();
  ctx.lineWidth = selected ? 5 : 2;
  ctx.strokeStyle = selected ? PALETTE.selectedEdge : colors.edge;
  ctx.stroke();
  ctx.fillStyle = selected ? '#1a1200' : colors.text;
  ctx.font = `800 46px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tile.letter, top.x + BOARD.tile / 2, top.y + BOARD.tile / 2 + 2);
  // Metal tag in the corner, and the pick order on selected tiles.
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillStyle = selected ? '#1a1200' : colors.tag;
  ctx.fillText(METAL[tile.metal].label, top.x + 8, top.y + 18);
  if (selected) {
    ctx.fillStyle = '#1a1200';
    ctx.textAlign = 'right';
    ctx.font = `800 15px ${FONT}`;
    ctx.fillText(String(selectedIndex + 1), top.x + BOARD.tile - 8, top.y + 18);
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

/** Draw the board, the selection path, and the tiles. */
function drawBoard(ctx, state) {
  // Board panel.
  ctx.fillStyle = PALETTE.board;
  roundRect(ctx, BOARD.x - 16, BOARD.y - 16, BOARD.cols * (BOARD.tile + BOARD.gap) - BOARD.gap + 32, BOARD.rows * (BOARD.tile + BOARD.gap) - BOARD.gap + 32, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();

  // The path through the selected tiles.
  if (state.path.length > 1) {
    ctx.strokeStyle = PALETTE.selected;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    state.path.forEach((cell, i) => {
      const c = tileCenter(cell.col, cell.row);
      if (i === 0) ctx.moveTo(c.x, c.y);
      else ctx.lineTo(c.x, c.y);
    });
    ctx.stroke();
  }

  for (let row = 0; row < BOARD.rows; row += 1) {
    for (let col = 0; col < BOARD.cols; col += 1) {
      const index = state.path.findIndex((cell) => cell.col === col && cell.row === row);
      drawTile(ctx, state.tiles[row][col], col, row, index >= 0, index);
    }
  }
}

/** Draw the current word, the FORGE and CLEAR buttons, and feedback. */
function drawWordPanel(ctx, state) {
  const x = 900;
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.text;
  ctx.font = `800 18px ${FONT}`;
  ctx.fillText('YOUR WORD', x, 170);
  const word = state.word;
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, x, 182, 340, 64, 10);
  ctx.fill();
  ctx.strokeStyle = word ? PALETTE.selected : PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = word ? PALETTE.text : PALETTE.muted;
  ctx.font = `800 34px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(word ? word.toUpperCase() : 'pick letters…', x + 170, 226);
  ctx.textAlign = 'left';

  // Feedback line under the word box.
  ctx.font = `700 16px ${FONT}`;
  ctx.fillStyle = state.feedbackKind === 'good' ? PALETTE.good : state.feedbackKind === 'bad' ? PALETTE.bad : PALETTE.muted;
  ctx.fillText(state.feedback, x, 272);

  // FORGE button.
  const forge = forgeButtonRect();
  const canForge = word.length >= 3;
  ctx.fillStyle = canForge ? PALETTE.accent : PALETTE.panel;
  roundRect(ctx, forge.x, forge.y, forge.w, forge.h, 12);
  ctx.fill();
  ctx.fillStyle = canForge ? '#1a1200' : PALETTE.muted;
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(canForge ? `FORGE  (+${state.previewPoints})` : 'FORGE', forge.x + forge.w / 2, forge.y + 48);
  ctx.textAlign = 'left';

  // CLEAR button.
  const clear = clearButtonRect();
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, clear.x, clear.y, clear.w, clear.h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.text;
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('CLEAR  (Esc)', clear.x + clear.w / 2, clear.y + 34);
  ctx.textAlign = 'left';

  // Metal legend.
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 15px ${FONT}`;
  ctx.fillText('Tile metals — score = tiles × length × heat:', x, 490);
  const legend = [
    ['Copper', '1 point', PALETTE.copper],
    ['Silver', '2 points', PALETTE.silver],
    ['Gold', '3 points + bonus', PALETTE.gold],
  ];
  legend.forEach((row, i) => {
    const y = 518 + i * 28;
    ctx.fillStyle = row[2];
    ctx.beginPath();
    ctx.arc(x + 8, y - 5, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.text;
    ctx.font = `700 16px ${FONT}`;
    ctx.fillText(row[0], x + 24, y);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `400 15px ${FONT}`;
    ctx.fillText(row[1], x + 110, y);
  });

  // How to play, short.
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 15px ${FONT}`;
  ctx.fillText('Click adjacent letters to spell a word.', x, 630);
  ctx.fillText('Enter forges it — a real word scores,', x, 652);
  ctx.fillText('a wrong one cools the forge back to x1.', x, 674);
}

/** Draw the title / how-to-play screen over the board. */
function drawTitle(ctx, state) {
  drawBackdrop(ctx);
  drawBoard(ctx, state);
  // Dim the board a little so the title panel reads.
  ctx.fillStyle = 'rgba(20, 16, 29, 0.72)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);

  const panel = { x: 240, y: 96, w: 800, h: 440 };
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, panel.x, panel.y, panel.w, panel.h, 18);
  ctx.fill();
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `800 64px ${FONT}`;
  ctx.fillText(GAME_NAME, 640, 190);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `400 22px ${FONT}`;
  ctx.fillText(GAME_TAGLINE, 640, 228);

  const lines = [
    ['1.  PICK LETTERS', 'Click tiles next to each other to spell a word (3+ letters).'],
    ['2.  FORGE IT', 'Press FORGE or Enter. A real word scores and its tiles melt away.'],
    ['3.  RAISE THE HEAT', 'Every word in a row raises the heat — up to x5 points. One miss cools it.'],
    ['4.  MIND THE METAL', 'Gold tiles are worth 3, silver 2, copper 1. Long words pay more.'],
    ['5.  BEAT THE CLOCK', 'You have 90 seconds. Forge as many words as you can.'],
  ];
  ctx.textAlign = 'left';
  lines.forEach((line, i) => {
    const y = 282 + i * 50;
    ctx.fillStyle = PALETTE.accent;
    ctx.font = `800 19px ${FONT}`;
    ctx.fillText(line[0], 300, y);
    ctx.fillStyle = PALETTE.text;
    ctx.font = `400 17px ${FONT}`;
    ctx.fillText(line[1], 300, y + 24);
  });

  const play = playButtonRect();
  ctx.fillStyle = PALETTE.accent;
  roundRect(ctx, play.x, play.y, play.w, play.h, 14);
  ctx.fill();
  ctx.fillStyle = '#1a1200';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('PLAY  ▶', play.x + play.w / 2, play.y + 48);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 15px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(state.best > 0 ? `Your best score: ${state.best} — can you beat it?` : 'A fresh board every game. No two games are alike.', 640, 668);
  ctx.textAlign = 'left';
}

/** Draw the game-over screen. */
function drawOver(ctx, state) {
  drawBackdrop(ctx);
  drawBoard(ctx, state);
  ctx.fillStyle = 'rgba(20, 16, 29, 0.78)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);

  const panel = { x: 290, y: 90, w: 700, h: 470 };
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, panel.x, panel.y, panel.w, panel.h, 18);
  ctx.fill();
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `800 44px ${FONT}`;
  ctx.fillText("TIME'S UP!", 640, 168);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `400 20px ${FONT}`;
  ctx.fillText('The forge cools. Here is what you made:', 640, 202);

  ctx.fillStyle = PALETTE.accent;
  ctx.font = `800 72px ${FONT}`;
  ctx.fillText(String(state.score), 640, 292);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 18px ${FONT}`;
  ctx.fillText(state.score >= state.best && state.score > 0 ? '★ New best score! ★' : `Best score: ${state.best}`, 640, 326);

  const rows = [
    ['Words forged', String(state.found.length)],
    ['Best word', state.bestWord ? `${state.bestWord.word.toUpperCase()}  (+${state.bestWord.points})` : '—'],
    ['Longest word', state.longestWord ? `${state.longestWord.toUpperCase()}  (${state.longestWord.length} letters)` : '—'],
    ['Best heat', `x${HEAT.mult[Math.min(state.bestStreak, HEAT.maxStreak - 1)]}`],
  ];
  ctx.textAlign = 'left';
  rows.forEach((row, i) => {
    const y = 372 + i * 36;
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `400 19px ${FONT}`;
    ctx.fillText(row[0], 380, y);
    ctx.fillStyle = PALETTE.text;
    ctx.font = `700 19px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(row[1], 900, y);
    ctx.textAlign = 'left';
  });

  const play = playButtonRect();
  ctx.fillStyle = PALETTE.accent;
  roundRect(ctx, play.x, play.y, play.w, play.h, 14);
  ctx.fill();
  ctx.fillStyle = '#1a1200';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('PLAY AGAIN  ▶', play.x + play.w / 2, play.y + 48);
  ctx.textAlign = 'left';
}

/** Draw the whole game for the current screen. */
export function render(ctx, state, screen) {
  ctx.clearRect(0, 0, FIELD.width, FIELD.height);
  if (screen === SCREEN_TITLE) {
    drawTitle(ctx, state);
    return;
  }
  if (screen === SCREEN_OVER) {
    drawOver(ctx, state);
    return;
  }
  drawBackdrop(ctx);
  drawTopBar(ctx, state);
  drawHeat(ctx, state);
  drawFound(ctx, state);
  drawBoard(ctx, state);
  drawWordPanel(ctx, state);
}
