# 2048 Game

## Overview
This is a browser-based implementation of the classic 2048 game. The goal is to merge tiles to reach 2048 (or higher) by swiping or using arrow keys.

## Features
- Responsive UI for desktop and mobile
- Touch controls (swipe or on-screen buttons) for mobile
- Splash screen with instructions at start
- Game over modal with share and restart buttons
- Score tracking

## How to Play
- Use arrow keys (desktop) or swipe/touch buttons (mobile) to move tiles.
- Merge tiles with the same number to create higher numbers.
- The game ends when no moves are possible.
- Share your score or restart from the game over modal.

## File Structure
- `index.html`: Main game UI and logic
- (No external JS or CSS files; all code is in `index.html`)

## For Interns/Developers
- To change game logic or UI, edit `index.html`.
- Touch controls and modals are implemented in JS within the HTML file.
- For mobile improvements, focus on the modal, touch controls, and responsive grid sizing.
- Test on both desktop and mobile browsers for best results.

## Tips
- Use browser dev tools to simulate mobile devices.
- Keep UI simple and controls large for best mobile experience.
- If you add new features, update this README for future developers.

## Onboarding and Gameplay Instructions for Interns and New Developers
Welcome to the 2048 game project! This document will guide you through the onboarding process and provide gameplay instructions.

### Getting Started
1. **Clone the Repository**: Start by cloning the repository to your local machine using `git clone <repository-url>`.
2. **Open `index.html`**: Navigate to the project folder and open the `index.html` file in your preferred code editor. This file contains all the game logic and UI code.
3. **Install a Local Server**: To view the game in your browser, you may need to install a local server. If you have Python installed, you can use the following command in the project directory:
   - For Python 3: `python -m http.server`
   - For Python 2: `python -m SimpleHTTPServer`
4. **Access the Game**: Open your web browser and go to `http://localhost:8000` (or the appropriate URL if you used a different method to start the server).

### Game Controls
- **Desktop**: Use the arrow keys (`←`, `→`, `↑`, `↓`) to move the tiles in the desired direction.
- **Mobile**: Swipe left, right, up, or down on the screen to move the tiles. Alternatively, you can use the on-screen buttons to control the game.

### Objective
The objective of the game is to merge tiles with the same number by swiping or using the arrow keys. Continue merging tiles to create higher numbers, with the ultimate goal of reaching the 2048 tile. However, you can continue playing even after reaching 2048, as the game does not end there.

### Game Over and Restart
- The game will end when no more moves are possible. A "Game Over" message will be displayed, along with your final score.
- You can restart the game by clicking the "Restart" button on the game over modal. This will reset the game state and allow you to play again.

### Sharing Your Score
- After achieving a high score, you can share your score with others by clicking the "Share" button on the game over modal. This will provide you with a link to share your score.

### Development Notes
- The game is developed using HTML, CSS, and JavaScript, all contained within the `index.html` file.
- The code is organized into sections for HTML markup, CSS styles, and JavaScript functionality. Make sure to keep this structure intact when making changes.
- Comments are provided in the code to explain the purpose of different sections and functions. Refer to these comments for guidance while working on the project.

### Troubleshooting Common Issues
- If the game is not displaying correctly, ensure that you have opened the `index.html` file in a web browser and that your local server is running.
- For any JavaScript errors, check the browser's developer console for error messages and debug information.
- If you encounter any issues with touch controls on mobile, test the game on different mobile devices and browsers to identify the problem.

### Additional Resources
- [2048 Game Wiki](https://en.wikipedia.org/wiki/2048_(video_game)): Learn more about the history and development of the 2048 game.
- [JavaScript MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript): A great resource for learning and referencing JavaScript concepts and functions.
- [CSS Tricks](https://css-tricks.com/): A website full of tips, tricks, and tutorials for working with CSS.

### Conclusion
We hope this document has provided you with a clear understanding of the onboarding process and gameplay instructions for the 2048 game project. If you have any further questions or need assistance, feel free to reach out to the project maintainers or consult the additional resources provided. Good luck and have fun developing and playing the game!
