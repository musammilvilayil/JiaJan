import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, useGSAP }

export const DESK = '(min-width: 900px)'
export const CALM = '(prefers-reduced-motion: reduce)'
export const isCalm = () => matchMedia(CALM).matches

/**
 * One scroll scene. `build(q, { desk, calm, root })` runs again whenever the
 * breakpoint or the reduced-motion setting changes, and cleans up after itself.
 */
export function useScene(build, deps = []) {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add({ desk: DESK, hand: '(max-width: 899px)', calm: CALM }, (ctx) =>
      build(gsap.utils.selector(root), { ...ctx.conditions, root: root.current }))
    return () => mm.revert()
  }, { scope: root, dependencies: deps, revertOnUpdate: true })
  return root
}

/** Runs `on()`/`off()` as an element enters or leaves the viewport. */
export function whileVisible(el, on, off, margin = '15%') {
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? on() : off()), { rootMargin: margin })
  io.observe(el)
  return () => io.disconnect()
}

/** Refresh scroll maths once late layout (fonts, fitted headlines) has settled. */
let queued
export function settle() {
  clearTimeout(queued)
  queued = setTimeout(() => ScrollTrigger.refresh(), 120)
}

/**
 * Smooth scroll to a section. A ScrollTrigger refresh (late image, resize, closing a sheet)
 * cancels a smooth scroll halfway, so keep going until we land or the visitor takes over.
 */
let trip = 0
export function goTo(hash, wait = 25) {
  const el = document.querySelector(hash)
  // Right after load the chapter may still be on its way (see useChapters in App).
  if (!el) { if (wait) setTimeout(() => goTo(hash, wait - 1), 120); return }
  const id = ++trip
  const left = () => Math.round(el.getBoundingClientRect().top)
  const step = () => scrollTo({ top: left() + scrollY, behavior: isCalm() ? 'auto' : 'smooth' })
  const stop = () => { trip++ }
  const input = ['wheel', 'touchstart', 'keydown', 'pointerdown']
  input.forEach((e) => addEventListener(e, stop, { once: true, passive: true }))
  let last = scrollY
  let still = 0
  let tries = 0
  step()
  const watch = setInterval(() => {
    still = scrollY === last ? still + 1 : 0
    last = scrollY
    const there = Math.abs(left()) < 3 || scrollY >= document.documentElement.scrollHeight - innerHeight - 2
    if (id !== trip || (there && still > 1) || tries > 4) {
      clearInterval(watch)
      input.forEach((e) => removeEventListener(e, stop))
    } else if (still > 1) {
      tries++
      still = 0
      step()
    }
  }, 90)
}
