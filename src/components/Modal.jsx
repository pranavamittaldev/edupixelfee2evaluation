// Pixel-style popup window. Show it with {isOpen && <Modal ...>}.
// "footer" holds the buttons at the bottom.
export default function Modal({ title, onClose, children, footer }) {
  // Clicking the dark background (not the box) closes the modal
  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div id="pixel-modal-backdrop" className="active" onClick={handleBackdropClick}>
      <div className="pixel-modal-box" role="dialog" aria-modal="true" aria-label={title}>
        <div className="pixel-modal-header">
          <h3 className="pixel-modal-title">{title}</h3>
          <button className="pixel-modal-close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="pixel-modal-body">{children}</div>
        {footer && <div className="pixel-modal-footer">{footer}</div>}
      </div>
    </div>
  )
}
