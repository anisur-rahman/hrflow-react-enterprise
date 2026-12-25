/*
 * vite.config.js — settings for Vite, the development server and build tool.
 *
 * Why this file exists:
 * - Vite reads this file every time you run `npm run dev`, `npm run build`
 *   or `npm run preview`.
 * - Vite understands plain JavaScript and CSS on its own, but not JSX.
 *   The React plugin added here teaches it to convert JSX into JavaScript
 *   and enables Fast Refresh (the page updates instantly when you save,
 *   without losing component state).
 * - Later in the course this file will hold more settings, such as path
 *   aliases (`@/components/...`), a proxy to the FastAPI backend, and
 *   Vitest test settings.
 *
 * Vue comparison: identical to a Vue + Vite project, except that one uses
 * the @vitejs/plugin-vue plugin instead.
 */

// Import the official React plugin for Vite (handles JSX and Fast Refresh).
import react from '@vitejs/plugin-react'
// Import defineConfig, a helper that gives editor autocomplete for Vite options.
import { defineConfig } from 'vite'

// Full list of options: https://vite.dev/config/
// Export the configuration as the default export so Vite can read it.
export default defineConfig({
  // plugins: a list of plugins that extend Vite. react() turns on React support.
  plugins: [react()],
}) // End of the Vite configuration.
