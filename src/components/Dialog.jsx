import { useEffect, useRef } from 'react'
import { CloseIcon } from './Icons'

export function Dialog({ open, onClose, title, className, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={title}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === ref.current) onClose() }}
    >
      {open && (
        <>
          <button type="button" className="icon-btn dialog-close" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </button>
          <div className="dialog-panel">{children}</div>
        </>
      )}
    </dialog>
  )
}
