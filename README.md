# HRFlow Enterprise — HR Management System

**React: Beginner to Advanced — HRFlow Enterprise Frontend Engineering**

Learn React from scratch through to advanced, industry-level frontend engineering by building one practical project: HRFlow Enterprise, a complete HR management system. Every lesson includes:

- a definition of the concept
- an HR-related example implemented as a real feature
- code with line-by-line explanations
- Vue.js vs React comparisons where they differ
- common mistakes and best practices
- interview questions

Instead of learning React concepts in isolation, each concept is implemented as a working feature of the HRFlow application. The project can later be integrated with the HRFlow FastAPI backend and the HRFlow AI/MLOps projects.

> **Note:** All employee data is synthetic and for educational purposes only.

## Objective

Build a production-grade, enterprise HR frontend with React 19 and TypeScript: role-based access, complex forms, large data tables, dashboards, approval workflows and an AI assistant, with automated tests, CI/CD and cloud deployment.

## Application modules

| Module                | Features                                    |
| --------------------- | ------------------------------------------- |
| Dashboard             | Employee statistics, charts, KPIs           |
| Employee Management   | Add, edit, delete, search employees         |
| Employee Profile      | Personal and employment information         |
| Department Management | Departments and teams                       |
| Organization Chart    | Employee reporting hierarchy                |
| Leave Management      | Leave requests, balances and approvals      |
| Recruitment           | Job postings and applicants                 |
| Onboarding            | Multipage employee onboarding wizard        |
| Performance           | Employee evaluations                        |
| Payroll               | Salary information                          |
| Benefits              | Benefits enrollment                         |
| Documents             | Upload and manage documents                 |
| Approvals Inbox       | Manager approval workflows                  |
| Administration        | Users, roles and permissions                |
| AI Assistant          | HR policy chatbot                           |
| Reports               | Analytics and export                        |

## Technology stack

| Technology            | Purpose                         |
| --------------------- | ------------------------------- |
| React 19              | Frontend development            |
| JavaScript ES6+       | Programming fundamentals        |
| TypeScript            | Type safety                     |
| Vite                  | Development and build tools     |
| Material UI           | Enterprise UI components        |
| React Router          | Page navigation                 |
| React Hook Form       | Form management                 |
| Zod                   | Form and API validation         |
| Redux Toolkit         | Global state management         |
| TanStack Query        | Server state and API caching    |
| TanStack Table        | Advanced employee tables        |
| Axios                 | API communication               |
| Recharts              | Dashboard charts                |
| MSW                   | API mocking for dev and tests   |
| Storybook             | Component library and docs      |
| FastAPI               | Python backend                  |
| PostgreSQL            | Database                        |
| JWT / OAuth 2.0       | Authentication                  |
| Vitest                | Unit testing                    |
| React Testing Library | Component testing               |
| Playwright            | End-to-end testing              |
| axe-core              | Accessibility testing           |
| Sentry                | Error monitoring                |
| Docker                | Containerization                |
| GitHub Actions        | CI/CD                           |
| AWS                   | Cloud deployment (S3, CloudFront) |

Tools are introduced gradually as each lesson needs them.

## Architecture

```mermaid
flowchart TD
    U["HR users<br/>Employee · Manager · HR Admin"]
    A["React 19 + TypeScript SPA<br/>Vite · Material UI"]
    R["Routing & access control<br/>React Router · protected routes · RBAC"]
    F["Feature modules<br/>Employees · Leave · Recruitment · Payroll · Approvals"]
    S["State<br/>Redux Toolkit (client) · TanStack Query (server)"]
    API["API layer<br/>Axios · interceptors · Zod schemas"]
    B["FastAPI backend<br/>JWT / OAuth 2.0 · PostgreSQL"]
    AI["HRFlow AI services<br/>Policy chatbot · ML predictions"]
    Q["Quality & delivery<br/>Vitest · RTL · Playwright · GitHub Actions · Docker · AWS"]

    U --> A --> R --> F
    F --> S --> API
    API --> B
    API --> AI
    A -.-> Q
```

