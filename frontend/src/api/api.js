// ============================================================
// api.js — HTTP Helper for TaskTrackr
// ============================================================
//
// LEARN: Instead of using the axios library, we use the browser's
// built-in fetch() function to talk to our backend server.
//
// This file creates a simple helper called apiFetch() that:
//   1. Builds the correct URL (localhost in development)
//   2. Sets the Content-Type header to JSON
//   3. Sends the request and parses the response
//   4. Throws an error if the server returns a failure (4xx / 5xx)
//
// All components in the app import and use apiFetch() instead
// of writing the same fetch() logic everywhere.
// ============================================================

// Figure out the backend base URL.
// On localhost: http://localhost:8080/api
// On a network (e.g. phone on same WiFi): http://192.168.x.x:8080/api
function getBaseURL() {
  const hostname = window.location.hostname;
  if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
    return `http://${hostname}:8080/api`;
  }
  return 'http://localhost:8080/api';
}

// LEARN: This is a regular JavaScript async function.
// async/await makes asynchronous code (like network requests) read
// like normal, top-to-bottom code.
//
// Parameters:
//   path    — e.g. '/auth/login' or '/tasks'
//   options — fetch options like { method: 'POST', body: JSON.stringify({...}) }
export async function apiFetch(path, options = {}) {
  const url = `${getBaseURL()}${path}`;

  // Set default headers. We always send/receive JSON.
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,         // Allow caller to add/override headers
    },
    ...options,                    // Spread in method, body, etc.
  };

  // LEARN: await pauses here until the server responds
  const response = await fetch(url, config);

  // LEARN: Parse the JSON response body
  const data = await response.json();

  // LEARN: fetch() does NOT throw on 4xx/5xx — we must check manually
  if (!response.ok) {
    // Throw an Error with the server's message so callers can catch it
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}
