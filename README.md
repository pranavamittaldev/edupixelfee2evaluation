# EduPixel: College Student Management System (React version)

EduPixel is a student management portal with a retro pixel-art look. It has two sides:

- **Student portal:** dashboard, attendance, grades, timetable, fee payment with receipts, leave and certificate requests, hostel tickets, documents, library, transport, career, support and settings.
- **Faculty / admin portal:** student search with filters, class rosters with roll-number lookup, approving or rejecting leave requests, student feedback, document checks, timetable editing, a leaderboard and an activity log.

This version is built with **React 19 + React Hooks**, **React Router**, **Vite** and **Tailwind CSS**. Data is kept in the browser with `localStorage` and `sessionStorage`; there is no backend yet. The original HTML/CSS/JS version is kept in `legacy/`.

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

## Demo logins

| Role | Username | Password |
|---|---|---|
| Student | Arjun Sharma | password123 |
| Admin | Dr. Rajesh Kumar | admin123 |

The login form fills these in for you. You can also make a new account with **Sign Up**.

**Try this:** log in as the student, apply for a leave on **Requests**, then log out. Log in as the admin, approve it on **Leaves**, then log in as the student again. The request now shows **APPROVED**.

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
  hooks/            useLocalStorage (our own custom hook)
  data/             starting data: accounts, fees, requests, hostel, classes, students, menu links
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
| Custom hook | `hooks/useLocalStorage.js`, used in Fees, Requests, Leaves, Hostel and Settings |
| Controlled forms and validation | `pages/Login.jsx`, `pages/student/Requests.jsx`, `pages/student/Settings.jsx`, `pages/admin/Escalations.jsx` |
| Events (click, change, submit) | `pages/admin/Feedback.jsx`, `pages/admin/Leaves.jsx`, `pages/student/Hostel.jsx` |
| Routing: nested routes and `<Outlet>` | `App.jsx`, `layouts/Layout.jsx` |
| Protected routes and redirects | `components/ProtectedRoute.jsx` |
| Dynamic routes (`useParams`) | `pages/admin/ClassDetail.jsx` (`/admin/classes/:classId`) |
| `useNavigate`, `useSearchParams`, `NavLink` | `pages/Login.jsx`, `components/Navbar.jsx` |
| 404 page | `pages/NotFound.jsx` |
| Promises and `async`/`await` with `try`/`catch` | `pages/student/Fees.jsx` (payment) |
| Browser storage | `utils/storage.js`, `hooks/useLocalStorage.js`, `context/AuthContext.jsx` |
