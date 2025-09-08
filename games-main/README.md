# Games Collection - Cloudflare Worker

A collection of web-based games migrated from a LAMP server to run on Cloudflare Workers. This project showcases modern web development practices with a unified theme system and responsive design.

## Games Included

- **2048** - The classic sliding puzzle game
- **Mad Libs** - Interactive word game generator  
- **Snake** - Classic snake arcade game with modal UI and social sharing
- **Stretchle** - Word stretching puzzle game
- **Sudoku** - Number puzzle with server-side puzzle generation
- **Word Hunt** - Word search puzzle game with generation

## For New Developers

### Prerequisites - Setting Up Your Development Environment

If you're new to web development, you'll need to install Node.js and npm first:

1. **Download and Install Node.js**:
   - Go to [nodejs.org](https://nodejs.org)
   - Download the LTS (Long Term Support) version
   - Run the installer and follow the prompts
   - This will install both Node.js and npm (Node Package Manager)

2. **Verify Installation**:
   Open Command Prompt (Windows) or Terminal (Mac/Linux) and run:
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers if installed correctly.

3. **Clone This Repository**:
   ```bash
   git clone https://github.com/Lift-and-Shift-Foundation/games.git
   cd games
   ```

### Local Development Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```
   This reads `package.json` and downloads all the required packages.

2. **Start development server**:
   ```bash
   npm run dev
   ```
   This starts a local server (usually at `http://localhost:8787`) where you can test your changes.

3. **Make changes and see them live**:
   - Edit files in the `public/` folder
   - Your browser will automatically refresh to show changes
   - Check the terminal for any error messages

## Theme System

The project uses a unified theme system (`theme.css`) that provides:
- **CSS Variables**: Consistent colors, fonts, and spacing
- **Dark/Light Mode**: Automatic system preference detection
- **Component Classes**: Pre-built styles for buttons, modals, cards, etc.
- **Utility Classes**: Spacing, layout, and typography helpers

### Currently Implemented:
- **Snake Game**: Full theme integration with modal system and social sharing
- **Landing Page**: Unified styling with theme classes

### Example Usage:
```html
<!-- Use theme button classes -->
<button class="btn btn-primary">Play Game</button>

<!-- Use theme modal structure -->
<div class="modal-overlay">
  <div class="modal">
    <h2>Game Over!</h2>
    <div class="share-buttons">
      <button class="btn btn-secondary">Share</button>
    </div>
  </div>
</div>
```

## Server-Side Development

### Sudoku Puzzle Generator Example

The Sudoku game demonstrates server-side puzzle generation:
- **Algorithm Implementation**: Sudoku puzzle creation and validation
- **JSON API Responses**: Structured data for client-side consumption

This is a great example for learning:
- Algorithm implementation
- API design
- Data structures
- Problem-solving logic
## Setup for Production

All production deployments are handled automatically via GitHub integration with Cloudflare Workers. When you push changes to the GitHub repository, Cloudflare will build and deploy your updates immediately.

**Important:**  
- Always test your changes locally before pushing, especially the mobile UI and theme integration.
- Use `npm run dev` to preview and verify your work in different browsers and screen sizes.

**Deployment Steps:**
1. Make sure your changes work locally.
2. Commit and push your updates to GitHub:
   ```bash
   git add .
   git commit -m "Describe your changes"
   git push
   ```
3. Cloudflare will automatically build and deploy your changes.

No manual build or deploy commands are needed for production.

## Migration Notes

This project is migrated games from a traditional LAMP server setup to Cloudflare Workers. Key improvements include:
- Unified theme system for consistent UI/UX
- Modern modal systems replacing browser alerts
- Social sharing integration
- Mobile-responsive design
- Server-side logic converted to JavaScript (see Sudoku example)

## Project Structure

```
├── src/
│   └── index.js          # Main Cloudflare Worker entry point
├── public/               # Static game files (migrated from LAMP server)
│   ├── index.html        # Games list homepage (themed)
│   ├── theme.css         # Unified theme system with CSS variables
│   ├── 2048/            # 2048 game files
│   ├── madlibs/         # Mad Libs game files
│   ├── snake/           # Snake game files (fully themed with modals)
│   ├── stretchle/       # Stretchle game files
│   ├── sudoku/          # Sudoku game files (with JS puzzle generator)
│   └── word-hunt/       # Word Hunt game files
├── package.json         # Dependencies and scripts
├── wrangler.toml        # Cloudflare Workers configuration
├── vite.config.js       # Vite bundler configuration
└── README.md            # This file
```

## Environment Configuration

The `wrangler.toml` file is configured for:
- **Development**: Local testing with `wrangler dev`
- **Production**: `games.weliftandshift.org/*`

## Development

The Worker handles:
1. Static file serving for all game assets
2. Server-side logic (Sudoku puzzle generation converted from PHP)
3. Proper MIME type detection
4. Caching headers for performance

## Contributing

### For New Developers:
1. Pick a game that hasn't been themed yet (2048, Stretchle, etc.)
2. Apply theme.css classes to replace inline styles
3. Add modal systems for better UX
4. Test on both desktop and mobile
5. Add social sharing features

### Next Steps

1. ✅ Apply theme.css to Snake game (completed)
2. 🔄 Apply theme to remaining games (2048, Stretchle, Mad Libs, etc.)
3. ✅ Convert Sudoku PHP endpoints to JavaScript (completed)
4. 🔄 Convert Word Hunt PHP endpoints to JavaScript  
5. 🔄 Add progressive web app (PWA) features
6. 🔄 Implement analytics and user feedback