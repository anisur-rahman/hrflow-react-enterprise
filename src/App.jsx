/*
 * App.jsx — the root component of HRFlow Enterprise.
 *
 * Why this file exists:
 * - Every React app has one top-level component that holds all the others.
 *   In HRFlow, that is App.
 * - main.jsx imports App and renders it inside <div id="root"> in index.html,
 *   so whatever App returns is what appears in the browser.
 * - Right now App shows a static dashboard. As the course goes on, it will
 *   hold the app layout (header, sidebar), the routes (Dashboard, Employees,
 *   Leave...), and shared providers such as the theme and logged-in user.
 *
 * Vue comparison: this is like App.vue, the root component you pass to
 * createApp(App).mount('#app').
 */

// Define a component. In React, a component is a plain JavaScript function
// whose name starts with a capital letter (so React treats <App /> as a component, not an HTML tag).
function App() {
  // A component returns JSX: HTML-like syntax that describes the UI.
  // The parentheses let the JSX span several lines safely.
  return (
    // A component must return ONE root element; this <div> wraps everything.
    // (Comments inside JSX markup need braces: {/* like this */})
    <div>
      {/* Main page heading: the application name. Only one <h1> per page. */}
      <h1>HRFlow Enterprise</h1>
      {/* Subtitle describing what the application is. */}
      <h2>Human Resources Management System</h2>

      {/* Welcome message for the user on the dashboard. */}
      <p>Welcome to the HR Dashboard</p>

      {/* Section heading for the employee details below. */}
      <h3>Employee Information</h3>

      {/* Employee details. These are hardcoded for now; in Lesson 04 they
          will come from an employee object passed in as props. */}
      {/* The employee's full name. */}
      <p>Employee Name: John Smith</p>
      {/* The department the employee works in. */}
      <p>Department: Information Technology</p>
      {/* The employee's job title. */}
      <p>Position: Software Engineer</p>
      {/* Employment status, e.g. Active, On Leave, Terminated. */}
      <p>Status: Active</p>
    </div>
  ); // End of the JSX returned by App.
} // End of the App component.

// Export App as the file's default export so main.jsx can import it with:
//   import App from './App.jsx';
// Without this line the build fails with: "default" is not exported.
export default App;
