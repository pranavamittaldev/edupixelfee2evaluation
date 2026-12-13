# EduPixel React Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild all 36 EduPixel HTML pages as one React + React Router app that looks the same, using only what the FEE-II course handout teaches.

**Architecture:** Vite + React SPA. There is one `App.jsx` route table. Three layouts (public, student, admin) render the shared navbar and an `<Outlet/>`. `AuthContext` holds the logged-in user, and `ToastContext` holds the pixel toasts. Page data comes from plain arrays in `src/data/`, and user changes persist to localStorage through one custom hook.

**Tech Stack:** Vite, React 19, react-router-dom 7 (declarative `<Routes>` mode), Tailwind CSS 3 + PostCSS + @tailwindcss/forms + @tailwindcss/container-queries, plain JavaScript (`.jsx`).

**Spec:** `docs/superpowers/specs/2026-12-13-react-rebuild-design.md`

## Global Constraints

- The user's rule: "use the easiest way to do things, don't overcomplicate, keep the code easy to understand". Plain JSX per page, no generic page builders, no prop-type libraries, no class components.
- Only CHO topics: JSX, components, props, lists, conditional rendering, `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, one custom hook, Context API, React Router (nested, dynamic, protected, 404) and controlled forms with validation.
- Not now: fetch/axios/API, Redux/Zustand, tests, `React.lazy`, deployment config, TypeScript.
- The look stays identical: copy the class names from the legacy page and change `class` to `className`. Undefined legacy classes (e.g. `bg-surface-container`) stay as they are, because they did nothing before either.
- Storage keys stay the same as legacy: `edupixel_users`, `userRole`, `username`, `edupixel_current_user`, `edupixel_login_time`, `edupixel_requests`, `edupixel_hostel_tickets`, `edupixel_activities`, `edupixel_fee_transactions`, `edupixel_semester3_dues_paid`.
- Demo accounts are unchanged: student `Arjun Sharma` / `password123`, admin `Dr. Rajesh Kumar` / `admin123`.
- Comments only where a viva question is likely ("why useMemo here"), one line each.
- Commit locally after each task. Never push; the user decides when.
- CLAUDE.md: apply Hallmark Floor rules to new code. Before handing back, run `node ~/.claude/skills/hallmark/scripts/sloplint.mjs <changed files>`.

## Review Focus

1. **Refresh on a protected page while logged in** must stay on that page. AuthContext reads storage in the `useState` initialiser (not in `useEffect`), so the first render already knows the user. This is checked in Task 2.
2. **A student opening an `/admin/...` URL** (or the reverse) is redirected to their own dashboard, and a logged-out visitor goes to `/login`. Checked in Task 2.
3. **Broken or missing JSON in localStorage** makes `useLocalStorage` and AuthContext fall back to the defaults instead of showing a white screen. Checked in Task 2 by setting `localStorage.edupixel_requests = "{bad"` and loading `/student/requests` in Task 5.
4. **The mobile drawer** closes when a link inside it is clicked. Checked in Task 2.
5. **Admin approving a student's request** is visible on the student's requests page, because both read the same `edupixel_requests` key. Checked in Task 5.

---

### Task 1: Project setup, theme and assets

**Files:**
- Move: every root `*.html`, `auth.js`, `style.css`, `*.png`, `*.jpg`, `*.svg`, `rules.md`, `screenshots/`, `EduPixel_*` → `legacy/` (with `git mv`)
- Create: `package.json`, `vite.config.js`, `index.html`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js` (Vite template), `.gitignore`, `src/main.jsx`, `src/App.jsx`, `src/index.css`
- Copy: `legacy/logo.png`, `logo.svg`, `logo.jpg`, `hero_bg.png`, `about_bg.png`, `features_bg.png`, `students_bg.png` → `public/`

