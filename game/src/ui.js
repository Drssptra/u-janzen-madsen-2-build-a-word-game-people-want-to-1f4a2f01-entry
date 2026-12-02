// Renders the game state into the page and wires keyboard, mouse and buttons.
// The game logic lives in game.js; this file only reads state and shows it.
import { HINT_COST, submitWord, useHint, useJoker } from './game.js';

const KEY_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

/** Build the on-screen keyboard and hook up every control. Returns the UI handle. */
export function createUI(game, audio) {
  const $ = (id) => document.getElementById(id);
  const els = {
    timerFill: $('timer-fill'),
    timerText: $('timer-text'),
    score: $('score'),
    best: $('best'),
    level: $('level'),
    streak: $('streak'),
    wordsCount: $('words-count'),
    goldLetter: $('gold-letter'),
    goldCount: $('gold-count'),
    chain: $('chain'),
    startWord: $('start-word'),
    requiredLetter: $('required-letter'),
    input: $('word-input'),
    submit: $('submit-btn'),
    hint: $('hint-btn'),
    joker: $('joker-btn'),
    mute: $('mute-btn'),
    rules: $('rules-btn'),
    rulesCard: $('rules-card'),
    feedback: $('feedback'),
    popups: $('popups'),
    statWords: $('stat-words'),
    statLongest: $('stat-longest'),
    statStreak: $('stat-best-streak'),
    titleScreen: $('title-screen'),
    overScreen: $('over-screen'),
    startBtn: $('start-btn'),
    againBtn: $('again-btn'),
    finalScore: $('final-score'),
    finalWords: $('final-words'),
    finalLongest: $('final-longest'),
    finalStreak: $('final-streak'),
    finalBest: $('final-best'),
    titleBest: $('title-best'),
    status: $('status'),
    inputRow: $('input-row'),
  };

  let lastWordsLength = -1;
  let lastFeedback = null;
  const shownPopups = new Set();

  // On-screen keyboard: three rows of letter keys plus backspace and enter.
  const keyboard = $('keyboard');
  for (const row of KEY_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'key-row';
    for (const letter of row) {
      const key = document.createElement('button');
      key.type = 'button';
      key.className = 'key';
      key.textContent = letter.toUpperCase();
      key.addEventListener('click', () => {
        audio.unlock();
        if (game.screen !== 'play') return;
        els.input.value = (els.input.value + letter).toUpperCase().slice(0, 8);
        els.input.focus();
      });
      rowEl.appendChild(key);
    }
    if (row === KEY_ROWS[KEY_ROWS.length - 1]) {
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'key key-wide';
      back.textContent = '⌫';
      back.addEventListener('click', () => {
        els.input.value = els.input.value.slice(0, -1);
        els.input.focus();
      });
      rowEl.appendChild(back);
      const enter = document.createElement('button');
      enter.type = 'button';
      enter.className = 'key key-wide key-enter';
      enter.textContent = '⏎';
      enter.addEventListener('click', () => submitCurrent());
      rowEl.appendChild(enter);
    }
    keyboard.appendChild(rowEl);
  }

  function announce(message) {
    els.status.textContent = message;
  }

  function submitCurrent() {
    if (game.screen !== 'play') return;
    audio.unlock();
    const value = els.input.value;
    const result = submitWord(game, value);
    if (result.ok) {
      els.input.value = '';
      if (result.gold) audio.gold();
      else if (result.leveled) audio.level();
      else audio.good();
    } else {
      audio.bad();
      els.inputRow.classList.remove('shake');
      void els.inputRow.offsetWidth;
      els.inputRow.classList.add('shake');
    }
    render();
    els.input.focus();
  }

  els.submit.addEventListener('click', submitCurrent);
  els.input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submitCurrent();
    }
  });
  els.input.addEventListener('input', () => {
    els.input.value = els.input.value.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 8);
  });

  els.hint.addEventListener('click', () => {
    if (game.screen !== 'play') return;
    audio.unlock();
    const word = useHint(game);
    if (word !== null) audio.good();
    render();
    els.input.focus();
  });

  els.joker.addEventListener('click', () => {
    if (useJoker(game)) audio.level();
    render();
    els.input.focus();
  });

  els.mute.addEventListener('click', () => {
    const muted = audio.toggleMuted();
    els.mute.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
  });

  els.rules.addEventListener('click', () => {
    els.rulesCard.classList.toggle('hidden');
  });

  function renderChain() {
    els.chain.innerHTML = '';
    const shown = game.words.slice(-6);
    const startLink = document.createElement('span');
    startLink.className = 'link link-start';
    startLink.textContent = game.startWord.toUpperCase();
    els.chain.appendChild(startLink);
    for (const word of shown) {
      const arrow = document.createElement('span');
      arrow.className = 'chain-arrow';
      arrow.textContent = '⛓';
      els.chain.appendChild(arrow);
      const link = document.createElement('span');
      link.className = 'link';
      link.textContent = word.toUpperCase();
      els.chain.appendChild(link);
    }
    const tail = document.createElement('span');
    tail.className = 'chain-tail';
    tail.textContent = `… ends in ${game.requiredLetter.toUpperCase()}`;
    els.chain.appendChild(tail);
  }

  function render() {
    const playing = game.screen === 'play';
    els.titleScreen.classList.toggle('hidden', game.screen !== 'title');
    els.overScreen.classList.toggle('hidden', game.screen !== 'over');

    els.score.textContent = game.score;
    els.best.textContent = game.best;
    els.level.textContent = game.level;
    els.streak.textContent = game.streak;
    els.wordsCount.textContent = game.words.length;
    els.timerText.textContent = `${Math.ceil(game.timeLeft)}s`;
    els.timerFill.style.width = `${Math.max(0, (game.timeLeft / game.timeMax) * 100)}%`;
    els.timerFill.classList.toggle('low', game.timeLeft <= 10);
    els.goldLetter.textContent = game.goldLetter.toUpperCase();
    els.goldCount.textContent = `new letter in ${3 - game.goldWords} word${3 - game.goldWords === 1 ? '' : 's'}`;
    els.requiredLetter.textContent = game.requiredLetter.toUpperCase();
    els.requiredLetter.classList.toggle('joker', game.jokerActive);
    els.startWord.textContent = game.startWord.toUpperCase();
    els.statWords.textContent = game.words.length;
    els.statLongest.textContent = game.longestWord ? game.longestWord.toUpperCase() : '—';
    els.statStreak.textContent = game.bestStreak;

    els.hint.textContent = `💡 Hint (−${HINT_COST} pts)`;
    els.joker.textContent = game.jokerUsed
      ? '🃏 Joker used'
      : game.jokerActive
        ? '🃏 Joker LIVE — any letter!'
        : '🃏 Joker (1×)';
    els.joker.disabled = game.jokerUsed || game.jokerActive;

    if (game.words.length !== lastWordsLength) {
      lastWordsLength = game.words.length;
      renderChain();
    }

    if (game.feedback !== lastFeedback) {
      lastFeedback = game.feedback;
      if (game.feedback) {
        els.feedback.textContent = game.feedback.text;
        els.feedback.className = `feedback feedback-${game.feedback.kind}`;
        announce(game.feedback.text);
      }
    }

    for (const popup of game.popups) {
      if (shownPopups.has(popup.id)) continue;
      shownPopups.add(popup.id);
      const node = document.createElement('span');
      node.className = `popup popup-${popup.kind}`;
      node.textContent = popup.text;
      node.addEventListener('animationend', () => node.remove());
      els.popups.appendChild(node);
    }

    if (game.screen === 'over') {
      els.finalScore.textContent = game.score;
      els.finalWords.textContent = game.words.length;
      els.finalLongest.textContent = game.longestWord ? game.longestWord.toUpperCase() : '—';
      els.finalStreak.textContent = game.bestStreak;
      els.finalBest.textContent = game.best;
    }
    if (game.screen === 'title') {
      els.titleBest.textContent = game.best;
    }
    els.input.disabled = !playing;
    els.submit.disabled = !playing;
    els.hint.disabled = !playing;
    if (playing) els.input.focus({ preventScroll: true });
  }

  return {
    render,
    setInput(value) {
      els.input.value = value;
    },
    focusInput() {
      els.input.focus();
    },
    onStart(handler) {
      els.startBtn.addEventListener('click', () => {
        audio.unlock();
        handler();
      });
      els.againBtn.addEventListener('click', () => {
        audio.unlock();
        handler();
      });
    },
    announce,
  };
}
