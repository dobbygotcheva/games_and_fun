/**
 * =============================================================================
 * FIFTEEN.JS - Fifteen Puzzle Game Logic
 * =============================================================================
 * Classic sliding puzzle game where players arrange 15 numbered tiles in order.
 * 
 * Game Rules:
 * - 4x4 grid with tiles numbered 1-15 and one empty space
 * - Click tiles adjacent to empty space to slide them
 * - Goal: Arrange tiles in order (1-15) with empty space at bottom-right
 * 
 * Technical Implementation:
 * - Uses a table (td elements) for the grid
 * - Each cell contains an img element
 * - Tiles swap by swapping img elements between cells
 * - Win detection by checking image src order
 * 
 * Dependencies: None
 * =============================================================================
 */

// Initialize the game when the page loads
window.onload = initPage;

/**
 * Initializes the puzzle game by attaching click handlers to all cells.
 * 
 * Called automatically when window.onload fires. Sets up:
 * - Click handlers on all table cells (td elements)
 * - Each cell can be clicked to attempt a tile move
 * 
 * @function initPage
 * @returns {void}
 */
function initPage() {
  var table = document.getElementById("puzzleGrid"); 
  var cells = table.getElementsByTagName("td");
  
  // Attach click handler to every cell in the grid
  for (var i=0; i<cells.length; i++) {
    var cell = cells[i];
    cell.onclick = tileClick;
  }
}

/**
 * Handles clicking on a tile to attempt a move.
 * 
 * Process:
 * 1. Checks if the clicked cell is empty (invalid move)
 * 2. Gets the row and column from cell ID (e.g., "cell23" = row 2, col 3)
 * 3. Checks all 4 adjacent cells (up, down, left, right)
 * 4. If an adjacent cell is empty, swaps the tiles
 * 5. If no adjacent empty cell, shows error message
 * 
 * Cell ID format: "cellRC" where R=row (1-4), C=column (1-4)
 * 
 * Note: "this" refers to the clicked cell element
 * 
 * @function tileClick
 * @this {HTMLTableCellElement} - The clicked cell
 * @returns {void}
 */
function tileClick() {
  if (cellIsEmpty(this)) {
    // User clicked on an empty cell - not allowed
    alert("Please click on a numbered tile.");
    return;
  }

  // Extract row and column from ID (e.g., "cell23" -> row=2, col=3)
  var currentRow = this.id.charAt(4);
  var currentCol = this.id.charAt(5);

  // Check above (if not in top row)
  if (currentRow > 1) {
    var testRow = Number(currentRow) - 1;
    var testCellId = "cell" + testRow + currentCol;
    var testCell = document.getElementById(testCellId);
    if (cellIsEmpty(testCell)) {
      swapTiles(this, testCell);
      return;
    }
  }

  // Check below (if not in bottom row)
  if (currentRow < 4) {
    var testRow = Number(currentRow) + 1;
    var testCellId = "cell" + testRow + currentCol;
    var testCell = document.getElementById(testCellId);
    if (cellIsEmpty(testCell)) {
      swapTiles(this, testCell);
      return;
    }
  }

  // Check to the left (if not in leftmost column)
  if (currentCol > 1) {
    var testCol = Number(currentCol) - 1;
    var testCellId = "cell" + currentRow + testCol;
    var testCell = document.getElementById(testCellId);
    if (cellIsEmpty(testCell)) {
      swapTiles(this, testCell);
      return;
    }			
  }

  // Check to the right (if not in rightmost column)
  if (currentCol < 4) {
    var testCol = Number(currentCol) + 1;
    var testCellId = "cell" + currentRow + testCol;
    var testCell = document.getElementById(testCellId);
    if (cellIsEmpty(testCell)) {
      swapTiles(this, testCell);
      return;
    }
  }

  // No adjacent empty cell found - invalid move
  alert("Please click a tile next to an empty cell.");
}

/**
 * Checks if a cell contains the empty tile.
 * 
 * Process:
 * 1. Gets the img element from the cell
 * 2. Skips any text nodes to find the actual image
 * 3. Checks if the image's alt attribute is "empty"
 * 
 * @param {HTMLTableCellElement} cell - The cell to check
 * @returns {boolean} - True if cell contains empty tile, false otherwise
 */
function cellIsEmpty(cell) {
  var image = cell.firstChild;
  
  // Skip text nodes to find the img element
  while (image.nodeName == "#text") { 
    image = image.nextSibling; 
  }
  
  // Check alt attribute to determine if it's the empty tile
  if (image.alt == "empty")
    return true; 
  else 
    return false; 
}

/**
 * Swaps the images between two cells (the clicked tile and empty space).
 * 
 * Process:
 * 1. Gets img elements from both cells
 * 2. Uses appendChild to move images between cells
 *    (appendChild automatically removes from previous parent)
 * 3. Checks if puzzle is complete after swap
 * 4. Calls win() if puzzle is solved
 * 
 * @param {HTMLTableCellElement} selectedCell - The cell with the numbered tile
 * @param {HTMLTableCellElement} destinationCell - The cell with the empty tile
 * @returns {void}
 */
function swapTiles(selectedCell, destinationCell) {
  // Get the img element from the selected (numbered) cell
  selectedImage = selectedCell.firstChild;
  while (selectedImage.nodeName == "#text") {
    selectedImage = selectedImage.nextSibling;
  }
  
  // Get the img element from the destination (empty) cell
  destinationImage = destinationCell.firstChild;
  while (destinationImage.nodeName == "#text") {
    destinationImage = destinationImage.nextSibling;
  }

  // Swap images between cells
  // appendChild automatically removes element from its current parent
  selectedCell.appendChild(destinationImage);
  destinationCell.appendChild(selectedImage);

  // Check if this move completed the puzzle
  if (puzzleIsComplete()) {
    win();
  }
}

/**
 * Checks if the puzzle has been solved (all tiles in correct order).
 * 
 * Algorithm:
 * 1. Gets all img elements in order (left-to-right, top-to-bottom)
 * 2. Extracts tile number from each image src (e.g., "01.png" -> "01")
 * 3. Builds a hash string of all numbers
 * 4. Compares hash to winning pattern: "010203040506070809101112131415"
 * 
 * Image naming: 01.png, 02.png, ..., 15.png, empty.png
 * The substr(-6,2) extracts 2 chars starting 6 chars from end:
 * - "images/01.png" -> "01"
 * - "images/empty.png" -> "ty" (skipped)
 * 
 * @function puzzleIsComplete
 * @returns {boolean} - True if puzzle is solved, false otherwise
 */
function puzzleIsComplete() {
  var tiles = document.getElementById("puzzleGrid").getElementsByTagName("img");
  var hash = "";
  
  // Build hash string from tile order
  for (var x = 0; x < tiles.length; x++) {
    // Extract number from image filename
    var num = tiles[x].src.substr(-6,2);
    
    // Skip empty tile (ends in "ty" from "empty.png")
    if (num != "ty")
      hash += num;
  }
  
  // Check if tiles are in winning order
  if (hash == "010203040506070809101112131415") 
    return true; 

  return false;
}

/**
 * Handles the win condition by adding a CSS class to show victory state.
 * 
 * The 'win' CSS class typically:
 * - Changes the background color/image
 * - Adds visual effects to celebrate the win
 * - Indicates to the player they've solved the puzzle
 * 
 * @function win
 * @returns {void}
 */
function win() {
  document.getElementById('puzzleGrid').className = 'win';
}


