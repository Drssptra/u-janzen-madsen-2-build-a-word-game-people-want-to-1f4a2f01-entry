// Screenshot scenes behind ?shot=start|play|gold|end. Each scene drives the REAL game
// rules forward from a fresh game with a fixed script, so every frame is what a real
// game looks like and the same seed always gives the same frame.
//
//   start — the title screen with the rules on it.
//   play  — mid-game: 8 words chained, streak 8, gold letter live, timer mid-drain.
//   gold  — the moment a word holding the gold letter lands: GOLD x2 feedback.
//   end   — time ran out after a long chain: the game-over panel with stats.
import { endGame, startGame, submitWord } from './game.js';

// A chain that only uses words in the word list: each starts with the last letter
// of the word before it. The first word hooks onto the start word, "apple".
const PLAY_CHAIN = [
  'elephant', 'tiger', 'rocket', 'turtle', 'eagle', 'earth', 'horse',
];
const LONG_CHAIN = [
  ...PLAY_CHAIN,
  'eggplant', 'tulip', 'piano', 'ocean', 'needle', 'ember', 'robot', 'table',
  'elevator', 'river',
];

/** Play `words` through the real submit rules, then pin the clock and gold letter. */
function playScript(game, words, timeLeft, goldLetter) {
  for (const word of words) {
    const result = submitWord(game, word);
    if (!result.ok) throw new Error(`shot script word rejected: ${word} (${result.reason})`);
  }
  game.timeLeft = timeLeft;
  if (goldLetter !== undefined) game.goldLetter = goldLetter;
}

/**
 * Stage `name` on a fresh `game` and return what the UI should show on top of the
 * rendered state: the screen, a typed-but-unsent word in the input, and the best score.
 */
export function stageShot(name, game) {
  if (name === 'start') {
    game.screen = 'title';
    game.best = 1240;
    game.startWord = 'apple';
    game.requiredLetter = 'e';
    game.goldLetter = 'r';
    return { screen: 'title', inputValue: '', best: 1240 };
  }

  startGame(game, 'apple');
  game.best = 1240;
  if (name === 'gold') {
    // Gold letter E: after "rocket" the chain needs a T-word, and "turtle" holds E,
    // so it lands as a GOLD x2 word.
    playScript(game, ['elephant', 'tiger', 'rocket'], 34.5, 'e');
    submitWord(game, 'turtle');
    game.timeLeft = 41.0;
    return { screen: 'play', inputValue: 'EARTH', best: 1240 };
  }
  if (name === 'end') {
    playScript(game, LONG_CHAIN.slice(0, 18), 0, 'a');
    endGame(game);
    return { screen: 'over', inputValue: '', best: game.best };
  }
  // Default: play — a busy mid-game board.
  playScript(game, PLAY_CHAIN, 38.5, 'a');
  return { screen: 'play', inputValue: 'EGG', best: 1240 };
}
