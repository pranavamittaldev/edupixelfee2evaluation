import { Link } from 'react-router-dom'

// Shown for any address that doesn't match a route
export default function NotFound() {
  return (
    <main className="flex-grow flex items-center justify-center p-6">
      <div className="pixel-card p-8 max-w-md w-full text-center">
        <p className="text-6xl font-bold text-primary mb-2">404</p>
        <h1 className="text-2xl font-bold uppercase mb-2">Page not found</h1>
        <p className="mb-6">This level doesn&apos;t exist. Check the address or head back to the start.</p>
        <Link to="/" className="btn-pixel">
          Back to Home
        </Link>
      </div>
    </main>
  )
}
