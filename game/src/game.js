// The rules of Chainlink, with no DOM in it: a pure state machine the UI renders and
// the screenshot stager drives, so a staged scene is a real game, not a mock-up.
//
// The twist: every word must hook onto the LAST letter of the word before it, against a
// draining clock. A GOLD LETTER rotates in every 3 words: any word containing it scores
// double and buys extra seconds. One JOKER per game lets any starting letter through.
import { isWord, randomWordStartingWith, WORDS, wordsStartingWith } from './words.js';

export const START_SECONDS = 60;
export const TIME_PER_WORD = 3;
export const GOLD_BONUS_SECONDS = 2;
export const LEVEL_EVERY = 5;
export const LEVEL_BONUS_SECONDS = 5;
export const HINT_COST = 10;

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/** A fresh game state. `pick(n)` is the random source (Math.random-backed in play). */
export function createGame(pick) {
  return {
    screen: 'title', // title | play | over
    pick,
    score: 0,
    best: 0,
    streak: 0,
    bestStreak: 0,
    words: [], // accepted words, in chain order
    used: new Set(),
    startWord: '',
    requiredLetter: '',
    goldLetter: '',
    goldWords: 0, // accepted words since the gold letter last changed
    timeLeft: START_SECONDS,
    timeMax: START_SECONDS,
    level: 1,
    jokerUsed: false,
    jokerActive: false,
    hintsUsed: 0,
    longestWord: '',
    goldHits: 0,
    feedback: null, // { text, kind: 'good' | 'gold' | 'bad' | 'info' }
    popups: [], // floating score popups { id, text, kind }
    nextPopupId: 1,
  };
}

function randomLetter(game, except = '') {
  let letter = LETTERS[game.pick(LETTERS.length)];
  while (letter === except) letter = LETTERS[game.pick(LETTERS.length)];
  return letter;
}

function setFeedback(game, text, kind) {
  game.feedback = { text, kind };
}

function addPopup(game, text, kind) {
  game.popups.push({ id: game.nextPopupId, text, kind });
  game.nextPopupId += 1;
  if (game.popups.length > 4) game.popups.shift();
}

/** Start a game. `startWord` may be forced (screenshots); otherwise it is drawn. */
export function startGame(game, startWord) {
  game.screen = 'play';
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.words = [];
  game.used = new Set();
  game.startWord = startWord ?? WORDS[game.pick(WORDS.length)];
  game.requiredLetter = game.startWord[game.startWord.length - 1];
  game.goldLetter = randomLetter(game, game.requiredLetter);
  game.goldWords = 0;
  game.timeLeft = START_SECONDS;
  game.timeMax = START_SECONDS;
  game.level = 1;
  game.jokerUsed = false;
  game.jokerActive = false;
  game.hintsUsed = 0;
  game.longestWord = game.startWord;
  game.goldHits = 0;
  game.feedback = null;
  game.popups = [];
  game.nextPopupId = 1;
  setFeedback(game, `Chain starts with ${game.startWord.toUpperCase()} — your word must start with ${game.requiredLetter.toUpperCase()}.`, 'info');
  return game.startWord;
}

/** Score for a word: 10 per letter, streak multiplier, doubled when it holds the gold letter. */
export function scoreFor(game, word) {
  const base = word.length * 10;
  const streakMultiplier = game.streak >= 5 ? 2 : game.streak >= 3 ? 1.5 : 1;
  const gold = word.includes(game.goldLetter);
  return { points: Math.round(base * streakMultiplier * (gold ? 2 : 1)), gold };
}

/**
 * Submit a typed word. Returns { ok, reason?, points?, gold?, leveled? }.
 * Rejections never cost a life: they only break the streak and show why.
 */
