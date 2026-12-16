import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export function EditPostModal({ text, onConfirm, onClose }) {
  const [draft, setDraft] = useState(text)

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  function onSubmit(event) {
    event.preventDefault()
    const value = draft.trim()
    if (!value) return
    onConfirm(value)
  }

  return createPortal(
    <div className="overlay" onClick={onClose}>
      <form
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Изменение поста"
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label="Текст поста"
          autoFocus
        />
        <div className="modal-actions">
          <button type="submit" className="btn btn-primary btn-confirm">
            Подтвердить
          </button>
          <button type="button" className="btn btn-danger btn-close" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </form>
    </div>,
    document.body,
  )
}
