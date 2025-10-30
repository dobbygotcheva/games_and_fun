/**
 * =============================================================================
 * WOGGLE.JS - Word Puzzle Game Logic
 * =============================================================================
 * Main game logic for the Woggle word puzzle game. Players click letter tiles
 * to form words, which are validated against a dictionary via AJAX.
 * 
 * Game Flow:
 * 1. Random letters are generated on a 4x4 grid
 * 2. Player clicks tiles to build a word
 * 3. Player submits the word for validation
 * 4. PHP backend validates and returns score
 * 5. Valid words are added to the word list and score is updated
 * 
 * Dependencies: utils.js (for createRequest function)
 * Backend: lookup-word.php (word validation API)
 * =============================================================================
 */

// Initialize the game when the page loads
window.onload = initPage;

/**
 * Letter frequency table based on English language usage.
 * More common letters appear more frequently in the array.
 * 
 * Letter distribution (approximate):
 * - Vowels: a(8), e(12), i(7), o(8), u(2)
 * - Common consonants: t(3), n(6), s(8), r(6), h(6)
 * - Less common: j(1), k(1), q(6), x(1), z(1)
 * 
 * Total: 100 letters for random selection
 */
var frequencyTable = new Array(
  "a", "a", "a", "a", "a", "a", "a", "a", "b", "c", "c", "c", "d", "d", "d",
  "e", "e", "e", "e", "e", "e", "e", "e", "e", "e", "e", "e", "f", "f", "g",
  "g", "h", "h", "h", "h", "h", "h", "i", "i", "i", "i", "i", "i", "i", "j",
  "k", "l", "l", "l", "l", "m", "m", "n", "n", "n", "n", "n", "n", "o", "o",
  "o", "o", "o", "o", "o", "o", "p", "p", "q", "q", "q", "q", "q", "q", "r",
  "r", "r", "r", "r", "r", "s", "s", "s", "s", "s", "s", "s", "s", "t", "t",
  "t", "u", "u", "v", "v", "w", "x", "y", "z");

/**
 * Initializes the game page and sets up initial state.
 * 
 * Called automatically when window.onload fires. Sets up:
 * - Randomizes all letter tiles
 * - Configures the submit button with initial disabled state
 * 
 * @function initPage
 * @returns {void}
 */
function initPage() {
  randomizeTiles();
  
  // Get the submit button anchor element
  var submitDiv = document.getElementById("submit");
  var a = submitDiv.firstChild;
  
  // Skip text nodes to find the actual anchor element
  while (a.nodeName == "#text") {
    a = a.nextSibling;
  }
  
  // Set initial submit handler (prompts user to click tiles first)
  a.onclick = function() { 
    alert("Please click tiles to add letters and create a word."); 
  };
}

/**
 * Assigns random letters to all tiles in the game grid.
 * 
 * Process:
 * 1. Gets all anchor elements from the letterbox div
 * 2. For each tile, selects a random letter from frequencyTable
 * 3. Adds the letter as a CSS class (e.g., "la" for 'a')
 * 4. Attaches the addLetter click handler to each tile
 * 
 * The CSS class determines which letter background image to display.
 * 
 * @function randomizeTiles
 * @returns {void}
 */
function randomizeTiles() {
  var tiles = document.getElementById("letterbox").getElementsByTagName("a");
  
  for (i = 0; i < tiles.length; i++) {
    // Get random index (0-99) for frequency table
    var index = Math.floor(Math.random() * 100);
    var letter = frequencyTable[index];
    
    // Add letter class (e.g., "tile t11 la")
    tiles[i].className = tiles[i].className + ' l' + letter;
    
    // Attach click handler
    tiles[i].onclick = addLetter;
  }
}

/**
 * Handles clicking a letter tile to add it to the current word.
 * 
 * Process:
 * 1. Extracts the letter from the tile's CSS class
 * 2. If this is the first letter, creates a new paragraph element
 * 3. If adding to existing word, appends to the current text
 * 4. Disables the clicked tile (adds "disabled" class)
 * 5. Enables the submit button (first letter only)
 * 
 * Note: "this" refers to the clicked tile element
 * 
 * @function addLetter
 * @this {HTMLAnchorElement} - The clicked tile element
 * @returns {void}
 */
