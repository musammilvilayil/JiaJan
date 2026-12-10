import { useCallback, useEffect, useState } from 'react'

// The open bag lives in the URL (#bag), so the phone's back button closes it.
const read = () => (window.location.hash === '#bag' ? 'bag' : '')

export function useOverlay() {
  const [overlay, setOverlay] = useState(read)

  useEffect(() => {
    const sync = () => setOverlay(read())
    const events = ['popstate', 'hashchange', 'route']
    events.forEach((name) => window.addEventListener(name, sync))
    return () => events.forEach((name) => window.removeEventListener(name, sync))
  }, [])

  const open = useCallback((name) => {
    const method = window.history.state?.overlay ? 'replaceState' : 'pushState'
    window.history[method]({ overlay: true }, '', `#${name}`)
    setOverlay(name)
  }, [])

  const close = useCallback(() => {
    if (window.history.state?.overlay) {
      window.history.back()
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    setOverlay('')
  }, [])

  return { overlay, open, close }
}
