# Lesson 01 — Introduction to React, Vite and JSX

## Goal

Create the HRFlow project with Vite and render the first static HR dashboard screen.

## What we built

A single `App` component that shows the HRFlow title and one employee's information.

```jsx
function App() {
  return (
    <div>
      <h1>HRFlow Enterprise</h1>
      <h2>Human Resources Management System</h2>
      ...
    </div>
  );
}

export default App;
```

## Key concepts

### What is React?

React is a JavaScript library for building user interfaces out of **components**: functions that return a description of the UI. React compares each new description with the previous one and updates only the parts of the real DOM that changed.

### What is Vite?

Vite is the development server and build tool. In development it serves source files as native ES modules with fast Hot Module Replacement (HMR). For production, `npm run build` bundles and minifies everything into `dist/`.

### How the app starts

1. The browser loads `index.html`, which contains `<div id="root"></div>` and a `<script type="module" src="/src/main.jsx">`.
2. `main.jsx` calls `createRoot(document.getElementById('root'))` and renders `<App />` into it.
3. `App` returns JSX, which React turns into DOM elements.

### JSX

JSX is HTML-like syntax inside JavaScript. It compiles to function calls (`jsx('h1', { children: 'HRFlow' })`). Differences from HTML:

| HTML              | JSX                         |
| ----------------- | --------------------------- |
| `class="card"`    | `className="card"`          |
| `for="name"`      | `htmlFor="name"`            |
| `onclick="..."`   | `onClick={handleClick}`     |
| `style="color:red"` | `style={{ color: 'red' }}` |
| `<br>`            | `<br />` (all tags must close) |

A component must return **one root element**. Use a Fragment (`<>...</>`) to avoid an extra wrapper `<div>`.

### StrictMode

`<StrictMode>` enables extra development-only checks. It renders components twice to surface impure code, so duplicate `console.log` output in development is expected.

## Vue.js vs React

| Concept            | Vue 3                              | React 19                          |
| ------------------ | ---------------------------------- | --------------------------------- |
| Component file     | `.vue` single-file component       | `.jsx` / `.tsx` function          |
| Template           | `<template>` HTML with directives  | JSX returned from the function    |
| Interpolation      | `{{ employee.name }}`              | `{employee.name}`                 |
| Mounting           | `createApp(App).mount('#app')`     | `createRoot(el).render(<App />)`  |
| Multiple roots     | Allowed (fragments built in)       | Use `<>...</>`                    |
| Styling            | `<style scoped>`                   | CSS files, CSS Modules, MUI `sx`  |

## Improvements after code review

- Removed unused Vite template files (`App.css`, template images).
- Set the page `<title>` to `HRFlow Enterprise`.
- Next step: use semantic HTML (`<header>`, `<main>`, `<section>`, `<dl>`) and move employee data into a JavaScript object.

## Practice

1. Replace the `<div>` wrapper with a Fragment.
2. Move the employee into `const employee = { name, department, position, status }` and render it with `{employee.name}`.
3. Show the label/value pairs with a `<dl>` description list.

## Interview questions

1. What is the difference between a library (React) and a framework (Angular)?
2. What is JSX, and what does it compile to?
3. Why must a component return a single root element?
4. What does `createRoot` do?
5. What does `StrictMode` do, and why do components render twice in development?
6. What is the virtual DOM, and what is reconciliation?
7. Why is Vite faster than older bundlers such as Webpack in development?
