// WORD FORGE — input: mouse clicks on tiles and buttons, and the keyboard.
// The canvas is a fixed 1280x720 logical area scaled to the window, so every
// pointer position is mapped back into logical pixels before it is used.

import { FIELD } from './config.js';
import { cellAt, clearButtonRect, forgeButtonRect, insideRect, playButtonRect } from './render.js';

/** Map a pointer event on `canvas` to logical (x, y) in the 1280x720 field. */
export function toLogical(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = FIELD.width / rect.width;
  const scaleY = FIELD.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

/**
 * Wire up the canvas and the keyboard. `handlers` is:
 *   { onTile(cell), onForge(), onClear(), onPlay(), onKey(action) }
 * where action is one of 'forge', 'clear', 'play', 'backspace'.
 * Returns a function that removes the listeners.
 */
export function bindInput(canvas, screen, handlers) {
  const onPointer = (event) => {
    const { x, y } = toLogical(canvas, event);
    const current = screen();
    if (current === 'title' || current === 'over') {
      if (insideRect(x, y, playButtonRect())) handlers.onPlay();
      return;
    }
    const cell = cellAt(x, y);
    if (cell) {
      handlers.onTile(cell);
      return;
    }
    if (insideRect(x, y, forgeButtonRect())) handlers.onForge();
    else if (insideRect(x, y, clearButtonRect())) handlers.onClear();
  };
  const onKey = (event) => {
    const key = event.key;
    if (key === 'Enter') {
      const current = screen();
      if (current === 'title' || current === 'over') handlers.onPlay();
      else handlers.onForge();
      event.preventDefault();
    } else if (key === 'Escape' || key === 'Backspace') {
      if (screen() === 'play') handlers.onClear();
      event.preventDefault();
    } else if (key === ' ' && screen() === 'title') {
      handlers.onPlay();
      event.preventDefault();
    }
  };
  canvas.addEventListener('pointerdown', onPointer);
  window.addEventListener('keydown', onKey);
  return () => {
    canvas.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('keydown', onKey);
  };
}
