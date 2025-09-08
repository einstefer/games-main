# Sudoku Game (Cloudflare Worker)

## How Puzzle Generation Works

- When a user starts a new puzzle, the frontend requests `/sudoku/create-puzzle.php?difficulty=easy|medium|hard` from the Worker.
- The Worker uses the code in `src/sudoku/sudokuGenerator.js` to generate a random, valid Sudoku puzzle and its solution.
- The response is a JSON object:
  ```json
  {
    "starting": [[...], ...], // 9x9 grid with some cells empty (0)
    "solution": [[...], ...]  // 9x9 grid with all cells filled
  }
  ```
- Difficulty controls how many cells are removed: easy (20), medium (30), hard (40).

## For Interns: How to Update or Debug

- Puzzle generation logic is in `src/sudoku/sudokuGenerator.js`.
- The Worker endpoint is handled in `src/index.js` via `handleSudokuPuzzleCreation`.
- To change puzzle difficulty or logic, edit `sudokuGenerator.js`.
- To test, use the endpoint in your browser or with curl:
  ```sh
  curl "https://<your-worker-url>/sudoku/create-puzzle.php?difficulty=hard"
  ```
- The frontend should fetch from this endpoint for new puzzles.

## Migrating/Debugging
- If you need to change how puzzles are generated, update `sudokuGenerator.js` only.
- If you need to change the API endpoint, update `handleSudokuPuzzleCreation` in `src/index.js`.
