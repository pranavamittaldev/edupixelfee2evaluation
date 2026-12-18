# EduPixel: College Student Management System (React version)

**Live site:** https://edupixel-two.vercel.app

EduPixel is a student management portal with a retro pixel-art look. It has two sides:

- **Student portal:** dashboard, attendance, grades, timetable, fee payment with receipts, leave and certificate requests, hostel tickets, documents, library, transport, career, support and settings.
- **Faculty / admin portal:** student search with filters, class rosters with roll-number lookup, approving or rejecting leave requests, student feedback, document checks, timetable editing, a leaderboard and an activity log.

This version is built with **React 19 + React Hooks**, **React Router**, **Vite** and **Tailwind CSS**. It uses two public REST APIs: **Open Library** (book search) and **GitHub** (a student's projects). There is no backend: requests, leave decisions, hostel tickets, payments, login and settings are kept in the browser with `localStorage` and `sessionStorage`. The original HTML/CSS/JS version is kept in `legacy/`.

## How to run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Makes the production build in `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Runs the tests (Vitest + React Testing Library) |

## Demo logins

| Role | Username | Password |
|---|---|---|
| Student | Arjun Sharma | password123 |
| Admin | Dr. Rajesh Kumar | admin123 |

The login form fills these in for you. Only registered accounts can log in: to use any other username, make an account with **Sign Up** first.

**Try this:** log in as the student, apply for a leave on **Requests**, then log out. Log in as the admin, approve it on **Leaves**, then log in as the student again. The request now shows **APPROVED**.

## REST APIs used

| API | Used on | Calls |
|---|---|---|
| Open Library | Library | `GET https://openlibrary.org/search.json?q=...` |
| GitHub | Career | `GET https://api.github.com/users/<username>/repos` |

Both APIs need no key. Every call goes through the `useFetch` custom hook (`hooks/useFetch.js`) and shows a **loading** message, an **empty** message when nothing comes back, an **error** message with a **Try Again** button, and the data on **success**. GitHub allows 60 requests an hour without a key.

## Tests

`npm test` runs 18 tests in `src/test/`. They use **Vitest**, which has the same API as Jest (`describe`, `it`, `expect`) but runs on Vite, together with **React Testing Library**:

| Test file | What it checks |
|---|---|
| `Login.test.jsx` | empty username, wrong password and unknown username show errors; the demo login opens the student portal |
| `ProtectedRoute.test.jsx` | logged-out visitors go to /login; a student cannot open admin pages |
| `useFetch.test.js` | loading then data; friendly messages when the server is down or replies 404 |
| `Requests.test.jsx` | starting requests show; broken saved data falls back safely; an incomplete form is not saved; add and withdraw a request |
| `Search.test.jsx` | the name and group filters work together; the "no match" message |

## Performance

- **Lazy loading / code splitting:** the 32 portal pages are loaded with `React.lazy` and `<Suspense>` (`App.jsx`, `layouts/Layout.jsx`), so each page's code is downloaded only when it is opened.
- **Memoization:** `useMemo` (fee total, search results), `useCallback` (`showToast`) and `React.memo` (`StudentRow` in `pages/admin/Search.jsx`).

## Deployment (Vercel)

The site is a static Vite build, so Vercel needs no special settings: build command `npm run build`, output folder `dist`. `vercel.json` sends every address to `index.html`, so refreshing a page such as `/student/fees` works.

No environment variables or server are needed: the two APIs are public, and everything else is stored in the visitor's browser.

## Folder structure

```
src/
  main.jsx          starts the app: BrowserRouter + ToastProvider + AuthProvider
  App.jsx           all the routes in one place
  index.css         the pixel-art styles + Tailwind
  layouts/          Layout: header, page content, footer
  components/       Navbar, MobileDrawer, MobileBottomBar, Footer, Logo,
                    Modal, PageBanner, ProtectedRoute
  context/          AuthContext (who is logged in), ToastContext (pop-up messages)
  hooks/            useLocalStorage and useFetch (our own custom hooks)
  data/             starting data: accounts, fees, requests, hostel, classes, students, menu links
  test/             the tests (npm test)
  utils/            storage.js (safe JSON read/write, activity log), sound.js (button sounds)
  pages/            Landing, Login, Loading, NotFound
  pages/student/    the 20 student pages
  pages/admin/      the 12 admin pages
public/             logo and background images
legacy/             the old HTML version of the project
```

## Where each React topic is used

| Topic | Where to look |
|---|---|
| Components and props | `components/PageBanner.jsx`, `components/Modal.jsx`, `components/Logo.jsx` |
| JSX and list rendering (`.map` with `key`) | `pages/student/Dashboard.jsx`, `pages/admin/Search.jsx`, `pages/admin/Classes.jsx`, `pages/student/Attendance.jsx` |
| Conditional rendering | `pages/admin/ClassDetail.jsx` ("Class not found"), `pages/admin/Feedback.jsx`, `components/Navbar.jsx` |
| `useState` | `pages/Login.jsx`, `pages/admin/Search.jsx`, `pages/student/Support.jsx` and most pages |
| `useEffect` (with cleanup) | `pages/Loading.jsx` (timers), `context/ToastContext.jsx`, `hooks/useLocalStorage.js` |
| `useRef` | `pages/Login.jsx` (focus the first field), `pages/admin/ClassDetail.jsx` (scroll to the found row) |
| `useMemo` | `pages/student/Fees.jsx` (amount due), `pages/admin/Search.jsx` (filtered list) |
| `useCallback` | `context/ToastContext.jsx` (`showToast`) |
| `useContext` and the Context API | `context/AuthContext.jsx`, `context/ToastContext.jsx` |
| Custom hooks | `hooks/useLocalStorage.js` (Fees, Requests, Leaves, Hostel, Settings, Career), `hooks/useFetch.js` (Library, Career) |
| Controlled forms and validation | `pages/Login.jsx`, `pages/student/Requests.jsx`, `pages/student/Settings.jsx`, `pages/admin/Escalations.jsx` |
| Events (click, change, submit) | `pages/admin/Feedback.jsx`, `pages/admin/Leaves.jsx`, `pages/student/Hostel.jsx` |
| Routing: nested routes and `<Outlet>` | `App.jsx`, `layouts/Layout.jsx` |
| Protected routes and redirects | `components/ProtectedRoute.jsx` |
| Dynamic routes (`useParams`) | `pages/admin/ClassDetail.jsx` (`/admin/classes/:classId`) |
| `useNavigate`, `useSearchParams`, `NavLink` | `pages/Login.jsx`, `components/Navbar.jsx` |
| 404 page | `pages/NotFound.jsx` |
| Lazy loading (`React.lazy`, `Suspense`) | `App.jsx`, `layouts/Layout.jsx` |
| `React.memo` | `pages/admin/Search.jsx` |
| Testing (Vitest/Jest API + React Testing Library) | `src/test/` |
| Promises and `async`/`await` with `try`/`catch` | `pages/student/Fees.jsx` (payment), `hooks/useFetch.js` |
| REST APIs with `fetch` (third-party: Open Library, GitHub) | `hooks/useFetch.js`, `pages/student/Library.jsx`, `pages/student/Career.jsx` |
| CRUD (create, read, update, delete) | `pages/student/Requests.jsx` (add, withdraw), `pages/admin/Leaves.jsx` (approve/reject) |
| Loading, empty, error and success states | `components/FetchStatus.jsx`, `pages/student/Library.jsx`, `pages/student/Career.jsx` |
| `useEffect` cleanup with `AbortController` | `hooks/useFetch.js` |
| Browser storage | `utils/storage.js`, `hooks/useLocalStorage.js`, `context/AuthContext.jsx` |
