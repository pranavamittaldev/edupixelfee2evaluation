import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Shown while a lazy-loaded page's code is being downloaded
function PageLoading() {
  return (
    <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
      <div role="status" className="pixel-card font-mono font-bold text-secondary">
        ⏳ Loading page...
      </div>
    </main>
  )
}

// Shared frame for every page: navbar on top, the current page in the
// middle (<Outlet /> is where the child route's page is drawn), footer below.
export default function Layout() {
  return (
    <>
      <Navbar />
      <div className="flex-grow flex flex-col">
        {/* Suspense waits for lazy pages; the navbar and footer stay on screen */}
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
