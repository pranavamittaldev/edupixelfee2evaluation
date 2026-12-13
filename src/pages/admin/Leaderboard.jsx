import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function Leaderboard() {
  return (
    <>
      <PageBanner
        badge="Competitive Programming Hall of Fame"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Top Students LeetCode Leaderboard"
        titleClass="text-secondary"
        subtitle="Recognize top student algorithmic coders, contest ratings, and problem solved milestones."
      >
        <Link to="/admin" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Global Campus Coding Leaderboard</h3>
            <span className="pixel-badge pixel-badge-gold">Live Synced Rating Data</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '12%' }}>Rank</th>
                <th style={{ width: '30%' }}>Coder Name & Roll</th>
                <th style={{ width: '20%' }}>LeetCode Rating</th>
                <th style={{ width: '18%' }}>Problems Solved</th>
                <th style={{ width: '20%' }}>Guild Title Badge</th>
              </tr>
            </thead>
            <tbody>
              {/* Rank 1 */}
              <tr>
                <td className="font-bold text-center">
                  <span className="text-2xl">🥇</span>{' '}
                  <span className="pixel-badge pixel-badge-gold text-base">#1</span>
                </td>
                <td className="font-bold">
                  <div>Riya Kapoor</div>
                  <span className="pixel-badge text-xs">Roll 102 (Class 10-A)</span>
                </td>
                <td>
                  <span className="font-mono font-bold text-primary text-lg">2,150</span> (Top 0.8%)
                </td>
                <td className="font-mono font-bold">542 Problems</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">⚔️ LeetCode Knight</span>
                </td>
              </tr>

              {/* Rank 2 */}
              <tr>
                <td className="font-bold text-center">
                  <span className="text-2xl">🥈</span>{' '}
                  <span className="pixel-badge pixel-badge-blue text-base">#2</span>
                </td>
                <td className="font-bold">
                  <div>Vikram Malhotra</div>
                  <span className="pixel-badge text-xs">Roll 401 (Class 12-A)</span>
                </td>
                <td>
                  <span className="font-mono font-bold text-secondary text-lg">1,980</span> (Top 2.1%)
                </td>
                <td className="font-mono font-bold">480 Problems</td>
                <td>
                  <span className="pixel-badge pixel-badge-blue">🛡️ LeetCode Guardian</span>
                </td>
              </tr>

              {/* Rank 3 */}
              <tr>
                <td className="font-bold text-center">
                  <span className="text-2xl">🥉</span> <span className="pixel-badge text-base">#3</span>
                </td>
                <td className="font-bold">
                  <div>Arjun Sharma</div>
                  <span className="pixel-badge text-xs">Roll 101 (Class 10-A)</span>
                </td>
                <td>
                  <span className="font-mono font-bold text-tertiary text-lg">1,865</span> (Top 4.5%)
                </td>
                <td className="font-mono font-bold">410 Problems</td>
                <td>
                  <span className="pixel-badge">🧙‍♂️ Algo Specialist</span>
                </td>
              </tr>

              {/* Rank 4 */}
              <tr>
                <td className="font-bold text-center">#4</td>
                <td className="font-bold">
                  <div>Priya Singh</div>
                  <span className="pixel-badge text-xs">Roll 202 (Class 10-B)</span>
                </td>
                <td>
                  <span className="font-mono font-bold text-lg">1,790</span>
                </td>
                <td className="font-mono font-bold">365 Problems</td>
                <td>
                  <span className="pixel-badge">⚡ DP Specialist</span>
                </td>
              </tr>

              {/* Rank 5 */}
              <tr>
                <td className="font-bold text-center">#5</td>
                <td className="font-bold">
                  <div>Ananya Patel</div>
                  <span className="pixel-badge text-xs">Roll 301 (Class 11-A)</span>
                </td>
                <td>
                  <span className="font-mono font-bold text-lg">1,720</span>
                </td>
                <td className="font-mono font-bold">330 Problems</td>
                <td>
                  <span className="pixel-badge">🌲 Graph Master</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
