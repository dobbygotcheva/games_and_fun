<?php
/**
 * =============================================================================
 * LOOKUP-WORD.PHP - Word Validation API
 * =============================================================================
 * Validates words submitted from the Woggle puzzle game and calculates scores.
 * 
 * ENDPOINT: GET /lookup-word.php?word={word}
 * 
 * REQUEST PARAMETERS:
 *   - word (string, required): The word to validate
 * 
 * RESPONSE:
 *   - Integer score (e.g., "5", "12") if word is valid
 *   - "-1" if word is not in dictionary
 * 
 * SCORING RULES:
 *   - Vowels (a, e, i, o, u): 1 point each
 *   - Consonants: 2 points each
 * 
 * EXAMPLES:
 *   Request:  ?word=hello
 *   Response: "8" (h=2, e=1, l=2, l=2, o=1)
 * 
 *   Request:  ?word=xyz
 *   Response: "-1" (not in dictionary)
 * 
 * DEPENDENCIES:
 *   - dictionary.php: Contains $words array with ~81,550 English words
 * 
 * PHP VERSION: 5.4+
 * =============================================================================
 */

// Get the word from the request and normalize to lowercase
$word = strtolower($_REQUEST['word']);

// ===== WORD VALIDATION =====
// Check dictionary to see if this is a real word
// dictionary.php expects $_REQUEST['word'] to be set
$_REQUEST['word'] = $word;

// Capture the output from dictionary.php using output buffering
// This prevents dictionary.php from echoing directly to the response
ob_start();
include('dictionary.php');
$dictionaryResponse = ob_get_clean();

// If word not found in dictionary, return -1 (invalid)
if ($dictionaryResponse != "matches") {
  echo "-1";
  return;
}

// ===== SCORE CALCULATION =====
// Define vowels for scoring logic
$vowels = array('a', 'e', 'i', 'o', 'u');

// Calculate score based on letter types
$score = 0;
for ($i=0; $i<strlen($word); $i++) {
  if (in_array($word[$i], $vowels))
    $score += 1;  // Vowels worth 1 point
  else
    $score += 2;  // Consonants worth 2 points
}

// Return the calculated score
echo $score;

?>
