# Webville Puzzles - Unified Game Collection

A collection of two classic puzzle games: Woggle Word Puzzle and the Fifteen Puzzle. All scripts are consolidated in a single location for easy management.

## 🎮 Games Included

### 1. Woggle Word Puzzle
A word puzzle game where you click on letter tiles to form words. Valid words earn you points!

### 2. Fifteen Puzzle
A sliding puzzle game where you arrange numbered tiles from 1 to 15 in order by sliding them into the empty space.

## 🚀 Quick Start

### Requirements
- PHP 5.4 or higher (for Woggle word validation)
- A web browser
- PHP CLI or a web server (Apache, Nginx, etc.)

### Running the Games

**Option 1: Using PHP's Built-in Server (Recommended)**
```bash
cd /home/admin123/Плот/puzzle
php -S localhost:8000
```

Then open your browser and navigate to: `http://localhost:8000/`

**Option 2: Using Python's HTTP Server (Fifteen Puzzle only)**
```bash
cd /home/admin123/Плот/puzzle
python3 -m http.server 8000
```

Then open your browser to: `http://localhost:8000/`

Note: Word validation in Woggle requires PHP, but the Fifteen Puzzle works with any server.

## 📂 Project Structure

```
puzzle/
├── index.html                  # Main landing page (START HERE!)
├── woggle-puzzle.html          # Word puzzle game
├── number-game/
│   └── fifteen-puzzle.html     # Number sliding puzzle
├── scripts/                    # ⭐ ALL SCRIPTS CONSOLIDATED HERE
│   ├── fifteen.js              # Fifteen puzzle logic
│   ├── woggle.js               # Word puzzle logic
│   └── utils.js                # Utility functions (AJAX, events)
├── css/
│   └── puzzle.css              # Shared styles
├── images/                     # Woggle game assets
├── number-game/
│   ├── css/
│   └── images/                 # Fifteen puzzle assets
├── lookup-word.php             # Word validation API
├── dictionary.php              # Dictionary database
└── README.md                   # This file
```

## 🎯 How to Play

### Woggle Word Puzzle
1. Click on letter tiles to spell a word
2. Click "Submit Word" to check if it's valid
3. Valid words earn points:
   - Vowels (a, e, i, o, u): 1 point each
   - Consonants: 2 points each
4. Try to get the highest score!
5. Use "← Back to Menu" to return to the main page

### Fifteen Puzzle
1. Click on numbered tiles adjacent to the empty space
2. Tiles will slide into the empty space
3. Arrange all tiles in order from 1-15
4. The grid changes color when you win!
5. Use "← Back to Menu" to return to the main page

## 🛠️ Technical Details

### Recent Improvements
- ✅ Combined all scripts from both games into `/scripts/` directory
- ✅ Created unified landing page with game selection
- ✅ Added navigation between games and main menu
- ✅ Removed external URL dependencies
- ✅ Changed from synchronous to asynchronous AJAX
- ✅ Uses local dictionary for word validation
- ✅ Fixed deprecated PHP short tags

### How Woggle Works
1. Random letters are generated on a 4x4 grid based on frequency table
2. When you submit a word, an AJAX request is sent to `lookup-word.php`
3. The PHP script checks the word against the dictionary
4. If valid, it calculates the score and returns it
5. The score is updated and the word is added to your word list

### How Fifteen Puzzle Works
1. Tiles are arranged in a scrambled order on a 4x4 grid
2. Clicking a tile checks if it's adjacent to the empty space
3. If valid, tiles swap positions using DOM manipulation
4. After each move, the game checks if tiles are in winning order
5. Win state is detected by checking image sources in sequence

## 🔧 Files Description

### HTML Files
- `index.html` - Unified landing page with game selection
- `woggle-puzzle.html` - Word puzzle game interface
- `number-game/fifteen-puzzle.html` - Number puzzle interface

### JavaScript Files (all in `/scripts/`)
- `woggle.js` - Word puzzle game logic and tile management
- `fifteen.js` - Fifteen puzzle game logic and tile swapping
- `utils.js` - Shared utilities (AJAX, event handlers)

### PHP Files
- `lookup-word.php` - Word validation and scoring API
- `dictionary.php` - Dictionary array with ~81,000 words

### Style Files
- `css/puzzle.css` - Woggle puzzle styles
- `number-game/css/puzzle.css` - Fifteen puzzle styles

## 🌐 Accessing the Games

After starting the server, navigate to:
- **Main Menu**: `http://localhost:8000/`
- **Woggle Puzzle**: `http://localhost:8000/woggle-puzzle.html`
- **Fifteen Puzzle**: `http://localhost:8000/number-game/fifteen-puzzle.html`

## 📝 Development Notes

This is a unified project combining two separate puzzle games. All JavaScript has been consolidated into a single `/scripts/` directory for easier maintenance and development. Both games maintain their original functionality while sharing common utility functions.

---

## 📚 Complete Documentation

This project includes comprehensive documentation for developers and maintainers:

### 📖 Documentation Files

| File | Purpose | Audience |
|------|---------|----------|
| **[README.md](README.md)** | Quick start guide | Everyone |
| **[STRUCTURE.md](STRUCTURE.md)** | Architecture & technical details | Developers |
| **[CSS_GUIDE.md](CSS_GUIDE.md)** | Complete styling reference | Designers/Developers |
| **[DOCS.md](DOCS.md)** | Documentation index | Everyone |
| **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** | High-level overview | Project managers |

---

**Enjoy your puzzle adventure!**
