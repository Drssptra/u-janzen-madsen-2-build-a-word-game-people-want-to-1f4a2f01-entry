// Boot: the one loop ticks the clock, the UI renders what is there, and the game moves
// between three screens: title, play and game over.
//
// ?seed=N fixes the random draws. ?shot=start|play|gold|end (with &seed=N) stages that
// scene instead of running the loop, paints it twice and sets window.__shotReady for
// a screenshot. Shot mode uses a seeded draw so the same seed gives the same frame.
import { createGame, endGame, startGame, tick } from './game.js';
import { createAudio } from './audio.js';
import { createUI } from './ui.js';
import { stageShot } from './shots.js';

const BEST_KEY = 'chainlink-best';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

/** Deterministic draw for screenshots: mulberry32. */
function seededPick(source) {
  let state = source >>> 0;
  return (n) => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * n);
  };
}

const pick = shot ? seededPick(seed) : (n) => Math.floor(Math.random() * n);
const game = createGame(pick);
const audio = createAudio();
const ui = createUI(game, audio);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  game.best = readBest();
  const scene = stageShot(name, game);
  game.best = scene.best;
  ui.render();
  ui.setInput(scene.inputValue);
  // Paint twice (the second pass settles the score popups), then signal readiness.
  let painted = 0;
  function paint() {
    ui.render();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  game.best = readBest();
  let last = performance.now();

  ui.onStart(() => {
    startGame(game);
    ui.announce(`Playing. Chain starts with ${game.startWord}.`);
    ui.render();
  });

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    if (game.screen === 'play' && tick(game, dt)) {
      audio.over();
      if (game.score > readBest()) saveBest(game.score);
      game.best = readBest();
      ui.announce(`Time. Game over. Score ${game.score}.`);
    }
    ui.render();
  }

  // Leaving the tab pauses a running game rather than letting the clock run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.screen === 'play') {
      endGame(game);
      ui.announce('Game over.');
    }
  });

  ui.announce('Chainlink. Press Start to play.');
  ui.render();
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
