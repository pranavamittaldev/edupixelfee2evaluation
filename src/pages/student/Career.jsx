import { useState } from 'react'
import { Link } from 'react-router-dom'
import FetchStatus from '../../components/FetchStatus'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'
import { useFetch } from '../../hooks/useFetch'
import { useLocalStorage } from '../../hooks/useLocalStorage'

// GitHub REST API: a user's public repositories, most recently updated first (no key needed)
function githubReposUrl(username) {
  return `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`
}

export default function Career() {
  const showToast = useToast()
  // The GitHub username is remembered, so the portfolio shows again next visit
  const [githubUser, setGithubUser] = useLocalStorage('edupixel_github_user', '')
  const [usernameInput, setUsernameInput] = useState(githubUser)
  const { data: repos, loading, error, retry } = useFetch(githubUser ? githubReposUrl(githubUser) : null)

  function handleGithubSubmit(event) {
    event.preventDefault()
    if (!usernameInput.trim()) {
      showToast('Type a GitHub username first.', 'warning', 'EMPTY USERNAME')
      return
    }
    setGithubUser(usernameInput.trim())
  }

  return (
    <>
      <PageBanner
        badge="Career & Guild Placements"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Placements, Internships & Jobs"
        subtitle="Explore campus placement drives, summer internships, resume building, and career resources."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Placement Opportunities Grid */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Active Internship & Job Openings</h3>
            <span className="pixel-badge pixel-badge-gold">Verified Recruiters</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '35%' }}>Company & Role</th>
                <th style={{ width: '20%' }}>Package / Stipend</th>
                <th style={{ width: '25%' }}>Eligible Batch & Criteria</th>
                <th style={{ width: '20%' }}>Application Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">
                  <div>Google Software Engineering Intern</div>
                  <span className="pixel-badge pixel-badge-blue text-xs">Summer Internship 2027</span>
                </td>
                <td className="font-mono font-bold text-primary">₹ 1,25,000 / Month</td>
                <td className="text-sm">B.Tech CSE (CGPA &gt;= 8.0)</td>
                <td>
                  <button
                    onClick={() => showToast('Application submitted for Google Internship!', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    Apply Now
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  <div>Microsoft Full Stack Developer</div>
                  <span className="pixel-badge pixel-badge-gold text-xs">Full-Time Placement</span>
                </td>
                <td className="font-mono font-bold text-primary">₹ 28,00,000 / Year</td>
                <td className="text-sm">B.Tech CSE (Final Year)</td>
                <td>
                  <button
                    onClick={() => showToast('Application submitted for Microsoft Drive!', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    Apply Now
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  <div>Amazon SDE Summer Intern</div>
                  <span className="pixel-badge text-xs">Internship Drive</span>
                </td>
                <td className="font-mono font-bold text-primary">₹ 1,10,000 / Month</td>
                <td className="text-sm">B.Tech CSE / MCA</td>
                <td>
                  <button
                    onClick={() => showToast('Application submitted for Amazon SDE Intern!', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    Apply Now
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* GitHub portfolio (GitHub REST API) */}
        <div className="pixel-card bg-surface-container-low">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">My GitHub Portfolio</h3>
            <span className="pixel-badge pixel-badge-blue">Live from GitHub</span>
          </div>

          <form onSubmit={handleGithubSubmit} className="flex gap-4 mb-4">
            <input
              type="text"
              className="pixel-input mb-0"
              aria-label="GitHub username"
              placeholder="Your GitHub username (e.g. octocat)"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
            />
            <button type="submit" disabled={loading} className="btn-pixel shrink-0">
              {loading ? 'Loading...' : 'Show Projects'}
            </button>
          </form>

          {githubUser && (
            <div className="space-y-3">
              <FetchStatus
                loading={loading}
                error={error}
                onRetry={retry}
                loadingText={`Loading projects for ${githubUser}...`}
              />

              {!loading && !error && repos && repos.length === 0 && (
                <p className="font-mono text-on-surface-variant">{githubUser} has no public repositories yet.</p>
              )}

              {!loading && !error && repos && repos.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-3 bg-surface border-2 border-on-surface hover:bg-surface-container"
                    >
                      <div className="font-bold text-primary">{repo.name}</div>
                      <p className="text-xs text-on-surface-variant mt-1">{repo.description || 'No description.'}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {repo.language && <span className="pixel-badge text-xs">{repo.language}</span>}
                        <span className="pixel-badge pixel-badge-gold text-xs">★ {repo.stargazers_count}</span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
