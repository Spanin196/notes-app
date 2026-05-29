# Notes App

A Google Keep-style note-taking app that runs entirely in the browser.

## Stack
- Plain HTML, CSS, JavaScript (no framework)
- Data stored in `localStorage`
- No build step — open `index.html` directly in a browser
- Deployed to GitHub Pages

## Running the app
Open `index.html` in Chrome. No server needed.

## Project structure
- `index.html` — markup and app shell
- `style.css` — all styles
- `app.js` — all logic (CRUD, localStorage, UI interactions)

## Conventions
- One file per concern: `index.html`, `style.css`, `app.js`
- Don't add any external libraries or packages without asking me first
- Don't add any new pages — everything stays on one screen
- Use `localStorage` with a single key (e.g. `"notes"`) storing a JSON array of note objects
- Note objects should carry at minimum: `id`, `title`, `body`, `color`, `createdAt`, `updatedAt`
- Generate IDs with `Date.now()` or `crypto.randomUUID()` — no external UUID libraries
- Keep JS in vanilla ES2020+ (no transpilation); use `const`/`let`, arrow functions, template literals

## Features
- Create, edit, and delete notes
- Color-label notes
- Notes persist across page reloads via `localStorage`
- Masonry/grid card layout (similar to Google Keep)

## Deployment
- Hosted on GitHub Pages from the `main` branch root
- No build step required — push HTML/CSS/JS directly
- All asset paths must be relative (no absolute `/` paths) so the app works from a subdirectory URL

## Do not
- Add any npm dependencies
- Use `eval()`
- Add a backend or any server-side code
- Use `document.write()`
- Store sensitive data — `localStorage` is not secure
