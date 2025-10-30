# CSS Style Guide

Complete documentation for all CSS styling used in the Webville Puzzles project.

## 📁 CSS Files

```
puzzle/
├── css/
│   └── puzzle.css           # Woggle Word Puzzle styles
└── number-game/
    └── css/
        └── puzzle.css       # Fifteen Puzzle styles
```

---

## 🎨 Woggle Word Puzzle Styles

**File:** `css/puzzle.css`

### Global Styles

```css
body {
  background: #cdbdae;
  font-family: Trebuchet MS, Verdana, Helvetica, Arial, san-serif;
  margin: 0;
  text-align: center;
}
```

**Purpose:** Sets page background and centers all content

---

### Main Container

```css
#background {
  background: url('../images/bgWrapper.png');
  height: 565px;
  width: 818px;
  margin: 0 auto;
  position: relative;
}
```

**Purpose:** Main game container with background image
- **Dimensions:** 818×565px
- **Layout:** Centered horizontally with `margin: 0 auto`
- **Positioning:** Relative positioning allows absolute positioning of child elements

---

### Logo

```css
#logotype {
  background: url('../images/logotype.png') no-repeat;
  position: absolute;
  top: 40px;
  left: 59px;
  width: 461px;
  height: 0;
  padding: 73px 0 0 0;
  overflow: hidden;
  margin: 0;
}
```

**Purpose:** Displays game logo as background image
- **Technique:** Image replacement using padding-top and height:0
- **Position:** Top-left of container (40px from top, 59px from left)

---

### Letter Tile Grid

```css
#letterbox {
  background: url('../images/bgLetterbox.png') no-repeat;
  position: absolute;
  top: 140px;
  left: 79px;
  width: 356px;
  height: 356px;
}
```

**Purpose:** Container for the 4×4 letter tile grid
- **Dimensions:** 356×356px
- **Position:** Below logo (140px from top)

#### Tile Base Styles

```css
#letterbox a.tile {
  background: url('../images/tiles.png') 120px 80px no-repeat;
  position: absolute;
  width: 80px;
  height: 80px;
}
```

**Purpose:** Base styling for all letter tiles
- **Sprite Sheet:** Uses `tiles.png` containing all 26 letter images
- **Default Position:** Shows blank tile (120px 80px offset)
- **Dimensions:** 80×80px each

#### Tile Positioning (4×4 Grid)

**Grid Layout:**
```
Row 1: t11, t12, t13, t14
Row 2: t21, t22, t23, t24
Row 3: t31, t32, t33, t34
Row 4: t41, t42, t43, t44
```

**Spacing:**
- Tiles: 80×80px
- Gap: 10px between tiles
- Total grid: 350×350px (4×80 + 3×10)

**Example Positions:**
```css
#letterbox a.t11 { top: 3px; left: 3px; }      /* Row 1, Col 1 */
#letterbox a.t22 { top: 93px; left: 93px; }    /* Row 2, Col 2 */
#letterbox a.t44 { top: 273px; left: 273px; }  /* Row 4, Col 4 */
```

#### Letter Sprite Positions

The `tiles.png` sprite sheet is organized in a 6×6 grid:

**Sprite Grid Layout (80px per cell):**
```
Row 1: a(0,0)    b(-80,0)   c(-160,0)  d(-240,0)  e(-320,0)  f(-400,0)
Row 2: g(0,-80)  h(-80,-80) i(-160,-80) j(-240,-80) k(-320,-80) l(-400,-80)
Row 3: m(0,-160) n(-80,-160) o(-160,-160) p(-240,-160) q(-320,-160) r(-400,-160)
Row 4: s(0,-240) t(-80,-240) u(-160,-240) v(-240,-240) w(-320,-240) x(-400,-240)
Row 5: y(0,-320) z(-80,-320)
```

**Letter Classes:**
```css
#letterbox a.la { background-position: 0px 0px; }        /* Letter 'a' */
#letterbox a.lb { background-position: -80px 0px; }      /* Letter 'b' */
#letterbox a.lz { background-position: -80px -320px; }   /* Letter 'z' */
```

**Usage:** JavaScript adds letter classes dynamically (e.g., `class="tile t11 la"`)