function addLetter() {
  // Extract letter from CSS class (e.g., "tile t11 la" -> "a")
  var tileClasses = this.className.split(" ");
  var letterClass = tileClasses[2];  // Gets "la", "lb", etc.
  var tileLetter = letterClass.substring(1,2);  // Extracts just the letter

  var currentWordDiv = document.getElementById("currentWord");
  
  if (currentWordDiv.childNodes.length == 0) {
    // First letter - create new paragraph element
    var p = document.createElement("p");
    currentWordDiv.appendChild(p);
    var letterText = document.createTextNode(tileLetter);
    p.appendChild(letterText);
    
    // Enable the submit button now that we have a letter
    var submitDiv = document.getElementById("submit");
    var a = submitDiv.firstChild;
    while (a.nodeName == "#text") { 
      a = a.nextSibling;
    }
    a.onclick = submitWord;
  } else {
    // Adding to existing word - append letter to text node
    var p = currentWordDiv.firstChild;
    var letterText = p.firstChild;
    letterText.nodeValue += tileLetter;
  }

  // Disable this tile so it can't be clicked again
  this.className += " disabled";
  this.onclick = "";
}

/**
 * Submits the current word for validation via AJAX.
 * 
 * Process:
 * 1. Creates AJAX request object
 * 2. Gets the current word from the DOM
 * 3. Sends GET request to lookup-word.php
 * 4. Handles response:
 *    - If invalid (returns -1): Shows error alert
 *    - If valid: Adds word to list, updates score
 * 5. Clears current word and re-enables all tiles
 * 6. Resets submit button to initial state
 * 
 * API Endpoint: lookup-word.php?word={userWord}
 * Response: score (number) or -1 (invalid word)
 * 
 * @function submitWord
 * @returns {void}
 */
function submitWord() {
  // Create AJAX request object
  var request = createRequest();
  if (request == null) {
    alert ("Unable to create request object.");
    return;
  }
  
  // Get the word the user has built
  var currentWordDiv = document.getElementById("currentWord");
  var userWord = currentWordDiv.firstChild.firstChild.nodeValue;
  
  // Build API URL and log for debugging
  var url = "lookup-word.php?word=" + escape(userWord);
  console.log(url)
  
  // Configure and send AJAX request
  request.open("GET", url, true);
  request.onreadystatechange = function() {
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText == -1) {
        // Invalid word
        alert("You have entered an invalid word. Try again!");
      } else {
        // Valid word - add to word list
        var wordListDiv = document.getElementById("wordList");
        var p = document.createElement("p");
        var newWord = document.createTextNode(userWord);
        p.appendChild(newWord);
        wordListDiv.appendChild(p);

        // Update score
        var scoreDiv = document.getElementById("score");
        var scoreNode = scoreDiv.firstChild;
        var scoreText = scoreNode.nodeValue;  // "Score: 0"
        var pieces = scoreText.split(" ");
        var currentScore = parseInt(pieces[1]);
        currentScore += parseInt(request.responseText);  // Add points for this word
        scoreNode.nodeValue = "Score: " + currentScore;
      }
      
      // Clear current word display
      var currentWordP = currentWordDiv.firstChild;
      currentWordDiv.removeChild(currentWordP);
      
      // Re-enable all tiles for next word
      enableAllTiles();
      
      // Reset submit button to initial (disabled) state
      var submitDiv = document.getElementById("submit");
      var a = submitDiv.firstChild;
      while (a.nodeName == "#text") {
        a = a.nextSibling;
      }                                    
      a.onclick = function() {                                  
        alert("Please click tiles to add letters and create a word.");
      };
    }
  };
  request.send(null);
}

/**
 * Re-enables all tiles after a word has been submitted.
 * 
 * Process:
 * 1. Gets all tile elements from the letterbox
 * 2. For each disabled tile (has 4 classes including "disabled"):
 *    - Removes the "disabled" class
 *    - Re-attaches the addLetter click handler
 * 
 * Class structure:
 * - Active tile: "tile t11 la" (3 classes)
 * - Disabled tile: "tile t11 la disabled" (4 classes)
 * 
 * @function enableAllTiles
 * @returns {void}
 */
function enableAllTiles() {
  tiles = document.getElementById("letterbox").getElementsByTagName("a");
  
  for (i=0; i<tiles.length; i++) {
    var tileClasses = tiles[i].className.split(" ");
    
    // Check if tile has "disabled" class (4 classes total)
    if (tileClasses.length == 4) {
      // Remove "disabled" by reconstructing className with only first 3 classes
      var newClass = 
        tileClasses[0] + " " + tileClasses[1] + " " + tileClasses[2];
      tiles[i].className = newClass;
      
      // Re-attach click handler
      tiles[i].onclick = addLetter;
    }
  }
}
