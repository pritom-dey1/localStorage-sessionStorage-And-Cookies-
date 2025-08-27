// ======================================
// JavaScript: localStorage, sessionStorage & Cookies
// ======================================


// 1. localStorage
// Definition: localStorage stores data with no expiration date. Data persists even after closing the browser.

console.log("===== localStorage Example =====");

// Set item
localStorage.setItem("username", "pritom");

// Get item
let nameFromLocal = localStorage.getItem("username");
console.log("From localStorage:", nameFromLocal);

// Remove item
// localStorage.removeItem("username");

// Clear all items
// localStorage.clear();


// 2. sessionStorage
// Definition: sessionStorage stores data for one session (until the browser/tab is closed).

console.log("===== sessionStorage Example =====");

// Set item
sessionStorage.setItem("sessionID", "12345");

// Get item
let sessionValue = sessionStorage.getItem("sessionID");
console.log("From sessionStorage:", sessionValue);

// Remove item
// sessionStorage.removeItem("sessionID");

// Clear all items
// sessionStorage.clear();


// 3. Cookies
// Definition: Cookies are small pieces of data stored in the browser with optional expiration. They can be used for session management, preferences, or tracking.

console.log("===== Cookies Example =====");

// Function to set a cookie
function setCookie(name, value, days) {
  let expires = "";
  if (days) {
    let date = new Date();
    date.setTime(date.getTime() + days*24*60*60*1000);
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + value + expires + "; path=/";
}

// Function to get a cookie
function getCookie(name) {
  let nameEQ = name + "=";
  let ca = document.cookie.split(';');
  for(let i=0;i<ca.length;i++) {
    let c = ca[i];
    while (c.charAt(0)==' ') c = c.substring(1,c.length);
    if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
  }
  return null;
}

// Function to delete a cookie
function eraseCookie(name) {   
  document.cookie = name+'=; Max-Age=-99999999;';  
}

// Set a cookie
setCookie("user", "pritom", 7);

// Get a cookie
console.log("From cookies:", getCookie("user"));

// Delete a cookie
// eraseCookie("user");


// ======================================
// Summary:
// localStorage   → Persistent, no expiration
// sessionStorage → Session-based, deleted when tab/browser closed
// Cookies        → Small data with optional expiration, sent with HTTP requests
// ======================================
