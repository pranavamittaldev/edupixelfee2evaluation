# EduPixel React rebuild: design

## Why

EduPixel is the team's Front End Engineering-II (25CSE0203) project. Its final evaluation (PBE-III, 40 marks) grades React architecture, components, routing and state (10 marks), and the current repo is plain HTML/CSS/JS with no React. The rebuild exists so the same project can show the React topics from the course handout (CHO).

## Goals

- Every current page rebuilt as a React page, looking the same as today.
- Use only what the CHO teaches: JSX, components, props, lists, conditional rendering, `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, one custom hook, Context API, React Router (nested routes, one dynamic route, protected routes, 404), and controlled forms with validation.
- Code that is short and plain, so each student can explain any file in the viva.

## Non-goals (later phases, not now)

REST API, axios, json-server, Redux/Zustand, tests, lazy loading/code splitting, deployment, TypeScript.

## Anti-goals

- Clever abstractions, generic "engines" or config-driven page builders. Plain JSX per page beats a smart system nobody can explain.
- Changing the look or adding features.

## Approach (agreed)

The only sensible way was to rebuild in place in the same repo with Vite + React, because the rubric checks the GitHub history.

- **Vite + React (JavaScript).** Tailwind **v3** is installed through npm with PostCSS (the old CDN was v3; v4 changes default borders and shadows), using the same `tailwind.config.js` colours, fonts and the forms + container-queries plugins.
- **Old pages** move to `legacy/` for reference.
- **Data** stays in localStorage/sessionStorage under the same keys as today. Starting data (students, fee rows, timetable, etc.) goes in plain JS arrays in `src/data/`.

## Structure

```
src/
  main.jsx           BrowserRouter + AuthProvider + App
  App.jsx            all routes in one place
  context/AuthContext.jsx   user, role, login, signup, logout
  hooks/useLocalStorage.js  the one custom hook
  components/        Navbar, MobileDrawer, Footer, Toast, Modal, StatCard, PageHeader, ProtectedRoute
  layouts/           PublicLayout, StudentLayout, AdminLayout (each renders <Outlet/>)
  pages/             index, login, loading, 404
  pages/student/     one file per student page
  pages/admin/       one file per admin page
  data/              starting data arrays
  index.css          Tailwind import + theme + old style.css rules still needed
```

## Routes

Public pages are `/`, `/login` and `/loading`. The others are:

- `/student/*`, protected for the student role: dashboard (index), profile, academics, attendance, grades, subjects, timetable, calendar, certificates, fees, hostel, requests, documents, library, transport, campus, career, support, settings, circulars.
- `/admin/*`, protected for the admin role: dashboard (index), profile, search, classes, `classes/:classId` (dynamic), leaves, feedback, escalations, documents, timetable, leaderboard, activity.
- `*` shows the 404 page.

## Where the CHO hooks get used (one clear place each)

- `useState`: forms, modals, toasts, payment status
- `useEffect`: save to storage and set the page title
- `useRef`: focus the first login field
- `useMemo`: fee totals and admin search results
- `useCallback`: the toast function shared through context
- custom hook `useLocalStorage`: hostel tickets, requests, fee payments

## Build order

1. Setup and theme
2. Auth, layouts and navbar
3. Login and landing pages
4. Fees
5. Pages that hold logic: requests, hostel, admin leaves, admin search, class detail
6. Remaining static pages
7. Remove the old files from the root

## Left to the builder

Exact component split inside a page, and which old `style.css` rules are still needed. Keep components only where something is reused.
