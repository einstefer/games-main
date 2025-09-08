# Snake Game

## Overview
This is a classic Snake game implemented in HTML, CSS, and JavaScript. The game is playable on both desktop and mobile devices, with touch controls for mobile users.

## How It Works
- The game is rendered on a `<canvas>` element.
- The snake is controlled using arrow keys (desktop) or on-screen buttons (mobile).
- Eat food to grow the snake and increase your score.
- Avoid running into the walls or yourself.
- Press the Restart button to play again after a game over.

## Mobile Support
- The game detects mobile devices and displays touch controls (arrow buttons) for movement.
- The canvas resizes automatically for portrait and landscape modes.
- The viewport is set for optimal mobile scaling.

## File Structure
- `index.html`: Main HTML file, includes canvas, controls, and scripts.
- `style.css`: Styles for the game UI.
- `script.js`: Game logic and rendering.

## How to Run
- Served by the Cloudflare Worker (see `src/index.js` for routing).
- For local development, use `npm run dev` or your preferred static server.
- Open `/snake/` in your browser to play.

## For Interns
- To change game logic, edit `script.js`.
- To update UI or controls, edit `index.html` and/or `style.css`.
- For mobile improvements, focus on touch controls and responsive canvas sizing in `index.html`.

## Tips
- Test on both desktop and mobile browsers.
- Use browser dev tools to simulate mobile devices.
- Keep UI simple and controls large for best mobile experience.