## Learning roadmap

70 lessons, from React fundamentals to industry-level frontend engineering. Notes for each completed lesson are in [`docs/modules/`](docs/modules/).

**Progress: 1 / 70**

### Phase 1 — React fundamentals

| Lesson | Topics                                                              | Status |
| ------ | ------------------------------------------------------------------- | ------ |
| 01     | [Introduction to React, Vite and JSX](docs/modules/01_introduction_to_react.md) | ✅ |
| 02     | Modern JavaScript for React — destructuring, spread, modules, arrow functions | |
| 03     | Components and component composition — Header, Sidebar, Layout      |        |
| 04     | Props and children — `EmployeeCard`                                 |        |
| 05     | Rendering lists and keys — employee directory                       |        |
| 06     | Conditional rendering — employee status badges                      |        |
| 07     | Event handling                                                      |        |
| 08     | State with `useState` — department filter                           |        |
| 09     | Controlled forms — add employee form                                |        |
| 10     | Lifting state up and one-way data flow                              |        |

### Phase 2 — Hooks and side effects

| Lesson | Topics                                                          | Status |
| ------ | --------------------------------------------------------------- | ------ |
| 11     | `useEffect` — fetching data, cleanup and dependency arrays      |        |
| 12     | You might not need an effect — derived state                    |        |
| 13     | `useRef` — focus management and DOM access                      |        |
| 14     | `useReducer` — leave request workflow state                     |        |
| 15     | Context API — current user and theme                            |        |
| 16     | Custom hooks — `useDebounce`, `useLocalStorage`, `useEmployees` |        |
| 17     | Rules of hooks and how React renders                            |        |

### Phase 3 — TypeScript and project architecture

| Lesson | Topics                                                              | Status |
| ------ | ------------------------------------------------------------------- | ------ |
| 18     | Migrate HRFlow to TypeScript (strict mode)                          |        |
| 19     | Typing props, state, events, hooks and context                      |        |
| 20     | Generics and utility types — `Partial`, `Pick`, `Omit`, `Record`    |        |
| 21     | Feature-based folder structure and absolute imports                 |        |
| 22     | ESLint, Prettier, Husky and lint-staged                             |        |
| 23     | Environment variables and configuration per environment             |        |

### Phase 4 — UI, routing and layout

| Lesson | Topics                                                          | Status |
| ------ | --------------------------------------------------------------- | ------ |
| 24     | Material UI — theme, design tokens and dark mode                |        |
| 25     | App shell — responsive sidebar, top bar, breadcrumbs            |        |
| 26     | React Router — nested routes, layouts, URL params               |        |
| 27     | Route loaders, search params as state, 404 and error pages      |        |
| 28     | Reusable component library and Storybook                        |        |
| 29     | Accessibility (WCAG 2.2) — keyboard, focus, ARIA, screen readers |       |

### Phase 5 — Forms and validation

| Lesson | Topics                                                              | Status |
| ------ | ------------------------------------------------------------------- | ------ |
| 30     | React Hook Form — employee profile form                             |        |
| 31     | Zod schemas and type inference                                      |        |
| 32     | Dynamic field arrays — dependants and emergency contacts            |        |
| 33     | Multi-step onboarding wizard with saved drafts                      |        |
| 34     | File uploads with progress — documents module                       |        |
| 35     | React 19 Actions — `useActionState`, `useFormStatus`, `useOptimistic` |      |

### Phase 6 — Data fetching and state management

| Lesson | Topics                                                              | Status |
| ------ | ------------------------------------------------------------------- | ------ |
| 36     | Axios client, interceptors and typed API layer                      |        |
| 37     | Mock the backend with MSW                                           |        |
| 38     | TanStack Query — queries, caching, stale time                       |        |
| 39     | Mutations, optimistic updates and cache invalidation                |        |
| 40     | Pagination, infinite scroll and server-side filtering               |        |
| 41     | Redux Toolkit — slices, selectors, when to use it (and when not to) |        |
| 42     | Client state vs server state vs URL state                           |        |

