// Shows "loading..." or an error with a Retry button while data is being fetched.
// Shows nothing once the data has arrived.
export default function FetchStatus({ loading, error, onRetry, loadingText = 'Loading...' }) {
  if (loading) {
    return (
      <div
        role="status"
        className="p-4 bg-surface-container-low border-2 border-on-surface font-mono font-bold text-secondary"
      >
        ⏳ {loadingText}
      </div>
    )
  }

  if (error) {
    return (
      <div
        role="alert"
        className="p-4 bg-surface-container-low border-2 border-on-surface flex flex-wrap items-center justify-between gap-3"
      >
        <span className="font-mono font-bold text-error">⚠️ {error}</span>
        <button type="button" onClick={onRetry} className="btn-pixel btn-pixel-secondary text-xs py-1 px-3">
          Try Again
        </button>
      </div>
    )
  }

  return null
}
