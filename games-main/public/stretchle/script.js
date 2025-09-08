const BG_GREEN = [183, 231, 176];   // #6aaa64
const BG_YELLOW = [247, 235, 175];   // #c9b458
const BG_GRAY = [236, 239, 241];    // #d3d6da (light gray)

function blendColors(counts) {
  const total = counts.green + counts.yellow + counts.gray;
  if (total === 0) return `rgb(${BG_GRAY.join(',')})`;
  const r = Math.round(
    (BG_GREEN[0] * counts.green +
      BG_YELLOW[0] * counts.yellow +
      BG_GRAY[0] * counts.gray) / total
  );
  const g = Math.round(
    (BG_GREEN[1] * counts.green +
      BG_YELLOW[1] * counts.yellow +
      BG_GRAY[1] * counts.gray) / total
  );
  const b = Math.round(
    (BG_GREEN[2] * counts.green +
      BG_YELLOW[2] * counts.yellow +
      BG_GRAY[2] * counts.gray) / total
  );
  return `rgb(${r},${g},${b})`;
}

var state = {
  secret: '',
  grid: Array(6)
    .fill()
    .map(() => Array(4).fill('')),
  rowLengths: Array(6).fill(4), 
  currentRow: 0,
  currentCol: 0,
  keyboardStatus: {},
};

// Fix 1: Add missing global variable
let done = false;

async function initializeGame() {
  state.secret = await getRandomWordFromFile();
  startup();
}

// Modal logic
function showModal(title, content) {
  const modal = document.getElementById('stretchle-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalContent = document.getElementById('modal-content');
  modalTitle.textContent = title;
  modalContent.innerHTML = content;
  modal.style.display = 'flex';
}
function hideModal() {
  document.getElementById('stretchle-modal').style.display = 'none';
}
document.getElementById('modal-play-btn').onclick = function() {
  hideModal();
  reset();
};

// Only fetch ans.txt once per game
let answerWords = null;
async function getRandomWordFromFile() {
  if (!answerWords) {
    const response = await fetch('ans.txt');
    const text = await response.text();
    answerWords = text.split(/\r?\n/).filter(w => w.length > 0);
  }
  return answerWords[Math.floor(Math.random() * answerWords.length)];
}

// Utility: status precedence
const statusOrder = { empty: 0, wrong: 1, right: 2 };

function renderKeyboard() {
  const keyboardLayout = [
    ['q','w','e','r','t','y','u','i','o','p'],
    ['a','s','d','f','g','h','j','k','l'],
    ['Enter','z','x','c','v','b','n','m','Backspace']
  ];
  const keyboardDiv = document.getElementById('keyboard');
  keyboardDiv.innerHTML = '';
  keyboardLayout.forEach(row => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'keyboard-row';
    row.forEach(key => {
      const btn = document.createElement('button');
      btn.className = 'key' + (key === 'Enter' || key === 'Backspace' ? ' special' : '');
      btn.textContent = key === 'Backspace' ? '⌫' : key;
      btn.dataset.key = key;
      btn.onclick = () => handleVirtualKey(key);

      
      if (key.length === 1 && /[a-z]/.test(key)) {
        const status = state.keyboardStatus[key];
        if (status === 'right') btn.classList.add('right');
        else if (status === 'wrong') btn.classList.add('wrong');
        else if (status === 'empty') btn.classList.add('empty');
      }

      rowDiv.appendChild(btn);
    });
    keyboardDiv.appendChild(rowDiv);
  });
}

function drawBox(container, row, col, letter = '') {
  const box = document.createElement('div');
  box.className = 'box';
  box.textContent = letter;
  box.id = `box${row}${col}`;

  container.appendChild(box);
  return box;
}

function drawGrid(container) {
  const grid = document.createElement('div');
  grid.className = 'grid';

  // Clear previous grid if any
  container.innerHTML = '';

  for (let i = 0; i < 6; i++) {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'grid-row';
    // Use the row's current length
    for (let j = 0; j < state.rowLengths[i]; j++) {
      drawBox(rowDiv, i, j, state.grid[i][j]);
    }
    grid.appendChild(rowDiv);
  }
  container.appendChild(grid);
}



