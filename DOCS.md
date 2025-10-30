# Documentation Index

Welcome to the Webville Puzzles documentation! This file serves as your guide to all available documentation.

## 📚 Documentation Files

### 1. **README.md** - Getting Started
**Purpose:** Quick start guide and overview  
**Audience:** New users and developers  
**Contents:**
- Game descriptions
- Installation instructions
- How to play both games
- Running the server
- File structure overview

👉 [Read README.md](README.md)

---

### 2. **STRUCTURE.md** - Architecture Documentation
**Purpose:** Comprehensive technical architecture  
**Audience:** Developers and maintainers  
**Contents:**
- Complete directory structure
- Game architecture diagrams
- Data flow documentation
- API endpoint specifications
- Performance characteristics
- Deployment options
- Testing considerations
- Code conventions

👉 [Read STRUCTURE.md](STRUCTURE.md)

---

### 3. **CSS_GUIDE.md** - Styling Documentation
**Purpose:** Complete CSS reference  
**Audience:** Designers and frontend developers  
**Contents:**
- All CSS files documented
- Selector explanations
- Layout techniques
- Sprite sheet documentation
- Color palette
- Browser compatibility
- Responsive design tips
- Performance optimization

👉 [Read CSS_GUIDE.md](CSS_GUIDE.md)

---

### 4. **DOCS.md** - This File
**Purpose:** Documentation navigation  
**Audience:** Everyone  
**Contents:** Index of all documentation

---

## 💻 Code Documentation

### JavaScript Files (in `/scripts/`)

All JavaScript files contain comprehensive JSDoc comments:

#### **utils.js** - Utility Functions
- `createRequest()` - Cross-browser AJAX request creation
- `getActivatedObject()` - Cross-browser event source detection
- `addEventHandler()` - Cross-browser event attachment

#### **woggle.js** - Word Puzzle Logic
- `initPage()` - Game initialization
- `randomizeTiles()` - Letter randomization
- `addLetter()` - Tile click handler
- `submitWord()` - Word submission via AJAX
- `enableAllTiles()` - Tile reset after submission
- `frequencyTable` - Letter frequency array

#### **fifteen.js** - Number Puzzle Logic
- `initPage()` - Game initialization
- `tileClick()` - Tile click handler with adjacency checking
- `cellIsEmpty()` - Empty tile detection
- `swapTiles()` - Tile swap logic
- `puzzleIsComplete()` - Win condition checker
- `win()` - Victory handler

**How to Read:**
```bash
# Open any JavaScript file to see inline documentation
cat scripts/woggle.js
cat scripts/utils.js
cat scripts/fifteen.js
```

---

### PHP Files

Both PHP files include comprehensive header documentation:

#### **lookup-word.php** - Word Validation API
**Documentation includes:**
- API endpoint specification
- Request/response format
- Scoring algorithm
- Example requests
- Dependencies

**Endpoint:** `GET /lookup-word.php?word={word}`

#### **dictionary.php** - Word Dictionary
**Documentation includes:**
- Usage instructions
- Dictionary statistics (~81,550 words)
- Lookup algorithm explanation
- Performance characteristics
- Optimization suggestions

---

## 🎮 Game-Specific Documentation

### Woggle Word Puzzle

**Files:**
- HTML: `woggle-puzzle.html`
- JavaScript: `scripts/woggle.js`, `scripts/utils.js`
- CSS: `css/puzzle.css`
- Backend: `lookup-word.php`, `dictionary.php`
- Images: `images/` directory

**Key Documentation Sections:**
- [STRUCTURE.md - Woggle Architecture](STRUCTURE.md#woggle-word-puzzle)
- [CSS_GUIDE.md - Woggle Styles](CSS_GUIDE.md#-woggle-word-puzzle-styles)

**How It Works:**
1. Random letters assigned to 4×4 grid
2. Click tiles to build words
3. Submit word for validation (AJAX)
4. PHP validates against dictionary
5. Score calculated and returned
6. Update UI with results

---

### Fifteen Puzzle

**Files:**
- HTML: `number-game/fifteen-puzzle.html`
- JavaScript: `scripts/fifteen.js`
- CSS: `number-game/css/puzzle.css`
- Images: `number-game/images/` directory

**Key Documentation Sections:**
- [STRUCTURE.md - Fifteen Architecture](STRUCTURE.md#fifteen-puzzle)
- [CSS_GUIDE.md - Fifteen Styles](CSS_GUIDE.md#-fifteen-puzzle-styles)

**How It Works:**
1. 4×4 grid with numbered tiles (1-15) + empty space
2. Click tiles adjacent to empty space
3. Tiles swap positions
4. Check if puzzle complete after each move
5. Victory state when tiles in order

---

## 📖 Reading Order for New Developers

1. **Start with README.md**
   - Get the games running
   - Play both games to understand functionality

2. **Read STRUCTURE.md**
   - Understand architecture
   - Review data flow diagrams
   - Learn file organization

3. **Explore Code Files**
   - Read inline JSDoc comments
   - Trace function calls
   - Understand game logic

4. **Review CSS_GUIDE.md**
   - Learn styling approach
   - Understand layout techniques
   - See sprite sheet usage

5. **Check PHP Documentation**
   - Understand API endpoints
   - Review scoring logic
   - Learn dictionary structure

---

## 🛠️ Development Workflow

### Making Changes

1. **JavaScript Changes:**
   - Edit files in `/scripts/`
   - Update JSDoc comments if changing function signatures
   - Test in multiple browsers

2. **CSS Changes:**
   - Edit appropriate `puzzle.css` file
   - Update CSS_GUIDE.md if adding new selectors
   - Check visual changes in both games

3. **PHP Changes:**
   - Edit `lookup-word.php` or `dictionary.php`
   - Update header documentation if changing API
   - Test word validation

4. **Structural Changes:**
   - Update STRUCTURE.md with new diagrams/explanations
   - Update README.md if affecting usage
   - Update this index if adding new docs

---

## 📊 Documentation Standards

### JavaScript (JSDoc)
```javascript
/**
 * Brief function description.
 * 
 * Detailed explanation of what the function does,
 * including algorithm details and edge cases.
 * 
 * @param {Type} paramName - Parameter description
 * @returns {Type} - Return value description
 * 
 * @example
 * functionName(example);
 */
```

### PHP (DocBlock)
```php
/**
 * File/function description
 * 
 * USAGE:
 *   How to use this file/function
 * 
 * PARAMETERS:
 *   - param description
 * 
 * RETURNS:
 *   Return value description
 */
```

### Markdown (Documentation Files)
- Use clear headings (##, ###)
- Include code examples with syntax highlighting
- Add diagrams where helpful
- Provide links between related docs
- Keep formatting consistent

---

### Design Patterns
- Event-driven programming (JavaScript)
- Sprite sheets (CSS)
- Image replacement (CSS)
- RESTful APIs (PHP)

---