export function submitWord(game, raw) {
  if (game.screen !== 'play') return { ok: false, reason: 'not-playing' };
  const word = raw.trim().toLowerCase();
  if (word.length < 3) {
    game.streak = 0;
    setFeedback(game, `"${raw.trim().toUpperCase() || '…'}" is too short — words need 3 letters or more.`, 'bad');
    return { ok: false, reason: 'too-short' };
  }
  if (!isWord(word)) {
    game.streak = 0;
    setFeedback(game, `"${word.toUpperCase()}" is not in the word list — try another word.`, 'bad');
    return { ok: false, reason: 'not-a-word' };
  }
  if (game.used.has(word) || word === game.startWord) {
    game.streak = 0;
    setFeedback(game, `"${word.toUpperCase()}" is already in the chain — find a fresh word.`, 'bad');
    return { ok: false, reason: 'already-used' };
  }
  if (!game.jokerActive && word[0] !== game.requiredLetter) {
    game.streak = 0;
    setFeedback(game, `"${word.toUpperCase()}" must start with ${game.requiredLetter.toUpperCase()} — it hooks onto the last letter.`, 'bad');
    return { ok: false, reason: 'wrong-letter' };
  }

  const jokerSpent = game.jokerActive;
  game.jokerActive = false;
  const heldGoldLetter = game.goldLetter;
  const { points, gold } = scoreFor(game, word);
  game.score += points;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.words.push(word);
  game.used.add(word);
  if (word.length > game.longestWord.length) game.longestWord = word;
  game.timeLeft = Math.min(game.timeMax, game.timeLeft + TIME_PER_WORD + (gold ? GOLD_BONUS_SECONDS : 0));
  if (gold) game.goldHits += 1;
  game.goldWords += 1;
  if (game.goldWords >= 3) {
    game.goldWords = 0;
    game.goldLetter = randomLetter(game, game.requiredLetter);
  }
  const leveled = game.words.length % LEVEL_EVERY === 0;
  if (leveled) {
    game.level += 1;
    game.timeLeft = Math.min(game.timeMax, game.timeLeft + LEVEL_BONUS_SECONDS);
  }
  game.requiredLetter = word[word.length - 1];
  // A dead end is no fun: if nothing in the list starts with the new letter, re-hook.
  if (wordsStartingWith(game.requiredLetter).length === 0) {
    game.requiredLetter = randomLetter(game);
  }
  addPopup(game, `+${points}`, gold ? 'gold' : 'good');
  if (gold) {
    setFeedback(game, `GOLD! "${word.toUpperCase()}" holds ${heldGoldLetter.toUpperCase()} — double points, +${TIME_PER_WORD + GOLD_BONUS_SECONDS}s.`, 'gold');
  } else if (leveled) {
    setFeedback(game, `LEVEL ${game.level}! "${word.toUpperCase()}" scores ${points} — +${LEVEL_BONUS_SECONDS}s bonus.`, 'good');
  } else {
    setFeedback(game, `"${word.toUpperCase()}" hooks on — +${points} points, +${TIME_PER_WORD}s.${jokerSpent ? ' Joker spent.' : ''}`, 'good');
  }
  return { ok: true, points, gold, leveled, jokerSpent };
}

/** Spend the one joker: the next word may start with any letter. */
export function useJoker(game) {
  if (game.screen !== 'play' || game.jokerUsed || game.jokerActive) return false;
  game.jokerUsed = true;
  game.jokerActive = true;
  setFeedback(game, 'JOKER live — your next word may start with ANY letter.', 'info');
  return true;
}

/**
 * Reveal a valid word for the required letter. Costs points; returns the word or null
 * when the game is not in play or no word starts with the letter.
 */
export function useHint(game) {
  if (game.screen !== 'play') return null;
  const options = wordsStartingWith(game.requiredLetter).filter(
    (word) => !game.used.has(word) && word !== game.startWord,
  );
  if (options.length === 0) return null;
  const word = options[game.pick(options.length)];
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintsUsed += 1;
  setFeedback(game, `Hint: try "${word.toUpperCase()}" — that cost ${HINT_COST} points.`, 'info');
  return word;
}

/** Advance the clock by `dt` seconds. Returns true when time just ran out. */
export function tick(game, dt) {
  if (game.screen !== 'play') return false;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    endGame(game);
    return true;
  }
  return false;
}

export function endGame(game) {
  game.screen = 'over';
  if (game.score > game.best) game.best = game.score;
  setFeedback(game, `Time! ${game.words.length} words chained, best streak ${game.bestStreak}.`, 'info');
}

/** A fresh starting word that is not the previous game's, for the play-again button. */
export function randomStartWord(game) {
  return randomWordStartingWith(LETTERS[game.pick(LETTERS.length)], game.pick);
}
