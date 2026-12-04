import { useEffect, useRef } from 'react'
import { isCalm, whileVisible } from '../lib/motion'

/**
 * Monsoon rain falling into the courtyard. Drops that reach the floor leave a ring.
 * It only runs while on screen, and stands still for anyone who asks for less motion.
 */
export function Rain() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas.getContext('2d')
    const dpr = Math.min(devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let floor = 0
    let drops = []
    let rings = []
    let raf = 0

    const drop = (anywhere) => ({
      x: Math.random() * (w + 120),
      y: anywhere ? Math.random() * h : -40 - Math.random() * 200,
      v: 13 + Math.random() * 9,
      l: 14 + Math.random() * 22,
      a: 0.16 + Math.random() * 0.3,
      end: floor + Math.random() * (h - floor),
    })

    const size = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      const f = canvas.parentElement.querySelector('.floor')
      floor = f ? f.offsetTop : h * 0.6
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      drops = Array.from({ length: Math.min(260, Math.round((w * h) / 7000)) }, () => drop(true))
      rings = []
      draw(false)
    }

    const draw = (move) => {
      g.clearRect(0, 0, w, h)
      g.lineCap = 'round'
      g.lineWidth = 1.1
      for (const d of drops) {
        g.strokeStyle = `rgba(226, 233, 242, ${d.a})`
        g.beginPath()
        g.moveTo(d.x, d.y)
        g.lineTo(d.x - d.l * 0.16, d.y + d.l)
        g.stroke()
        if (!move) continue
        d.y += d.v
        d.x -= d.v * 0.16
        if (d.y + d.l > d.end) {
          if (rings.length < 90) rings.push({ x: d.x, y: d.end, r: 1, a: 0.5 })
          Object.assign(d, drop(false))
        }
      }
      g.lineWidth = 1
      for (const ring of rings) {
        g.strokeStyle = `rgba(240, 226, 220, ${ring.a})`
        g.beginPath()
        g.ellipse(ring.x, ring.y, ring.r * 2.4, ring.r * 0.7, 0, 0, Math.PI * 2)
        g.stroke()
        if (move) { ring.r += 0.55; ring.a -= 0.025 }
      }
      if (move) rings = rings.filter((ring) => ring.a > 0)
    }

    const tick = () => { draw(true); raf = requestAnimationFrame(tick) }
    const start = () => { if (!raf && !isCalm()) raf = requestAnimationFrame(tick) }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    const watch = new ResizeObserver(size)
    watch.observe(canvas)
    const unwatch = whileVisible(canvas, start, stop, '0px')
    return () => { stop(); unwatch(); watch.disconnect() }
  }, [])

  return <canvas className="rain" ref={ref} aria-hidden="true" />
}
