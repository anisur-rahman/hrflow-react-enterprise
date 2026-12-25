/*
 * eslint.config.js — rules for ESLint, the tool that checks code for mistakes.
 *
 * Why this file exists:
 * - `npm run lint` runs ESLint, which reads this file to know which files to
 *   check and which rules to apply. VS Code's ESLint extension also uses it
 *   to underline problems while you type.
 * - ESLint finds bugs before the code runs: unused variables, undefined
 *   names, broken React hook rules, missing exports, and more. (It caught the
 *   missing `export default App` earlier in Lesson 01.)
 * - This uses the "flat config" format: one exported array of config objects.
 *
 * Vue comparison: a Vue project uses eslint-plugin-vue; here we use React
 * plugins instead. The idea is the same.
 */

// Recommended core JavaScript rules (e.g. no unused variables, no undefined names).
import js from '@eslint/js'
// Lists of known global variables (like window and document in the browser).
import globals from 'globals'
// Rules that enforce React's Rules of Hooks (e.g. never call useState inside an if).
import reactHooks from 'eslint-plugin-react-hooks'
// Rules that keep Vite's Fast Refresh working (files should export components only).
import reactRefresh from 'eslint-plugin-react-refresh'
// Helpers for building the config: defineConfig (autocomplete) and globalIgnores.
import { defineConfig, globalIgnores } from 'eslint/config'

// Export the configuration so ESLint can read it.
export default defineConfig([
  // Never lint the dist/ folder; it holds generated build output, not our code.
  globalIgnores(['dist']),
  // One config object: the rules for our source files.
  {
    // Apply these rules to every .js and .jsx file in the project.
    files: ['**/*.{js,jsx}'],
    // Start from these ready-made rule sets (later ones can override earlier ones).
    extends: [
      // ESLint's recommended JavaScript rules.
      js.configs.recommended,
      // The recommended React Hooks rules.
      reactHooks.configs.flat.recommended,
      // The Fast Refresh rules tuned for Vite.
      reactRefresh.configs.vite,
    ],
    // Tell ESLint what kind of code it is reading.
    languageOptions: {
      // The code runs in a browser, so window, document, etc. are allowed.
      globals: globals.browser,
      // Enable JSX syntax so ESLint can read <App /> without errors.
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  }, // End of the source-file config.
]) // End of the ESLint configuration.