- [ ] **Step 1:** `git mv` the legacy files into `legacy/`.
- [ ] **Step 2:** Create the Vite React (JavaScript) template files in the repo root. Install `react-router-dom` plus dev dependencies `tailwindcss@3 postcss autoprefixer @tailwindcss/forms @tailwindcss/container-queries`.
- [ ] **Step 3:** In `tailwind.config.js`, copy the legacy config verbatim: `darkMode: "class"`, the 7 colours (`surface #fdfae9`, `primary #366a19`, `secondary #365e9f`, `background #fdfae9`, `on-surface #1c1c13`, `inverse-surface #313126`, `inverse-on-surface #f4f1e1`), the three font families → `["Harmond","serif"]`, the two plugins, and `content: ["./index.html","./src/**/*.jsx"]`.
- [ ] **Step 4:** In `index.html`, add the same Google Fonts `<link>`s as the legacy `<head>` (Material Symbols, JetBrains Mono, Space Grotesk, Space Mono, VT323), title `EduPixel`, favicon `/logo.png`, and body classes `bg-background text-on-background font-body-md min-h-screen`.
- [ ] **Step 5:** `src/index.css` = `@tailwind base; @tailwind components; @tailwind utilities;` followed by the whole of `legacy/style.css`, with `url()` paths rewritten to `/…`.
- [ ] **Step 6:** `App.jsx` returns `<h1 className="text-4xl text-primary">EduPixel</h1>`.
- [ ] **Step 7:** Verify: `npm run build` exits 0. On `npm run dev`, the heading appears in the green `primary` colour with the pixel font and the cream background.
- [ ] **Step 8:** Commit `chore: set up Vite + React + Tailwind, move old pages to legacy/`.

### Task 2: Login state, toasts, layouts, navbar and routes

**Files:**
- Create: `src/context/AuthContext.jsx`, `src/context/ToastContext.jsx`, `src/hooks/useLocalStorage.js`, `src/utils/sound.js`, `src/components/ProtectedRoute.jsx`, `src/components/Navbar.jsx`, `src/components/MobileDrawer.jsx`, `src/components/MobileBottomBar.jsx`, `src/components/Footer.jsx`, `src/components/PageBanner.jsx`, `src/layouts/PublicLayout.jsx`, `src/layouts/StudentLayout.jsx`, `src/layouts/AdminLayout.jsx`, `src/pages/NotFound.jsx`, `src/data/accounts.js`
- Modify: `src/main.jsx`, `src/App.jsx`

**Interfaces (produced, used by every later task):**
- `useAuth()` → `{ user, role, login(role, username, password) → { ok, message }, signup(form) → { ok, message }, logout() }`. `role` is `'student' | 'admin' | null`. `user` is the account object from `accounts.js` (or a signed-up one).
- `useToast()` → `showToast(message, type = 'info', title)`, where type is `'success' | 'error' | 'info' | 'warning'`. Wrap it in `useCallback`.
- `useLocalStorage(key, initialValue)` → `[value, setValue]`, like `useState`. It reads JSON once in the `useState` initialiser (falling back to `initialValue` on missing or bad JSON) and writes in `useEffect` when the value changes.
- `playSound(type)` in `utils/sound.js`: the legacy `playRetroSound` body, unchanged.
- `<PageBanner badge title subtitle>{buttons}</PageBanner>` renders the legacy banner block (`pixel-badge`, `h1 text-4xl text-primary font-bold uppercase`, subtitle, right-hand slot).
- `<ProtectedRoute role="student|admin">{children}</ProtectedRoute>`. No user → `<Navigate to="/login" />`. Wrong role → `<Navigate to="/student" | "/admin" />`.
- `logActivity(action, user)` exported from `AuthContext.jsx`: prepends `{ action, user, time }` to `edupixel_activities`, keeping 30 entries (as in legacy).

- [ ] **Step 1:** `accounts.js` exports `DEFAULT_ACCOUNTS`, copied from legacy `auth.js`.
- [ ] **Step 2:** Build `AuthContext`. Read the user in the `useState` initialiser. Login, signup and logout write the same keys to both storages, as legacy `setSessionUser`/`logout` do. Copy the validation messages from legacy `handleStudentLogin`, `handleAdminLogin` and `handleSignUp`.
- [ ] **Step 3:** Build `ToastContext`. Keep a `toasts` state array and render the legacy markup (`pixel-toast pixel-toast-${type}`, icon, title, message, close button, progress bar) inside `#pixel-toast-container`. Each toast is removed after 3500 ms, and `playSound` plays as in legacy.
- [ ] **Step 4:** Build `useLocalStorage`, `ProtectedRoute` and `sound.js`.
- [ ] **Step 5:** Build `Navbar`, `MobileDrawer` and `MobileBottomBar`. Use the same links, labels, icons and classes as legacy `renderNavbar`, `renderMobileDrawer` and `renderMobileBottomBar`, with `<NavLink>` for the active link. The drawer is open/closed via `useState` and closes when a link is clicked. Logout calls `logout()`, shows the toast and navigates to `/`.
- [ ] **Step 6:** Each layout = `<Navbar/>` + `<main><Outlet/></main>` + `<Footer/>` (+ drawer/bottom bar when logged in).
- [ ] **Step 7:** In `App.jsx`, define every route from the spec's Routes section. Nest student pages under `<Route path="/student" element={<ProtectedRoute role="student"><StudentLayout/></ProtectedRoute>}>` (and the same for admin). Add `classes/:classId` under admin and `*` → `NotFound`. Pages that don't exist yet point to a one-line placeholder `<h2>` inside `App.jsx`, removed in Task 7.
- [ ] **Step 8:** Build `NotFound`: a pixel card saying "404 — Page not found" with a link home.
- [ ] **Step 9:** Verify with `npm run build`. Then in the browser, using a temporary login set by hand in devtools storage:
  - `/admin` with no login → `/login`.
  - Student role on `/admin/search` → `/student`.
  - Refresh on `/student/fees` stays on that page.
  - `/nope` → 404 page.
  - Drawer link click closes the drawer.
