"use strict";

/**
 * Get an element by id within an optional DOM scope.
 *
 * @param {string} selector - Element id.
 * @param {Document} [scope=document] - Document to search within.
 * @returns {HTMLElement|null} The matched element or null if not found.
 */
export function getElement(selector, scope = document) {
  return scope.getElementById(selector);
}

/**
 * Select the first element matching a CSS selector within an optional DOM scope.
 *
 * @param {string} selector - CSS selector string.
 * @param {Document|Element} [scope=document] - Document/Element to search within.
 * @returns {Element|null} The first matching element, or null if not found.
 */
export function select(selector, scope = document) {
  return scope.querySelector(selector);
}


/**
 * Attach an event listener to an element.
 *
 * @param {string} event - Event type to listen for (e.g., 'click').
 * @param {EventTarget} selector - Target to attach the listener to.
 * @param {(ev: Event) => void} callback - Listener callback function.
 * @returns {void}
 */
export function listen(event, selector, callback) {
  return selector.addEventListener(event, callback);
}