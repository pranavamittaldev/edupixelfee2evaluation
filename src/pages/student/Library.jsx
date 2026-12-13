import { useState } from 'react'
import { Link } from 'react-router-dom'
import FetchStatus from '../../components/FetchStatus'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'
import { useFetch } from '../../hooks/useFetch'

// Open Library: a free public REST API for books (no key needed)
function openLibraryUrl(search) {
  const fields = 'key,title,author_name,first_publish_year,cover_i'
  return `https://openlibrary.org/search.json?q=${encodeURIComponent(search)}&limit=8&fields=${fields}`
}

export default function Library() {
  const showToast = useToast()
  const [query, setQuery] = useState('') // what is typed in the box
  const [search, setSearch] = useState('') // what was searched for last

  // Only fetch after the first search (url is null until then)
  const { data, loading, error, retry } = useFetch(search ? openLibraryUrl(search) : null)
  const books = data ? data.docs : []

  function handleSearch(event) {
    event.preventDefault()
    if (!query.trim()) {
      showToast('Type a book title or author to search.', 'warning', 'EMPTY SEARCH')
      return
    }
    setSearch(query.trim())
  }

  return (
    <>
      <PageBanner
        badge="Knowledge Archive"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Academy Library Portal"
        subtitle="Search catalog books, view currently issued titles, return due dates, and fine details."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Book Search Card */}
        <div className="pixel-card bg-surface-container-low">
          <h3 className="text-2xl font-bold text-primary uppercase mb-2 border-b-2 border-on-surface pb-2">
            📖 Search Academy Catalog & E-Books
          </h3>
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="text"
              className="pixel-input mb-0"
              aria-label="Search books"
              placeholder="Search by Book Title, Author, or ISBN (e.g. Introduction to Algorithms, Cormen)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" disabled={loading} className="btn-pixel shrink-0">
              {loading ? 'Searching...' : 'Search Catalog'}
            </button>
          </form>

          {search && (
            <div className="mt-4 space-y-3">
              <FetchStatus
                loading={loading}
                error={error}
                onRetry={retry}
                loadingText={`Searching Open Library for "${search}"...`}
              />

              {!loading && !error && books.length === 0 && (
                <p className="font-mono text-on-surface-variant">
                  No books found for &quot;{search}&quot;. Try another title or author.
                </p>
              )}

              {!loading && !error && books.length > 0 && (
                <>
                  <p className="font-mono text-sm text-on-surface-variant">
                    Showing {books.length} of {data.numFound.toLocaleString('en-IN')} results from Open Library
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {books.map((book) => (
                      <a
                        key={book.key}
                        href={`https://openlibrary.org${book.key}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex gap-3 p-3 bg-surface border-2 border-on-surface hover:bg-surface-container"
                      >
                        {book.cover_i ? (
                          <img
                            src={`https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg`}
                            alt={`Cover of ${book.title}`}
                            width="40"
                            height="60"
                            className="w-10 h-[60px] object-cover border-2 border-on-surface shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-[60px] border-2 border-on-surface flex items-center justify-center shrink-0">
                            📕
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-primary">{book.title}</div>
                          <div className="text-xs font-mono text-on-surface-variant">
                            {book.author_name ? book.author_name.slice(0, 2).join(', ') : 'Unknown author'}
                            {book.first_publish_year && ` · first published ${book.first_publish_year}`}
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Currently Issued Books Table */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Currently Issued Books</h3>
            <span className="pixel-badge">2 Books Issued</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '40%' }}>Book Title & Author</th>
                <th style={{ width: '20%' }}>Issue Date</th>
                <th style={{ width: '20%' }}>Return Due Date</th>
                <th style={{ width: '20%' }}>Fine Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Introduction to Algorithms (4th Ed.) — T. Cormen</td>
                <td className="font-mono text-sm">10 August 2026</td>
                <td className="font-mono text-sm font-bold text-primary">28 August 2026</td>
                <td>
                  <span className="pixel-badge">NO FINE (Active)</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Discrete Mathematics & Applications — K. Rosen</td>
                <td className="font-mono text-sm">05 August 2026</td>
                <td className="font-mono text-sm font-bold text-primary">25 August 2026</td>
                <td>
                  <span className="pixel-badge">NO FINE (Active)</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