---

### Current Word Display

```css
#currentWord {
  background: url('../images/bgCurrentWord.png') no-repeat;
  position: absolute;
  top: 140px;
  left: 439px;
  width: 315px;
  height: 86px;
  font-size: 32px;
  padding: 0;
}
```

**Purpose:** Shows the word being built by the player
- **Position:** Right side, aligned with letterbox top
- **Font Size:** Large (32px) for readability

---

### Submit Button

```css
#submit {
  background: url('../images/bgScore_Submit.png') no-repeat;
  position: absolute;
  top: 230px;
  left: 439px;
  width: 315px;
  height: 46px;
  font-size: 20px;
}

#submit a {
  color: #000;
  display: block;
  margin: 8px 8px 0 8px;
  padding: 4px 0 4px 0;
  text-decoration: none;
}

#submit a:hover {
  background: #000;
  color: #fa4b00;  /* Orange text on black background */
}

#submit a.disabled:hover {
  background: none;
  color: #000;
}
```

**Purpose:** Button to submit the current word
- **Interactive:** Hover effect changes background/text color
- **Disabled State:** No hover effect when disabled

---

### Word List

```css
#wordListBg {
  background: url('../images/bgWordCollection.png') no-repeat;
  position: absolute;
  top: 280px;
  left: 439px;
  width: 315px;
  height: 216px;
}

#wordList {
  height: 200px;
  width: 299px;
  margin: 8px;
  padding: 0 12px;
  overflow: auto;
  text-align: left;
}

#wordList p {
  font-size: 16px;
  line-height: 10px;
}
```

**Purpose:** Displays list of valid submitted words
- **Scrollable:** Uses `overflow: auto` for long word lists
- **Compact:** Small line-height (10px) to fit more words
- **Alignment:** Left-aligned for readability

---

### Score Display

```css
#score {
  background: url('../images/bgScore_Submit.png') no-repeat;
  position: absolute;
  top: 500px;
  left: 439px;
  width: 315px;
  height: 46px;
  padding: 10px 0 0 0;
  font-size: 20px;
}
```

**Purpose:** Shows current game score
- **Position:** Bottom of right column
- **Reuses:** Same background as submit button

---

### Disabled State

```css
a.disabled {
  cursor: default;
  -moz-opacity: .25;
  opacity: .25;
}
```

**Purpose:** Visual feedback for disabled tiles
- **Opacity:** 25% opacity (75% transparent)
- **Cursor:** Default cursor (not clickable)
- **Usage:** Applied to used letter tiles and disabled submit button

---

## 🔢 Fifteen Puzzle Styles

**File:** `number-game/css/puzzle.css`

### Global Styles

```css
body {
  background: #097c99 url('../images/bg.png');
  margin: 0;
  text-align: center;
}
```

**Purpose:** Blue background with texture image

---

### Main Container

```css
#puzzle {
  margin: 114px auto 0 auto;
  width: 595px;
}
```

**Purpose:** Centers game elements with top margin
- **Width:** 595px (logo + grid)
- **Top Margin:** 114px spacing from top

---

### Logo

```css
#logo {
  background: url('../images/logotype.png') no-repeat;
  float: left;
  width: 251px;
  height: 0;
  padding: 188px 0 0 0;
  overflow: hidden;
}
```

**Purpose:** Game logo on left side
- **Technique:** Image replacement (same as Woggle)
- **Float:** Left-floated to allow grid on right

---

### Puzzle Grid

```css
#puzzleGrid {
  background: url('../images/bgGrid.png');
  float: right;
  width: 280px;
  height: 280px;
  padding: 26px;
}

#puzzleGrid.win {
  background: url('../images/bgGridWin.png');
}
```

**Purpose:** Container for the 4×4 tile grid
- **Normal State:** Standard grid background
- **Win State:** Victory background when puzzle solved
- **Float:** Right-floated next to logo
- **Padding:** 26px around the grid for border effect

**Grid Dimensions:**
- Inner grid: 280×280px (4×69 + borders)
- With padding: 332×332px total

---

### Grid Table

```css
#puzzleGrid table {
  width: 276px;
}

#puzzleGrid td img {
  padding: 0;
  margin: 0;
}
```

