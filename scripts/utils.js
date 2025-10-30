/**
 * =============================================================================
 * UTILS.JS - Shared Utility Functions
 * =============================================================================
 * Contains cross-browser compatible utility functions for AJAX requests,
 * event handling, and DOM manipulation.
 * 
 * Used by: woggle.js
 * Dependencies: None
 * =============================================================================
 */

/**
 * Creates an XMLHttpRequest object with cross-browser compatibility.
 * 
 * This function handles the creation of AJAX request objects for:
 * - Modern browsers (XMLHttpRequest)
 * - Legacy Internet Explorer (ActiveXObject "Msxml2.XMLHTTP")
 * - Older IE versions (ActiveXObject "Microsoft.XMLHTTP")
 * 
 * @returns {XMLHttpRequest|ActiveXObject|null} - Request object or null if creation fails
 * 
 * @example
 * var request = createRequest();
 * if (request != null) {
 *   request.open("GET", "api/data.php", true);
 *   request.send(null);
 * }
 */
function createRequest() {
  try {
    // Try modern browsers first
    request = new XMLHttpRequest();
  } catch (tryMS) {
    try {
      // Try newer IE versions
      request = new ActiveXObject("Msxml2.XMLHTTP");
    } catch (otherMS) {
      try {
        // Try older IE versions
        request = new ActiveXObject("Microsoft.XMLHTTP");
      } catch (failed) {
        // All attempts failed
        request = null;
      }
    }
  }	
  return request;
}


/**
 * Gets the DOM element that triggered an event with cross-browser compatibility.
 * 
 * Different browsers use different properties to identify the event source:
 * - Modern browsers: event.target (DOM Level 2)
 * - IE 7+: event.srcElement
 * - Older IE: window.event.srcElement
 * 
 * @param {Event} e - The event object (may be undefined in older IE)
 * @returns {Element} - The DOM element that triggered the event
 * 
 * @example
 * element.onclick = function(e) {
 *   var clickedElement = getActivatedObject(e);
 *   console.log(clickedElement.id);
 * };
 */
function getActivatedObject(e) {
  var obj;
  if (!e) {
    // Early version of IE - event is in window.event
    obj = window.event.srcElement;
  } else if (e.srcElement) {
    // IE 7 or later - uses srcElement
    obj = e.srcElement;
  } else {
    // DOM Level 2 browser - uses target
    obj = e.target;
  }
  return obj;
}

/**
 * Attaches an event handler to an element with cross-browser compatibility.
 * 
 * Handles event attachment for:
 * - Modern browsers: addEventListener (DOM Level 2)
 * - Older IE: attachEvent (proprietary method)
 * 
 * @param {Element} obj - The DOM element to attach the event to
 * @param {string} eventName - The name of the event (without "on" prefix, e.g., "click")
 * @param {Function} handler - The function to execute when the event fires
 * 
 * @example
 * var button = document.getElementById("myButton");
 * addEventHandler(button, "click", function() {
 *   alert("Button clicked!");
 * });
 */
function addEventHandler(obj, eventName, handler) {
  if (document.attachEvent) {
    // IE method - requires "on" prefix
    obj.attachEvent("on" + eventName, handler);
  } else if (document.addEventListener) {
    // Standard DOM method - no "on" prefix needed
    obj.addEventListener(eventName, handler, false);
  }
}
