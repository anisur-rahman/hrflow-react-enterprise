/*
 * main.jsx — the entry point of HRFlow Enterprise.
 *
 * Why this file exists:
 * - It is the first JavaScript file that runs. index.html loads it with
 *   <script type="module" src="/src/main.jsx">.
 * - Its only job is to start React: find the empty <div id="root"> in
 *   index.html and render the App component inside it.
 * - It runs once, when the page loads. All the UI lives in App and the
 *   components App uses, not here.
 * - Later in the course, app-wide setup goes here too, such as the Redux
 *   store provider, the TanStack Query client, and the router.
 *
 * Vue comparison: this is like main.js in Vue, where you write
 * createApp(App).mount('#app').
 */

// Import StrictMode from React. It is a wrapper that adds extra checks in
// development only (it does nothing in the production build).
import { StrictMode } from 'react';
// Import createRoot from react-dom. React itself describes the UI;
// react-dom is the package that puts that UI into a real browser page.
import { createRoot } from 'react-dom/client';
// Import the global stylesheet. Vite sees this import and adds the CSS to the page.
import './index.css';
// Import the App component (the default export of App.jsx).
import App from './App.jsx';

// 1. document.getElementById('root') finds <div id="root"></div> in index.html.
// 2. createRoot(...) turns that div into a React root that React manages.
// 3. .render(...) draws the given JSX inside it and keeps it up to date.
createRoot(document.getElementById('root')).render(
  // StrictMode wraps the whole app so its checks apply to every component.
  // In development it renders components twice to catch bugs, so seeing
  // console.log output twice is expected.
  <StrictMode>
    {/* Render the root component. Everything you see on screen comes from App. */}
    <App />
  </StrictMode>
); // End of render: the app is now running in the browser.
