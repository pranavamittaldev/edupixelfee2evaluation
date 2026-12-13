import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Shared frame for every page: navbar on top, the current page in the
// middle (<Outlet /> is where the child route's page is drawn), footer below.
export default function Layout() {
  return (
    <>
      <Navbar />
      <div className="flex-grow flex flex-col">
        <Outlet />
      </div>
      <Footer />
    </>
  )
}