### Phase 7 — Enterprise features

| Lesson | Topics                                                          | Status |
| ------ | --------------------------------------------------------------- | ------ |
| 43     | TanStack Table — sorting, filtering, column visibility          |        |
| 44     | Virtualized tables for 10,000+ employees                        |        |
| 45     | Dashboard KPIs and Recharts                                     |        |
| 46     | Organization chart — recursive components                       |        |
| 47     | Leave management and approvals inbox workflow                   |        |
| 48     | Real-time notifications with WebSockets / SSE                   |        |
| 49     | Reports — CSV / Excel / PDF export                              |        |
| 50     | Internationalization (i18n), dates and currencies               |        |
| 51     | AI Assistant — streaming chat UI for the HR policy chatbot      |        |

### Phase 8 — Authentication and security

| Lesson | Topics                                                                | Status |
| ------ | --------------------------------------------------------------------- | ------ |
| 52     | Login with JWT — access and refresh tokens                            |        |
| 53     | OAuth 2.0 / OIDC with PKCE                                            |        |
| 54     | Protected routes and role-based access control (RBAC)                 |        |
| 55     | Frontend security — XSS, CSRF, CSP, token storage, PII handling       |        |

### Phase 9 — Performance and advanced React

| Lesson | Topics                                                              | Status |
| ------ | ------------------------------------------------------------------- | ------ |
| 56     | React DevTools Profiler and finding slow renders                    |        |
| 57     | `memo`, `useMemo`, `useCallback` and the React Compiler             |        |
| 58     | Code splitting — `lazy`, `Suspense`, route-based chunks             |        |
| 59     | Concurrent React — `useTransition`, `useDeferredValue`, `use()`     |        |
| 60     | Error boundaries and resilient UI                                   |        |
| 61     | Core Web Vitals and bundle-size budgets                             |        |
| 62     | Advanced patterns — compound components, render props, headless UI  |        |

### Phase 10 — Testing

| Lesson | Topics                                                     | Status |
| ------ | ---------------------------------------------------------- | ------ |
| 63     | Vitest — unit testing utilities and hooks                  |        |
| 64     | React Testing Library — testing components like a user     |        |
| 65     | Integration tests with MSW                                 |        |
| 66     | Playwright end-to-end tests and axe accessibility checks   |        |

### Phase 11 — Production and delivery

| Lesson | Topics                                                          | Status |
| ------ | --------------------------------------------------------------- | ------ |
| 67     | Docker multi-stage build with Nginx                             |        |
| 68     | GitHub Actions — lint, type-check, test, build quality gates    |        |
| 69     | Deploy to AWS — S3, CloudFront, environments                    |        |
| 70     | Monitoring — Sentry, logging, feature flags; Next.js and SSR overview |   |

## Getting started

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run lint      # run ESLint
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Project structure

```
hrflow-react/
├── docs/modules/      # lesson notes
├── public/            # static files served as-is
├── src/
│   ├── App.jsx        # root component
│   ├── main.jsx       # entry point — mounts React into #root
│   └── index.css      # global styles
├── index.html         # HTML shell loaded by Vite
├── vite.config.js
└── eslint.config.js
```

## Related HRFlow projects

- [sklearn-hrflow](https://github.com/anisur-rahman/sklearn-hrflow) — machine learning for workforce analytics
- [hrflow-ai-ml-fastapi-react](https://github.com/anisur-rahman/hrflow-ai-ml-fastapi-react) — end-to-end AI/ML platform with FastAPI
- [hrflow-mlops-git-dvc](https://github.com/anisur-rahman/hrflow-mlops-git-dvc) — MLOps with Git and DVC
