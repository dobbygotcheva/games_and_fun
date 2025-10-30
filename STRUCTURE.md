# Project Structure Documentation

This document provides a comprehensive overview of the Webville Puzzles project architecture, file organization, and data flow.

## 📁 Directory Structure

```
puzzle/
│
├── index.html                      # Main landing page / game selector
├── woggle-puzzle.html              # Woggle word game interface
├── README.md                       # Project documentation
├── STRUCTURE.md                    # This file - architecture docs
│
├── scripts/                        # ⭐ Consolidated JavaScript modules
│   ├── fifteen.js                  # Fifteen puzzle game logic
│   ├── woggle.js                   # Word puzzle game logic
│   └── utils.js                    # Shared utility functions
│
├── css/                            # Woggle puzzle styles
│   └── puzzle.css                  # Word game styling
│
├── images/                         # Woggle puzzle assets
│   ├── bgCurrentWord.png          # Background for word display
│   ├── bgLetterbox.png            # Background for tile grid
│   ├── bgScore_Submit.png         # Background for score/submit area
│   ├── bgWordCollection.png       # Background for word list
│   ├── bgWrapper.png              # Main container background
│   ├── logotype.png               # Game logo
│   └── tiles.png                  # Letter tile sprites
│
├── lookup-word.php                 # Word validation API endpoint
├── dictionary.php                  # Dictionary array (~81,550 words)
│
└── number-game/                    # Fifteen puzzle subdirectory
    ├── fifteen-puzzle.html         # Number puzzle interface
    ├── css/
    │   └── puzzle.css              # Number game styling
    └── images/                     # Number puzzle assets
        ├── 01.png - 15.png         # Numbered tile images
        ├── empty.png               # Empty space tile
        ├── bg.png                  # Background image
        ├── bgGrid.png              # Grid background (normal)
        ├── bgGridWin.png           # Grid background (win state)
        └── logotype.png            # Game logo
```

## 🎮 Game Architectures

### Woggle Word Puzzle

**Technology Stack:**
- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: PHP (word validation)
- Communication: AJAX (XMLHttpRequest)

**Component Flow:**
```
┌─────────────────┐
│ woggle-puzzle.  │
│     html        │──── Loads ────┐
└─────────────────┘                │
                                   ▼
┌─────────────────┐         ┌──────────────┐
│   utils.js      │◄────────│  woggle.js   │
│  (AJAX helper)  │         │ (game logic) │
└─────────────────┘         └──────┬───────┘
                                   │
                            AJAX Request
                                   │
                                   ▼
                         ┌──────────────────┐
                         │ lookup-word.php  │
                         │  (validation)    │
                         └────────┬─────────┘
                                  │
                            Includes
                                  │
                                  ▼
                         ┌──────────────────┐
                         │ dictionary.php   │
                         │   (81K words)    │
                         └──────────────────┘
```

**Game State Management:**
1. **Initialization** (`initPage()`)
   - Randomizes letter tiles from frequency table
   - Sets up submit button (disabled state)

2. **Letter Selection** (`addLetter()`)
   - Extracts letter from tile CSS class
   - Builds word in DOM
   - Disables selected tiles
   - Enables submit button

3. **Word Submission** (`submitWord()`)
   - Creates AJAX request
   - Sends word to PHP backend
   - Handles response (valid/invalid)
   - Updates score and word list
   - Resets game state

4. **Tile Reset** (`enableAllTiles()`)
   - Removes "disabled" class from all tiles
   - Re-attaches click handlers

**Data Structures:**
- `frequencyTable` (Array): 100 letters weighted by English frequency
- Letter classes: "tile t{row}{col} l{letter}"
- Disabled tiles: "tile t{row}{col} l{letter} disabled"

### Fifteen Puzzle

**Technology Stack:**
- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: None (pure client-side)

**Component Flow:**
```
┌─────────────────┐
│ fifteen-puzzle. │
│     html        │──── Loads ────┐
└─────────────────┘                │
                                   ▼
                         ┌──────────────┐
                         │  fifteen.js  │
                         │ (game logic) │
                         └──────────────┘
                         No external deps
```

**Game State Management:**
1. **Initialization** (`initPage()`)
   - Attaches click handlers to all cells
   - Grid starts in scrambled state (set in HTML)

2. **Move Attempt** (`tileClick()`)
   - Validates clicked cell (not empty)
   - Checks 4 adjacent cells
   - Calls swapTiles() if valid

3. **Tile Swap** (`swapTiles()`)
   - Swaps img elements between cells
   - Checks win condition
   - Calls win() if complete

4. **Win Detection** (`puzzleIsComplete()`)
   - Extracts tile numbers from img src
   - Builds hash string
   - Compares to winning pattern

5. **Victory** (`win()`)
   - Adds "win" CSS class to grid
   - Triggers visual effects

**Data Structures:**
- Cell IDs: "cell{row}{col}" (row/col: 1-4)
- Image filenames: 01.png - 15.png, empty.png
- Win hash: "010203040506070809101112131415"

## 🔄 Data Flow Diagrams

### Woggle Word Validation Flow
```
User Click Tile
       │
       ▼
  addLetter()
       │
       ├─── Extract letter from CSS class
       ├─── Add to current word display
       ├─── Disable tile
       └─── Enable submit button (if first letter)
       │
User Click Submit
       │
       ▼
  submitWord()
       │
       ├─── Get current word from DOM
       ├─── Create AJAX request
       └─── Send to lookup-word.php?word={word}
              │
              ▼
         lookup-word.php
              │
              ├─── Include dictionary.php
              ├─── Check if word exists in $words array
              ├─── Calculate score if valid
              └─── Return score or -1
                     │
                     ▼
              Response Handler
                     │
                     ├── If invalid (-1)
                     │   └── Show alert
                     │
                     └── If valid
                         ├── Add word to word list
                         ├── Update score display
                         ├── Clear current word
                         └── Re-enable all tiles
```

