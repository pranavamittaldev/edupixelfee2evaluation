import { Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout'
import ProtectedRoute from './components/ProtectedRoute'

// Public pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Loading from './pages/Loading'
import NotFound from './pages/NotFound'

// Student pages
import Dashboard from './pages/student/Dashboard'
import AcademicProfile from './pages/student/AcademicProfile'
import Academics from './pages/student/Academics'
import Attendance from './pages/student/Attendance'
import Grades from './pages/student/Grades'
import Subjects from './pages/student/Subjects'
import Timetable from './pages/student/Timetable'
import Calendar from './pages/student/Calendar'
import Certificates from './pages/student/Certificates'
import Fees from './pages/student/Fees'
import Hostel from './pages/student/Hostel'
import Requests from './pages/student/Requests'
import Documents from './pages/student/Documents'
import Library from './pages/student/Library'
import Transport from './pages/student/Transport'
import Campus from './pages/student/Campus'
import Career from './pages/student/Career'
import Support from './pages/student/Support'
import Settings from './pages/student/Settings'
import Circulars from './pages/student/Circulars'

// Admin (faculty) pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProfile from './pages/admin/AdminProfile'
import Search from './pages/admin/Search'
import Classes from './pages/admin/Classes'
import ClassDetail from './pages/admin/ClassDetail'
import Leaves from './pages/admin/Leaves'
import Feedback from './pages/admin/Feedback'
import Escalations from './pages/admin/Escalations'
import AdminDocuments from './pages/admin/AdminDocuments'
import AdminTimetable from './pages/admin/AdminTimetable'
import Leaderboard from './pages/admin/Leaderboard'
import Activity from './pages/admin/Activity'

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