function updateGrid() {
  const container = document.getElementById('game');
  const grid = document.createElement('div');
  grid.className = 'grid';

  for (let i = 0; i < 6; i++) {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'grid-row';
    for (let j = 0; j < state.rowLengths[i]; j++) {
      const letter = state.grid[i][j];
      const box = document.createElement('div');
      box.className = 'box';
      box.textContent = letter;
      box.id = `box${i}${j}`;

      // For completed rows, preserve status classes if they exist in the old DOM
      const oldBox = document.getElementById(`box${i}${j}`);
      if (oldBox) {
        if (oldBox.classList.contains('right')) box.classList.add('right');
        if (oldBox.classList.contains('wrong')) box.classList.add('wrong');
        if (oldBox.classList.contains('empty')) box.classList.add('empty');
      }

      rowDiv.appendChild(box);
    }
    grid.appendChild(rowDiv);
  }
  container.innerHTML = '';
  container.appendChild(grid);
  selectSpot();
}


// Only register keyboard events once
let keyboardRegistered = false;
function registerKeyboardEvents() {
  if (keyboardRegistered) return;
  document.body.onkeydown = async (e) => {
    const key = e.key;

    // If game is done and Enter is pressed, trigger play again
    if (done && key === 'Enter') {
      document.getElementById('modal-play-btn').click();
      return;
    }

    // Fix 2: Fix the Enter key handler
    if (key === 'Enter') {
      submitCurrentWord();
      return;
    }
    if (key === 'Backspace') {
      if (e.ctrlKey) {
        clearLine();
      }
      else {
        removeLetter();
      }
    }
    if (isLetter(key)) {
      addLetter(key);
    }
    if (key === 'Shift') { 
      if (done) {
        document.getElementById('modal-play-btn').click();
      }
      reset();
    }
    updateGrid();
    // document.getElementById("hello").innerHTML = `${state.currentRow},${state.currentCol},${srow},${scol}`;
  };
  keyboardRegistered = true;
}

//document.getElementById('submit-btn').onclick = submitCurrentWord;

async function submitCurrentWord() {
  if (done) return;
  const word = getCurrentWord();
  if (word.length < 4 || word.length > 9) {
    showModal('Invalid Word', 'Your guess must be between 4 and 9 letters.');
    return;
  }
  try {
    const isValid = await isWordValid(word);
    if (isValid) {
      revealWord(word);
      state.currentRow++;
      state.currentCol = 0;
      updateGrid();
    } else {
      showModal('Not a Word', 'That word is not in the dictionary.');
    }
  } catch (err) {
    showModal('Error', 'Could not check word validity.');
  }
}

function selectSpot() {
  document.getElementById(`box${srow}${scol}`)?.classList.remove("select");
  srow = state.currentRow;
  if (state.currentCol != state.secret.length) { // <-- use secret length
    scol = state.currentCol;
    document.getElementById(`box${srow}${scol}`)?.classList.add("select");
  }
}

function getCurrentWord() {
  // Use all letters typed in the current row
  return state.grid[state.currentRow].slice(0, state.currentCol).join('');
}

async function isWordValid(word) {
  if (!window.guessWords) {
    const response = await fetch('guess.txt');
    const text = await response.text();
    window.guessWords = new Set(text.split(/\r?\n/).filter(w => w.length > 0));
  }
  return window.guessWords.has(word);
}

function getNumOfOccurrencesInWord(word, letter) {
  let result = 0;
  for (let i = 0; i < word.length; i++) {
    if (word[i] === letter) {
      result++;
    }
  }
  return result;
}

function getPositionOfOccurrence(word, letter, position) {
  let result = 0;
  for (let i = 0; i <= position; i++) {
    if (word[i] === letter) {
      result++;
    }
  }
  return result;
}

function isLetter(key) {
  return key.length === 1 && key.match(/[a-z]/i);
}

function addLetter(letter) {
  const row = state.currentRow;
  // Grow the row if needed, up to 9
  if (state.currentCol === state.rowLengths[row] && state.rowLengths[row] < 9) {
    state.grid[row].push('');
    state.rowLengths[row]++;
    updateGrid(); // Redraw to add the new box
  }
  if (state.currentCol === state.rowLengths[row]) return; // Don't go past 9
  state.grid[row][state.currentCol] = letter;
  state.currentCol++;

  setTimeout(() => {
    const box = document.getElementById(`box${row}${state.currentCol - 1}`);
    if (box) {
      box.classList.remove('animated'); 

      void box.offsetWidth;
      box.classList.add('animated');
    }
  }, 0);
}

