
let board = Array(81).fill(0);
let solution = Array(81).fill(0);
let initial = Array(81).fill(0);
let notes = Array.from({length: 81}, () => new Set());
let selectedCell = null;
let pencilMode = false;
let mistakes = 0;
let timerSeconds = 0;
let timerInterval = null;
let history = [];
let currentDifficulty = 'medium';

const difficulties = ['easy', 'medium', 'hard'];

const menuScreen = document.getElementById('menu-screen');
const boardGrid = document.getElementById('board-grid');
const timerEl = document.getElementById('timer-display');
const mistakesEl = document.getElementById('mistakes-count');
const pencilBtn = document.getElementById('pencil-btn');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');

// Theme Switcher Logic
document.querySelectorAll('.theme-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.theme-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    document.body.setAttribute('data-theme', chip.dataset.set);
  });
});

// Difficulty Toggle in Menu
document.getElementById('diff-toggle-btn').addEventListener('click', () => {
  let idx = difficulties.indexOf(currentDifficulty);
  currentDifficulty = difficulties[(idx + 1) % difficulties.length];
  document.getElementById('menu-diff-label').textContent = currentDifficulty.toUpperCase();
  document.getElementById('game-diff-label').textContent = currentDifficulty.toUpperCase();
});

// Screen Flow
document.getElementById('play-btn').addEventListener('click', () => {
  menuScreen.classList.add('hidden');
  generatePuzzle(currentDifficulty);
});

document.getElementById('back-to-menu-btn').addEventListener('click', () => {
  clearInterval(timerInterval);
  menuScreen.classList.remove('hidden');
});

document.getElementById('modal-menu-btn').addEventListener('click', () => {
  modal.classList.remove('active');
  menuScreen.classList.remove('hidden');
});

function setupGridStructure() {
  boardGrid.innerHTML = '';
  for (let boxIdx = 0; boxIdx < 9; boxIdx++) {
    const box = document.createElement('div');
    box.className = 'sudoku-box';
    
    for (let cellInBox = 0; cellInBox < 9; cellInBox++) {
      const row = Math.floor(boxIdx / 3) * 3 + Math.floor(cellInBox / 3);
      const col = (boxIdx % 3) * 3 + (cellInBox % 3);
      const index = row * 9 + col;
      
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.index = index;
      cell.addEventListener('click', () => {
        selectedCell = index;
        renderBoard();
      });
      box.appendChild(cell);
    }
    boardGrid.appendChild(box);
  }
}

function startTimer() {
  clearInterval(timerInterval);
  timerSeconds = 0;
  timerInterval = setInterval(() => {
    timerSeconds++;
    const mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const secs = String(timerSeconds % 60).padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
  }, 1000);
}

function solveSudoku(grid) {
  for (let i = 0; i < 81; i++) {
    if (grid[i] === 0) {
      let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
      for (let num of nums) {
        if (isValid(grid, i, num)) {
          grid[i] = num;
          if (solveSudoku(grid)) return true;
          grid[i] = 0;
        }
      }
      return false;
    }
  }
  return true;
}

function isValid(grid, index, num) {
  const row = Math.floor(index / 9);
  const col = index % 9;
  for (let i = 0; i < 9; i++) {
    if (grid[row * 9 + i] === num) return false;
    if (grid[i * 9 + col] === num) return false;
    const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
    const boxCol = 3 * Math.floor(col / 3) + i % 3;
    if (grid[boxRow * 9 + boxCol] === num) return false;
  }
  return true;
}

function generatePuzzle(difficulty) {
  modal.classList.remove('active');
  let grid = Array(81).fill(0);
  solveSudoku(grid);
  solution = [...grid];
  
  let removeCount = difficulty === 'easy' ? 30 : difficulty === 'medium' ? 44 : 54;
  initial = [...grid];
  let indices = Array.from({length: 81}, (_, i) => i).sort(() => Math.random() - 0.5);
  
  for (let i = 0; i < removeCount; i++) {
    initial[indices[i]] = 0;
  }
  board = [...initial];
  notes = Array.from({length: 81}, () => new Set());
  mistakes = 0;
  mistakesEl.textContent = mistakes;
  selectedCell = null;
  history = [];
  renderBoard();
  startTimer();
}