- [ ] **Step 10:** Commit `feat: auth context, toasts, layouts, navbar and routes`.

### Task 3: Landing, login/signup and loading pages

**Files:**
- Create: `src/pages/Landing.jsx` (from `legacy/index.html`), `src/pages/Login.jsx` (from `login.html`), `src/pages/Loading.jsx` (from `loading.html`)
- Modify: `src/App.jsx` (swap placeholders)

**Interfaces:** consumes `useAuth`, `useToast`, `PageBanner`.

- [ ] **Step 1:** Build `Landing.jsx`: legacy markup converted to JSX, with `<Link>` instead of `href="*.html"`.
- [ ] **Step 2:** Build `Login.jsx` with these states: `mode` ('login' | 'signup'), `tab` ('student' | 'admin'), and one `form` state object of controlled inputs. Add `useRef` + `useEffect` to focus the username field when the tab changes. The submit handler calls `login`/`signup`; on `{ ok:false, message }` it shows the message under the form and as an error toast. On success it navigates to `/loading`. Validation: an empty username or password gives the legacy messages, and signup passwords under 6 characters or not matching give the legacy messages.
- [ ] **Step 3:** Build `Loading.jsx`, the legacy progress animation via `useState` + `useEffect` interval. Once it reaches 100 it navigates to `/student` or `/admin` by role, and the interval is cleared in the effect cleanup.
- [ ] **Step 4:** Verify `npm run build`, then these flows in the browser:
  - Wrong password → error under the form and a toast.
  - Student login → loading → `/student`.
  - Admin login → `/admin`.
  - Signing up a new student, then logging in as that student, works.
- [ ] **Step 5:** Commit `feat: landing, login with validation, loading screen`.

### Task 4: Fees and payments page

**Files:**
- Create: `src/pages/student/Fees.jsx`, `src/components/Modal.jsx`, `src/data/fees.js`
- Modify: `src/App.jsx`

**Interfaces:**
- `<Modal title onClose>{children}{footer}</Modal>` uses the legacy `pixel-modal-*` classes. Later pages reuse it.
- `processBankTransaction(amount, method, forceFailure)` → `Promise<{ transactionId, amount, method, date }>` stays inside `Fees.jsx`, copied from legacy (same delay, same error text).

- [ ] **Step 1:** `fees.js` exports the fee-structure rows and the opening dues (₹18,500) from `legacy/student-fees.html`.
- [ ] **Step 2:** Build `Fees.jsx`:
  - `useLocalStorage('edupixel_fee_transactions', [])` and `useLocalStorage('edupixel_semester3_dues_paid', false)`.
  - `useMemo` for the totals.
  - The payment modal has a controlled method select and a "simulate failure" checkbox.
  - `handlePay` is `async`, uses `try/catch`, and shows the same toasts as legacy.
  - Receipts list from the stored transactions.
  - Keep `resetFeeDues`.
- [ ] **Step 3:** Verify `npm run build`, then: pay → pending toast, then the success toast, status turns ALL CLEAR, and the receipt row appears and survives a refresh. Failure checkbox → the error toast and dues stay. Reset → back to ₹18,500.
- [ ] **Step 4:** Commit `feat: fees page with Promise payment flow`.

### Task 5: Pages with logic