function removeLetter() {
  const row = state.currentRow;
  if (state.currentCol === 0) return;
  state.grid[row][state.currentCol - 1] = '';
  state.currentCol--;

  // If the row has more than 4 boxes and the last box is now empty, remove it
  if (state.rowLengths[row] > 4 && state.currentCol === state.rowLengths[row] - 1) {
    state.grid[row].pop();
    state.rowLengths[row]--;
    updateGrid(); // Redraw to remove the box
  }
}

function startup() {
  const game = document.getElementById('game');
  drawGrid(game);
  registerKeyboardEvents();
  renderKeyboard();
  reset();

  // Show modal with instructions on first load
  showModal(
    'How to Play Stretchle',
    `<p>Guess the secret word in 6 tries.<br>
    Each guess must be a valid word. Use your keyboard or the on-screen keyboard.<br>
    After each guess, the color of the tiles will show how close your guess was to the word.<br>
    <strong>Green</strong>: correct letter, correct spot.<br>
    <strong>Yellow</strong>: correct letter, wrong spot.<br>
    <strong>Gray</strong>: letter not in the word.<br>
    Press <strong>Play</strong> to start!</p>`
  );
}


function updateKeyboardStatus(letter, status) {
  const prev = state.keyboardStatus[letter];
  if (!prev || statusOrder[status] > statusOrder[prev]) {
    state.keyboardStatus[letter] = status;
  }
}

async function reset() {
  state.secret = await getRandomWordFromFile();
  done = false;
  state.grid = Array(6)
    .fill()
    .map(() => Array(4).fill(''));
  state.rowLengths = Array(6).fill(4); 
  state.currentRow = 0;
  state.currentCol = 0;
  state.keyboardStatus = {};
  document.body.style.background = "#d3d6da";

  const game = document.getElementById('game');
  drawGrid(game);
  renderKeyboard();
  updateGrid();
  hideModal();
}

function revealWord(guess) {
  const row = state.currentRow;
  const secret = state.secret;
  const guessArr = guess.split('');
  const secretArr = secret.split('');
  const green = Array(guessArr.length).fill(false);

  const secretCount = Array(26).fill(0);


  for (let i = 0; i < guessArr.length; i++) {
    const box = document.getElementById(`box${row}${i}`);
    setBoxStatus(box, ''); 
    if (i < secretArr.length && guessArr[i] === secretArr[i]) {
      setBoxStatus(box, 'right');
      green[i] = true;
      updateKeyboardStatus(guessArr[i], 'right');
    }
    if (i < secretArr.length) {
      secretCount[secretArr[i].charCodeAt(0) - 97]++;
    }
  }

  const yellowUsed = Array(26).fill(0);

  let counts = { green: 0, yellow: 0, gray: 0 };
  for (let i = 0; i < guessArr.length; i++) {
    const box = document.getElementById(`box${row}${i}`);
    if (green[i]) {
      counts.green++;
      continue;
    }

    const idx = guessArr[i].charCodeAt(0) - 97;

    const alreadyMarked =
      yellowUsed[idx] +
      guessArr.filter(
        (l, j) => l === guessArr[i] && green[j] && secretArr[j] === guessArr[i]
      ).length;

    if (
      secretArr.includes(guessArr[i]) &&
      alreadyMarked < secretArr.filter(l => l === guessArr[i]).length
    ) {
      setBoxStatus(box, 'wrong');
      yellowUsed[idx]++;
      updateKeyboardStatus(guessArr[i], 'wrong');
      counts.yellow++;
    } else {
      setBoxStatus(box, 'empty');
      updateKeyboardStatus(guessArr[i], 'empty');
      counts.gray++;
    }
  }

  document.body.style.background = blendColors(counts);

  renderKeyboard();

  const isWinner = state.secret === guess;
  const isGameOver = state.currentRow === 5;

  if (isWinner) {
    showModal('Congratulations!', 'You got it!');
    done = true;
  } else if (isGameOver) {
    showModal('Game Over', 'Better luck next time! The word was ' + state.secret + '.');
    done = true;
  }
}

function setBoxStatus(box, status) {
  box.classList.remove('right', 'wrong', 'empty');
  if (status) box.classList.add(status);
  console.log("Setting box status:", box.id, status);
}

// document.querySelector('.grid').style.setProperty('--word-length', state.secret.length);
window.onload = startup;

var srow = 0;
var scol = 0;
var position;

// Fix 3: Simplify virtual keyboard handler
function handleVirtualKey(key) {
  const event = { key: key };
  document.body.onkeydown(event);
}