function renderBoard() {
  const selRow = selectedCell !== null ? Math.floor(selectedCell / 9) : null;
  const selCol = selectedCell !== null ? selectedCell % 9 : null;
  const selBox = selectedCell !== null ? Math.floor(selRow / 3) * 3 + Math.floor(selCol / 3) : null;
  const selVal = selectedCell !== null ? board[selectedCell] : null;

  for (let i = 0; i < 81; i++) {
    const cell = boardGrid.querySelector(`[data-index="${i}"]`);
    if (!cell) continue;

    cell.className = 'cell';
    cell.innerHTML = '';
    
    const row = Math.floor(i / 9);
    const col = i % 9;
    const box = Math.floor(row / 3) * 3 + Math.floor(col / 3);

    if (initial[i] !== 0) {
      cell.classList.add('given');
      cell.textContent = initial[i];
    } else if (board[i] !== 0) {
      cell.classList.add('user');
      cell.textContent = board[i];
      if (board[i] !== solution[i]) {
        cell.classList.add('error');
      }
    } else if (notes[i].size > 0) {
      const notesGrid = document.createElement('div');
      notesGrid.className = 'notes-grid';
      for (let n = 1; n <= 9; n++) {
        const item = document.createElement('div');
        item.className = 'note-item';
        if (notes[i].has(n)) item.textContent = n;
        notesGrid.appendChild(item);
      }
      cell.appendChild(notesGrid);
    }

    if (selectedCell === i) {
      cell.classList.add('selected');
    } else if (selectedCell !== null) {
      if (row === selRow || col === selCol || box === selBox) {
        cell.classList.add('highlight');
      }
      if (selVal && selVal !== 0 && board[i] === selVal) {
        cell.classList.add('same-num');
      }
    }
  }
}

function handleInput(num) {
  if (selectedCell === null || initial[selectedCell] !== 0) return;

  history.push({
    board: [...board],
    notes: notes.map(s => new Set(s))
  });

  if (pencilMode) {
    if (notes[selectedCell].has(num)) {
      notes[selectedCell].delete(num);
    } else {
      notes[selectedCell].add(num);
    }
  } else {
    board[selectedCell] = num;
    notes[selectedCell].clear();
    if (num !== solution[selectedCell]) {
      mistakes++;
      mistakesEl.textContent = mistakes;
      if (mistakes >= 3) {
        clearInterval(timerInterval);
        modalTitle.textContent = 'Game Over';
        modalDesc.textContent = 'You hit the 3 mistakes limit!';
        modal.classList.add('active');
      }
    } else {
      checkWin();
    }
  }
  renderBoard();
}

function checkWin() {
  if (board.every((val, idx) => val === solution[idx])) {
    clearInterval(timerInterval);
    modalTitle.textContent = 'Victory!';
    modalDesc.textContent = `Solved in ${timerEl.textContent}!`;
    modal.classList.add('active');
  }
}

document.getElementById('keypad').addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-key');
  if (btn) handleInput(parseInt(btn.dataset.val));
});

document.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '9') handleInput(parseInt(e.key));
  else if (e.key === 'Backspace' || e.key === 'Delete') eraseCell();
});

function eraseCell() {
  if (selectedCell !== null && initial[selectedCell] === 0) {
    history.push({
      board: [...board],
      notes: notes.map(s => new Set(s))
    });
    board[selectedCell] = 0;
    notes[selectedCell].clear();
    renderBoard();
  }
}

document.getElementById('erase-btn').addEventListener('click', eraseCell);

pencilBtn.addEventListener('click', () => {
  pencilMode = !pencilMode;
  pencilBtn.classList.toggle('active', pencilMode);
  pencilBtn.textContent = pencilMode ? 'Notes ON' : 'Notes OFF';
});

document.getElementById('undo-btn').addEventListener('click', () => {
  if (history.length > 0) {
    const last = history.pop();
    board = last.board;
    notes = last.notes;
    renderBoard();
  }
});

document.getElementById('hint-btn').addEventListener('click', () => {
  if (selectedCell !== null && initial[selectedCell] === 0) {
    board[selectedCell] = solution[selectedCell];
    notes[selectedCell].clear();
    renderBoard();
    checkWin();
  }
});

document.getElementById('restart-btn').addEventListener('click', () => {
  generatePuzzle(currentDifficulty);
});

// Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log('Service Worker Registered'))
    .catch(err => console.error('SW registration failed:', err));
}

setupGridStructure();
