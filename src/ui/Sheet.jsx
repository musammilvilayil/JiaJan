import { useEffect, useRef } from 'react'

/** Native modal dialog: focus trap, Escape and inert background come from the browser. */
export function Sheet({ open, onClose, className = '', label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    if (open && !d.open) {
      d.showModal()
      document.documentElement.classList.add('locked')
    } else if (!open && d.open) {
      d.close()
    }
    return () => { if (open) document.documentElement.classList.remove('locked') }
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`sheet ${className}`}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClose={() => { if (open) onClose() }}
      onPointerDown={(e) => { if (e.target === ref.current) onClose() }}
    >
      {children}
    </dialog>
  )
}
