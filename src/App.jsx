import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout'
import ProtectedRoute from './components/ProtectedRoute'

// Public pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Loading from './pages/Loading'
import NotFound from './pages/NotFound'

// Portal pages are lazy loaded: each page's code is downloaded only when it is first opened
// (code splitting). Layout shows a loading message meanwhile, using <Suspense>.

// Student pages
const Dashboard = lazy(() => import('./pages/student/Dashboard'))
const AcademicProfile = lazy(() => import('./pages/student/AcademicProfile'))
const Academics = lazy(() => import('./pages/student/Academics'))
const Attendance = lazy(() => import('./pages/student/Attendance'))
const Grades = lazy(() => import('./pages/student/Grades'))
const Subjects = lazy(() => import('./pages/student/Subjects'))
const Timetable = lazy(() => import('./pages/student/Timetable'))
const Calendar = lazy(() => import('./pages/student/Calendar'))
const Certificates = lazy(() => import('./pages/student/Certificates'))
const Fees = lazy(() => import('./pages/student/Fees'))
const Hostel = lazy(() => import('./pages/student/Hostel'))
const Requests = lazy(() => import('./pages/student/Requests'))
const Documents = lazy(() => import('./pages/student/Documents'))
const Library = lazy(() => import('./pages/student/Library'))
const Transport = lazy(() => import('./pages/student/Transport'))
const Campus = lazy(() => import('./pages/student/Campus'))
const Career = lazy(() => import('./pages/student/Career'))
const Support = lazy(() => import('./pages/student/Support'))
const Settings = lazy(() => import('./pages/student/Settings'))
const Circulars = lazy(() => import('./pages/student/Circulars'))

// Admin (faculty) pages
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile'))
const Search = lazy(() => import('./pages/admin/Search'))
const Classes = lazy(() => import('./pages/admin/Classes'))
const ClassDetail = lazy(() => import('./pages/admin/ClassDetail'))
const Leaves = lazy(() => import('./pages/admin/Leaves'))
const Feedback = lazy(() => import('./pages/admin/Feedback'))
const Escalations = lazy(() => import('./pages/admin/Escalations'))
const AdminDocuments = lazy(() => import('./pages/admin/AdminDocuments'))
const AdminTimetable = lazy(() => import('./pages/admin/AdminTimetable'))
const Leaderboard = lazy(() => import('./pages/admin/Leaderboard'))
const Activity = lazy(() => import('./pages/admin/Activity'))

export default function App() {
  return (
    <Routes>
      {/* These two pages have their own full-screen design (no shared navbar) */}
      <Route path="/" element={<Landing />} />
      <Route path="/loading" element={<Loading />} />

      <Route element={<Layout />}>
        <Route path="/login" element={<Login />} />

        {/* Student portal: nested routes, guarded by ProtectedRoute */}
        <Route path="/student" element={<ProtectedRoute role="student" />}>
          <Route index element={<Dashboard />} />
          <Route path="academic-profile" element={<AcademicProfile />} />
          <Route path="academics" element={<Academics />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="grades" element={<Grades />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="fees" element={<Fees />} />
          <Route path="hostel" element={<Hostel />} />
          <Route path="requests" element={<Requests />} />
          <Route path="documents" element={<Documents />} />
          <Route path="library" element={<Library />} />
          <Route path="transport" element={<Transport />} />
          <Route path="campus" element={<Campus />} />
          <Route path="career" element={<Career />} />
          <Route path="support" element={<Support />} />
          <Route path="settings" element={<Settings />} />
          <Route path="circulars" element={<Circulars />} />
        </Route>

        {/* Admin (faculty) portal */}
        <Route path="/admin" element={<ProtectedRoute role="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="search" element={<Search />} />
          <Route path="classes" element={<Classes />} />
          {/* Dynamic route: /admin/classes/10-A, /admin/classes/12-B ... */}
          <Route path="classes/:classId" element={<ClassDetail />} />
          <Route path="leaves" element={<Leaves />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="escalations" element={<Escalations />} />
          <Route path="documents" element={<AdminDocuments />} />
          <Route path="timetable" element={<AdminTimetable />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="activity" element={<Activity />} />
        </Route>

        {/* Any other address */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
