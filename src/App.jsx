import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { BagProvider, useBag } from './atelier/bagContext'
import { TopNav } from './ui/TopNav'
import { TrayHero } from './sections/TrayHero'
import { TintLineup } from './sections/TintLineup'
import { SoapShelf } from './sections/SoapShelf'
import { PackBoxBuilder } from './sections/PackBoxBuilder'
import { LookbookSection } from './sections/LookbookSection'
import { ProductInspector } from './ui/ProductInspector'
import { BagSheet } from './ui/BagSheet'

const TRACKED_IDS = ['hero', 'tints', 'soaps', 'pack-box', 'book']

function JiaJanStorefront() {
  const { drawerOpen } = useBag()
  const [activeSection, setActiveSection] = useState('hero')
  const [inspectedProduct, setInspectedProduct] = useState(null)
  const lenisRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 0.95,
      smoothWheel: true,
      touchMultiplier: 1.3,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause Lenis & lock body scroll cleanly whenever either modal/sheet is open
  useEffect(() => {
    const modalOpen = Boolean(inspectedProduct) || drawerOpen
    if (modalOpen) {
      document.documentElement.classList.add('drawer-lock')
      lenisRef.current?.stop()
    } else {
      document.documentElement.classList.remove('drawer-lock')
      lenisRef.current?.start()
    }
    return () => {
      document.documentElement.classList.remove('drawer-lock')
      lenisRef.current?.start()
    }
  }, [inspectedProduct, drawerOpen])

  // Gentle scroll-triggered editorial section reveal
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sections = document.querySelectorAll('.lineup-section, .shelf-section, .pack-section, .book-section')
    if (reduced || !('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    sections.forEach((el) => {
      el.classList.add('reveal-ready')
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let last = 'hero'
    let ticking = false

    const check = () => {
      ticking = false
      let current = 'hero'
      for (const id of TRACKED_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) {
          current = id
        }
      }
      if (current !== last) {
        last = current
        setActiveSection(current)
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(check)
      }
    }

    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    const navOffset = id === 'hero' ? 0 : window.innerWidth <= 640 ? -104 : -72
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: navOffset, duration: 0.9 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#tints">
        Skip to products
      </a>

      <TopNav activeSection={activeSection} onNavigate={navigate} />

      <main>
        <TrayHero onInspectProduct={setInspectedProduct} />
        <TintLineup onInspectProduct={setInspectedProduct} />
        <SoapShelf onInspectProduct={setInspectedProduct} />
        <PackBoxBuilder />
        <LookbookSection />
      </main>

      <ProductInspector
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
      />

      <BagSheet />
    </>
  )
}

export function App() {
  return (
    <BagProvider>
      <JiaJanStorefront />
    </BagProvider>
  )
}