**Files:**
- Create: `src/pages/student/Requests.jsx`, `Hostel.jsx`, `Profile.jsx` (from `profile.html`), `src/pages/admin/Leaves.jsx`, `Search.jsx`, `ClassDetail.jsx`, `Feedback.jsx`, `Escalations.jsx`, `src/data/students.js`, `src/data/classes.js`
- Modify: `src/App.jsx`

Each page copies its legacy markup and replaces its inline `<script>` with state:

- [ ] **Step 1: Requests.** `useLocalStorage('edupixel_requests', seedFromLegacy)` with a controlled new-request form (type, subject, reason required). The list uses `.map` with status badges, and withdraw filters the item out.
- [ ] **Step 2: Admin Leaves.** Reads the same `edupixel_requests`. Approve/reject updates the item's `status` and calls `logActivity`.
- [ ] **Step 3: Hostel.** `useLocalStorage('edupixel_hostel_tickets', [])` with a controlled ticket form, as in the legacy script.
- [ ] **Step 4: Admin Search.** `students.js` holds the legacy student table rows. Use the 3 controlled filters from legacy, with results via `useMemo`. Each row links to its class.
- [ ] **Step 5: ClassDetail.** `useParams().classId` finds the class in `classes.js`. Unknown id → "Class not found" with a back link. `admin-classes` cards link to `/admin/classes/:classId`.
- [ ] **Step 6: Feedback, Escalations, Profile.** Copy the small legacy scripts as state/handlers. Profile shows `useAuth().user` fields.
- [ ] **Step 7:** Verify `npm run build`, then in the browser:
  - A student submits a request; the admin approves it; the student sees "Approved" (Review Focus 5).
  - `localStorage.edupixel_requests = "{bad"`, then reload `/student/requests` → page shows the seed data, not a blank screen (Review Focus 3).
  - `/admin/classes/does-not-exist` → "Class not found".
- [ ] **Step 8:** Commit `feat: requests, hostel, leaves, search, class detail, feedback, profile`.

### Task 6: Remaining static pages

**Files:**
- Create in `src/pages/student/`: `Dashboard.jsx` (student.html), `AcademicProfile.jsx`, `Academics.jsx`, `Attendance.jsx`, `Grades.jsx`, `Subjects.jsx`, `Timetable.jsx`, `Calendar.jsx` (academic-calendar), `Certificates.jsx`, `Circulars.jsx`, `Documents.jsx`, `Library.jsx`, `Transport.jsx`, `Campus.jsx`, `Career.jsx`, `Support.jsx`, `Settings.jsx`
- Create in `src/pages/admin/`: `Dashboard.jsx` (admin.html), `AdminProfile.jsx`, `Classes.jsx`, `Documents.jsx`, `Timetable.jsx`, `Leaderboard.jsx`, `Activity.jsx`
- Modify: `src/App.jsx`

- [ ] **Step 1:** Convert each page's `<main>` content to JSX:
  - Repeated rows or cards (tables, subject cards, notices) become an array at the top of the file plus `.map(...)` with `key`.
  - Use `<PageBanner>` for the banner and `<Link>` for internal links.
  - `Activity.jsx` reads `edupixel_activities`.
  - `Settings.jsx` uses controlled inputs + a save toast.
  - `Attendance.jsx` uses conditional rendering for the Eligible/Not eligible badge (≥75%).
- [ ] **Step 2:** Verify `npm run build` exits 0 with no warnings about missing keys. Open every route in the nav once: no console errors, and each page matches its `legacy/*.html` side by side.
- [ ] **Step 3:** Commit `feat: convert remaining student and admin pages`.

### Task 7: Clean-up and checks

**Files:**
- Modify: `src/App.jsx` (remove placeholders), `README.md`

- [ ] **Step 1:** Remove the placeholder component. `grep -rn "placeholder page" src` returns nothing.
- [ ] **Step 2:** Rewrite `README.md` with what EduPixel is, `npm install` / `npm run dev`, the demo logins, the folder structure (one line per folder), and a table of where each CHO hook/topic is used (file names).
- [ ] **Step 3:** Run `npm run lint` and `npm run build`, both with 0 errors. Run `node ~/.claude/skills/hallmark/scripts/sloplint.mjs src/**/*.jsx src/index.css` and fix what it flags inside new code.
- [ ] **Step 4:** Do a full click-through as student and as admin on a 390 px-wide window and on desktop.
- [ ] **Step 5:** Commit `docs: README for React version`.