### Fifteen Puzzle Move Flow
```
User Click Cell
       │
       ▼
  tileClick()
       │
       ├─── Check if cell is empty → Alert & return
       │
       ├─── Extract row/col from cell ID
       │
       ├─── Check adjacent cells (up/down/left/right)
       │
       └─── Found empty adjacent?
              │
              ├─── Yes → swapTiles()
              │           │
              │           ├─── Get img elements
              │           ├─── Swap via appendChild
              │           └─── puzzleIsComplete()?
              │                     │
              │                     ├─── Yes → win()
              │                     │         └─── Add "win" CSS class
              │                     │
              │                     └─── No → Continue playing
              │
              └─── No → Alert (invalid move)
```

## 🔧 API Documentation

### lookup-word.php

**Endpoint:** `GET lookup-word.php?word={word}`

**Parameters:**
- `word` (string, required): The word to validate

**Response:**
- Success: Integer score (e.g., "5", "12")
- Failure: "-1" (word not in dictionary)

**Scoring Algorithm:**
```php
vowels = ['a', 'e', 'i', 'o', 'u'];
score = 0;

for each letter in word:
    if letter in vowels:
        score += 1
    else:
        score += 2

return score;
```

**Example:**
```
Request:  lookup-word.php?word=hello
Response: "8"
          (h=2, e=1, l=2, l=2, o=1 → total=8)

Request:  lookup-word.php?word=xyz
Response: "-1"
          (word not in dictionary)
```

## 🎨 CSS Architecture

### Woggle Puzzle (css/puzzle.css)

**Key Selectors:**
- `.tile` - Letter tile base styles
- `.t{row}{col}` - Position-specific styles (e.g., `.t11`, `.t24`)
- `.l{letter}` - Letter-specific background images (e.g., `.la`, `.lb`)
- `.disabled` - Greyed-out state for used tiles
- `#currentWord` - Word being built
- `#wordList` - List of valid submitted words
- `#score` - Score display

### Fifteen Puzzle (number-game/css/puzzle.css)

**Key Selectors:**
- `#puzzleGrid` - Main grid container
- `#puzzleGrid.win` - Victory state styling
- `td` - Individual cell styling
- `img` - Tile image styling

## 🔐 Security Considerations

1. **Input Validation (Woggle)**
   - Word is validated against fixed dictionary
   - No database queries (uses PHP array)
   - Score is calculated server-side (prevents cheating)

2. **XSS Prevention**
   - User input is single words (letters only)
   - Words are added as text nodes (not innerHTML)
   - No user HTML/JavaScript execution possible

3. **Cross-Browser Compatibility**
   - Uses legacy IE support (ActiveXObject)
   - Feature detection for event handling
   - Text node skipping for DOM manipulation

## 📊 Performance Characteristics

### Woggle
- **Dictionary Lookup**: O(n) linear search through 81K words
- **Tile Randomization**: O(16) - constant 4x4 grid
- **AJAX Latency**: ~50-200ms for local PHP server
- **Memory**: ~8MB (dictionary array in PHP)

### Fifteen
- **Move Validation**: O(1) - checks 4 adjacent cells
- **Win Detection**: O(16) - constant grid size
- **No Network**: Pure client-side (instant response)
- **Memory**: Minimal (~few KB)

## 🚀 Deployment Options

### Development
```bash
# PHP built-in server (recommended for Woggle)
php -S localhost:8000

# Python HTTP server (Fifteen only)
python3 -m http.server 8000
```

### Production
- **Apache/Nginx**: Copy files to web root
- **PHP Version**: 5.4+ required
- **No Database**: Uses file-based dictionary
- **Static Assets**: Can use CDN for images/CSS

## 🧪 Testing Considerations

### Woggle Tests
- ✅ Valid word submission
- ✅ Invalid word rejection
- ✅ Score calculation accuracy
- ✅ Tile disable/enable cycle
- ✅ AJAX error handling
- ✅ Letter frequency distribution

### Fifteen Tests
- ✅ Valid move (adjacent to empty)
- ✅ Invalid move detection
- ✅ Win condition detection
- ✅ Edge cases (corners, boundaries)
- ✅ Image swap correctness

## 📝 Code Conventions

### JavaScript
- **Naming**: camelCase for functions and variables
- **Comments**: JSDoc style with @param, @returns
- **Scope**: Global functions (legacy pattern)
- **Events**: Inline onclick handlers
- **AJAX**: XMLHttpRequest (IE-compatible)

### PHP
- **Tags**: Full `<?php ?>` tags (no short tags)
- **Arrays**: Traditional array() syntax (PHP 5.4+)
- **Naming**: snake_case for variables
- **Output**: Direct echo/print

### CSS
- **IDs**: Used for major sections (#letterbox)
- **Classes**: Used for repeating elements (.tile)
- **Backgrounds**: Image sprites for performance
- **Layout**: Absolute positioning (legacy approach)

## 🔄 Future Enhancement Ideas

1. **Woggle Improvements**
   - Hash-based dictionary lookup (O(1) vs O(n))
   - Local storage for high scores
   - Timer for time-based challenges
   - Multiplayer support

2. **Fifteen Improvements**
   - Shuffle button to restart
   - Move counter
   - Best time tracking
   - Different grid sizes (3x3, 5x5)

3. **General**
   - Modern ES6+ JavaScript
   - Module system (import/export)
   - Build process (webpack/vite)
   - Unit tests (Jest/Mocha)
   - TypeScript conversion

---

**Last Updated:** 2025-10-29
**Maintainer:** Webville Puzzles Team

