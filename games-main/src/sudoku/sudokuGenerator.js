// sudokuGenerator.js
// Cloudflare Worker-compatible Sudoku puzzle generator

function initializeGrid() {
  return Array.from({ length: 9 }, () => Array(9).fill(0));
}

function isValid(grid, row, col, num) {
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[startRow + i][startCol + j] === num) return false;
    }
  }
  return true;
}

function fillGrid(grid) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] !== 0) continue;
      const numbers = [...Array(9).keys()].map(x => x + 1);
      shuffle(numbers);
      for (const num of numbers) {
        if (isValid(grid, row, col, num)) {
          grid[row][col] = num;
          if (fillGrid(grid)) return true;
          grid[row][col] = 0;
        }
      }
      return false;
    }
  }
  return true;
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function removeCells(grid, difficulty) {
  let cellsToRemove = 30;
  if (difficulty === 'easy') cellsToRemove = 20;
  else if (difficulty === 'hard') cellsToRemove = 40;
  const puzzle = grid.map(row => row.slice());
  while (cellsToRemove > 0) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);
    if (puzzle[row][col] !== 0) {
      puzzle[row][col] = 0;
      cellsToRemove--;
    }
  }
  return puzzle;
}

export function generateSudoku(difficulty = 'medium') {
  const grid = initializeGrid();
  fillGrid(grid);
  const solution = grid.map(row => row.slice());
  const starting = removeCells(grid, difficulty);
  return { starting, solution };
}