**Purpose:** Table layout for grid cells
- **Cell Size:** Each tile is 69×69px
- **No Spacing:** Removes default padding/margin from images

**Cell Layout:**
```
4×4 table = 16 cells
Each cell: <td><img src="XX.png" /></td>
Total: 276×276px (4×69)
```

---

## 🎨 Color Palette

### Woggle Word Puzzle
```
Background:     #cdbdae  (Light tan/beige)
Text:           #000000  (Black)
Hover Text:     #fa4b00  (Orange)
Hover BG:       #000000  (Black)
```

### Fifteen Puzzle
```
Background:     #097c99  (Teal blue)
```

### Index Page
```
Gradient:       #667eea → #764ba2  (Purple gradient)
Text:           #ffffff  (White)
Card BG:        #ffffff  (White)
Card Text:      #333333  (Dark gray)
Accent:         #666666  (Gray)
```

---

## 📐 Layout Techniques Used

### 1. **Absolute Positioning**
Used extensively in Woggle for precise element placement within the container.

**Advantages:**
- Pixel-perfect positioning
- Independent of document flow

**Disadvantages:**
- Not responsive
- Fixed dimensions required

### 2. **CSS Sprites**
Letter tiles use a single sprite sheet (`tiles.png`) with `background-position`.

**Advantages:**
- One HTTP request instead of 26
- Faster page load
- Easier to manage

**Calculation:**
```
For letter in row R, column C:
  x = -(C × 80)px
  y = -(R × 80)px
```

### 3. **Image Replacement**
Logos use padding-top technique to show background images.

**Technique:**
```css
.logo {
  height: 0;
  padding-top: [image-height];
  overflow: hidden;
  background: url('logo.png');
}
```

### 4. **Float Layout**
Fifteen puzzle uses floats for side-by-side layout.

**Structure:**
```
[Logo - Float Left] [Grid - Float Right]
```

---

## 🔧 Browser Compatibility

### Opacity Support
```css
-moz-opacity: .25;    /* Firefox 0.9-3.5 */
opacity: .25;         /* Modern browsers */
/* filter: alpha(opacity=25); */ /* IE 5-8 (commented out) */
```

### CSS3 Features Used (Index Page)
- `linear-gradient()` - Background gradients
- `border-radius` - Rounded corners
- `box-shadow` - Drop shadows
- `transition` - Hover animations

**Fallback:** Older browsers get solid colors instead of gradients.

---

## 📱 Responsive Design

**Current Status:** Fixed-width layouts (not responsive)

**Improvements for Responsive:**
1. Use percentages instead of fixed px
2. Add media queries for mobile
3. Replace absolute positioning with flexbox/grid
4. Scale images with `max-width: 100%`
5. Adjust font sizes with viewport units

**Example Mobile Query:**
```css
@media (max-width: 768px) {
  #background {
    width: 100%;
    height: auto;
  }
  
  #letterbox {
    width: 90%;
    height: auto;
  }
}
```

---

## 🎯 Performance Optimization

### Current Optimizations
1. ✅ Sprite sheets (1 image vs 26)
2. ✅ No inline styles
3. ✅ Minimal CSS file size

### Potential Improvements
1. Minify CSS files
2. Use CSS variables for repeated values
3. Combine similar rules
4. Use CSS Grid for layouts
5. Implement critical CSS

---

## 🛠️ Maintenance Tips

### Adding New Letter Tiles
1. Update `tiles.png` sprite sheet
2. Add new letter class in CSS:
   ```css
   #letterbox a.l{letter} { background-position: {x}px {y}px; }
   ```
3. Update `frequencyTable` in `woggle.js`

### Changing Grid Size
1. Update container dimensions
2. Recalculate tile positions
3. Update sprite sheet if needed
4. Modify JavaScript grid logic

### Customizing Colors
All colors are hardcoded. Consider using CSS variables:
```css
:root {
  --primary-color: #fa4b00;
  --bg-color: #cdbdae;
  --text-color: #000;
}

body { background: var(--bg-color); }
```

---

**Last Updated:** 2025-10-29
**Maintained by:** Webville Puzzles Team

