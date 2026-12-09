import { useEffect, useRef, useState } from 'react'
import { CHARCOAL_DETOX, HERBAL_BARS, HOUSE, SHADES, TINT_COMMON } from '../atelier/catalog'
import { buildWhatsAppLink, formatINR } from '../atelier/whatsapp'
import { ArrowLeftIcon, ArrowRightIcon, PhoneIcon, WhatsAppIcon } from '../ui/Icons'

const CHAPTERS = [
  { id: 'story', label: 'Our Story' },
  { id: 'labels', label: 'Tint Labels' },
  { id: 'glow', label: 'Glow Challenge' },
  { id: 'charcoal', label: 'Charcoal Detox' },
  { id: 'film', label: 'Watch Film' },
]

function SpreadLeft({ idx }) {
  if (idx === 0) {
    return (
      <div className="book-story-left">
        <img
          className="book-seal-img"
          src={HOUSE.seals.gold}
          srcSet={`${HOUSE.seals.goldSm} 256w, ${HOUSE.seals.gold} 512w`}
          sizes="150px"
          width="150"
          height="150"
          loading="lazy"
          alt="JiaJan Homemade Products gold circular seal"
        />
        <p className="book-red-kicker">NATURE IN HOME</p>
        <h3>{HOUSE.storyOpening}</h3>
        <p>{HOUSE.storyPromise}</p>
        <p className="book-mantra">{HOUSE.mantra.join(' · ')}</p>
      </div>
    )
  }

  if (idx === 1) {
    return (
      <div className="book-photo-left">
        <div className="book-label-pair">
          <figure>
            <img src={SHADES[2].labelPhoto.base} width="240" height="252" loading="lazy" alt="Redwood printed jar base label" />
            <figcaption>Redwood · MRP ₹200</figcaption>
          </figure>
          <figure>
            <img src={SHADES[3].labelPhoto.base} width="240" height="260" loading="lazy" alt="Velvet Red printed jar base label" />
            <figcaption>Velvet Red · MRP ₹200</figcaption>
          </figure>
        </div>
        <p className="book-caption-note">
          Actual printed bottom labels from JiaJan’s 8 g square glass jars.
        </p>
      </div>
    )
  }

  if (idx === 2) {
    return (
      <div className="book-photo-left">
        <img
          className="book-hero-soap"
          src={HERBAL_BARS[0].photo.base}
          width={HERBAL_BARS[0].photo.width}
          height={HERBAL_BARS[0].photo.height}
          loading="lazy"
          alt="Papaya Herbal Bar handmade soaps"
        />
        <p className="book-red-kicker">YOUR GLOW CHALLENGE</p>
        <h3>Meet our glow-boosting herbal trio.</h3>
        <p>Handcrafted · Pure · Made for every skin type.</p>
      </div>
    )
  }

  if (idx === 3) {
    return (
      <div className="book-photo-left">
        <img
          className="book-hero-soap"
          src={CHARCOAL_DETOX.photo.base}
          width={CHARCOAL_DETOX.photo.width}
          height={CHARCOAL_DETOX.photo.height}
          loading="lazy"
          alt="Charcoal Detox Soap stacked bars"
        />
        <p className="book-red-kicker">DEEP PORE DETOX</p>
        <h3>{CHARCOAL_DETOX.concernsHeading}</h3>
        <p>{CHARCOAL_DETOX.concernsClosing}</p>
      </div>
    )
  }

  return (
    <div className="book-film-left" onClick={(e) => e.stopPropagation()}>
      <video
        className="book-video"
        src="/video/jiajan-atelier.mp4"
        poster="/video/jiajan-poster.jpg"
        controls
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="JiaJan handmade herbal tints and soaps short reel"
      />
      <p className="book-caption-note">
        12-second reel featuring JiaJan’s real jars, printed labels &amp; handmade soaps.
      </p>
    </div>
  )
}

function SpreadRight({ idx }) {
  if (idx === 0) {
    return (
      <div className="book-list-right">
        <p className="book-chapter-tag">CHAPTER I — INDEX</p>
        <h3>The JiaJan Collection</h3>
        <p className="book-italic-sub">Made by hand at home in Chelamattom, Perumbavoor</p>
        <ul className="dotted-menu">
          {SHADES.map((s) => (
            <li key={s.sku}>
              <div className="dotted-row">
                <strong>{s.title} Lip &amp; Cheek Tint</strong>
                <span className="dots" aria-hidden="true" />
                <b>{s.mrp ? formatINR(s.mrp) : 'Ask price'}</b>
              </div>
              <small>{s.weight} · {s.tagline}</small>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (idx === 1) {
    return (
      <div className="book-list-right">
        <p className="book-chapter-tag">CHAPTER II — JAR LABEL</p>
        <h3>How to Use &amp; Care</h3>
        <p className="book-italic-sub">Word-for-word from the printed jar label</p>
        <dl className="book-dl">
          <div>
            <dt>Lid wording</dt>
            <dd>{TINT_COMMON.lidPromise} · Handcrafted by: JiaJan</dd>
          </div>
          <div>
            <dt>How to use</dt>
            <dd>{TINT_COMMON.howToUse}</dd>
          </div>
          <div>
            <dt>Storage</dt>
            <dd>{TINT_COMMON.storage}</dd>
          </div>
          <div>
            <dt>Shelf life &amp; net weight</dt>
            <dd>{TINT_COMMON.shelfLife} · {TINT_COMMON.weight}</dd>
          </div>
          <div>
            <dt>Unpriced shades</dt>
            <dd>Classic Red, Dusty Rose &amp; Wild Ruby do not print a price yet — ask JiaJan on WhatsApp.</dd>
          </div>
        </dl>
      </div>
    )
  }

  if (idx === 2) {
    return (
      <div className="book-list-right">
        <p className="book-chapter-tag">CHAPTER III — HERBAL BARS</p>
        <h3>The Glow Trio</h3>
        <p className="book-italic-sub">100 g handmade bars · Gentle for all skin types</p>
        <ul className="dotted-menu">
          {HERBAL_BARS.map((b) => (
            <li key={b.sku}>
              <div className="dotted-row">
                <strong>{b.title}</strong>
                <span className="dots" aria-hidden="true" />
                <b>{formatINR(b.mrp)}</b>
              </div>
              <small>{b.benefits.join(' · ')} — {b.ritualNote}</small>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (idx === 3) {
    return (
      <div className="book-list-right">
        <p className="book-chapter-tag">CHAPTER IV — CHARCOAL</p>
        <h3>{CHARCOAL_DETOX.actionHeading}</h3>
        <p className="book-italic-sub">{CHARCOAL_DETOX.actionIntro}</p>
        <ul className="book-bullets">
          {CHARCOAL_DETOX.actions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <ul className="dotted-menu" style={{ marginTop: '16px' }}>
          {CHARCOAL_DETOX.variants.map((v) => (
            <li key={v.sku}>
              <div className="dotted-row">
                <strong>Charcoal Detox Soap ({v.weight})</strong>
                <span className="dots" aria-hidden="true" />
                <b>{formatINR(v.mrp)}</b>
              </div>
              <small>{CHARCOAL_DETOX.claims.join(' · ')}</small>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="book-list-right">
      <p className="book-chapter-tag">CHAPTER V — DIRECT ORDER</p>
      <h3>Order on WhatsApp</h3>
      <p className="book-italic-sub">No online payment needed — confirm straight with JiaJan</p>
      <dl className="book-dl">
        <div>
          <dt>Where it’s made</dt>
          <dd>{HOUSE.addressLines.join(', ')}</dd>
        </div>
        <div>
          <dt>Phone &amp; WhatsApp</dt>
          <dd>{HOUSE.phoneDisplay}</dd>
        </div>
        <div>
          <dt>How ordering works</dt>
          <dd>Pick shades or soaps anywhere on this page, fill in your town and 6-digit pincode, and send the pre-written WhatsApp message.</dd>
        </div>
      </dl>
    </div>
  )
}

/**
 * Real physical 3D page-turning booklet (4 double-sided hinged paper leaves):
 *  - Click the right page corner or next arrow to physically flip a page left (-180deg)
 *  - Click the left page or prev arrow to flip a page back right (0deg)
 *  - Click any chapter pill to riffle sequentially through intermediate leaves
 */
export function LookbookSection() {
  const totalLeaves = CHAPTERS.length - 1 // 4 double-sided leaves -> 5 open spreads
  const rightZ = (i) => 10 + (totalLeaves - i) // 14, 13, 12, 11
  const leftZ = (i) => 2 + i // 2, 3, 4, 5

  const [spread, setSpread] = useState(0)
  const [turned, setTurned] = useState(() => Array(totalLeaves).fill(false))
  const [leafZ, setLeafZ] = useState(() =>
    Array.from({ length: totalLeaves }, (_, i) => rightZ(i))
  )
  const [turningSet, setTurningSet] = useState(() => new Set())
  const [mobileFlipDir, setMobileFlipDir] = useState('next')
  const sectionRef = useRef(null)
  const timersRef = useRef([])
  const spreadRef = useRef(0)
  const touchStartRef = useRef(null)
  const chaptersRef = useRef(null)
  const chapterBtnsRef = useRef([])
  const hasInteractedRef = useRef(false)

  useEffect(() => {
    spreadRef.current = spread
    // Auto-pause film if the user turns away from Chapter 5
    if (spread !== CHAPTERS.length - 1 && sectionRef.current) {
      sectionRef.current.querySelectorAll('video').forEach((vid) => {
        if (!vid.paused) vid.pause()
      })
    }
    if (!hasInteractedRef.current) return
    const bar = chaptersRef.current
    const activeBtn = chapterBtnsRef.current[spread]
    if (bar && activeBtn) {
      const barRect = bar.getBoundingClientRect()
      const btnRect = activeBtn.getBoundingClientRect()
      const btnLeftInBar = btnRect.left - barRect.left + bar.scrollLeft
      const targetLeft = btnLeftInBar - (bar.clientWidth - btnRect.width) / 2
      bar.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
    }
  }, [spread])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  const flipToSpread = (targetIdx) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, targetIdx))
    const current = spreadRef.current
    if (clamped === current) return

    timersRef.current.forEach((t) => window.clearTimeout(t))
    timersRef.current = []

    const forward = clamped > current
    hasInteractedRef.current = true
    setMobileFlipDir(forward ? 'next' : 'prev')
    setSpread(clamped)
    spreadRef.current = clamped

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      setTurned(Array.from({ length: totalLeaves }, (_, i) => i < clamped))
      setLeafZ(
        Array.from({ length: totalLeaves }, (_, i) =>
          i < clamped ? leftZ(i) : rightZ(i)
        )
      )
      setTurningSet(new Set())
      return
    }

    // Settle any non-moving leaves immediately so repeated rapid clicks stay clean
    const movingIndices = []
    if (forward) {
      for (let i = current; i < clamped; i++) movingIndices.push(i)
    } else {
      for (let i = current - 1; i >= clamped; i--) movingIndices.push(i)
    }

    const movingLookup = new Set(movingIndices)
    setTurned((prevTurned) =>
      prevTurned.map((val, i) => (movingLookup.has(i) ? val : i < clamped))
    )
    setLeafZ((prevZ) =>
      prevZ.map((val, i) =>
        movingLookup.has(i) ? (forward ? rightZ(i) : leftZ(i)) : i < clamped ? leftZ(i) : rightZ(i)
      )
    )
    setTurningSet(new Set(movingIndices))

    const STAGGER_MS = 140
    const FLIP_MS = 740
    const MIDPOINT_MS = 340

    movingIndices.forEach((leafIdx, step) => {
      const startDelay = step * STAGGER_MS

      // Start this leaf rotating
      const startTimer = window.setTimeout(() => {
        setTurned((prevTurned) => {
          const nextTurned = [...prevTurned]
          nextTurned[leafIdx] = forward
          return nextTurned
        })
      }, startDelay)
      timersRef.current.push(startTimer)

      // Swap z-index right as this leaf passes perpendicular (-90deg)
      const midTimer = window.setTimeout(() => {
        setLeafZ((prevZ) => {
          const nextZ = [...prevZ]
          nextZ[leafIdx] = forward ? leftZ(leafIdx) : rightZ(leafIdx)
          return nextZ
        })
      }, startDelay + MIDPOINT_MS)
      timersRef.current.push(midTimer)

      // Mark this leaf settled once rotation finishes
      const endTimer = window.setTimeout(() => {
        setTurningSet((prevSet) => {
          const nextSet = new Set(prevSet)
          nextSet.delete(leafIdx)
          return nextSet
        })
      }, startDelay + FLIP_MS)
      timersRef.current.push(endTimer)
    })
  }

  const prev = () => flipToSpread(spread - 1)
  const next = () => flipToSpread(spread + 1)

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    }
  }

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y
    touchStartRef.current = null
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) next()
      else prev()
    }
  }

  return (
    <>
      <section ref={sectionRef} className="book-section" id="book" aria-labelledby="book-title">
        <div className="wrap">
          <header className="book-head">
            <p className="kicker-plain">04 · PRINTED LABELS &amp; STORY</p>
            <h2 id="book-title" className="split-heading">
              <strong>Open the</strong> <em>lookbook</em>
            </h2>
            <p className="book-turn-hint hand">
              <span className="hint-desktop">
                Click a page corner or pick a chapter to flip through
              </span>
              <span className="hint-mobile">
                Swipe the page or tap below to flip through
              </span>
            </p>
          </header>

          {/* DESKTOP & TABLET: True 3D Hinged Double-Sided Page-Turning Book */}
          <div className="flipbook-scene">
            <div className="flipbook-cover">
              {/* Woven ruby silk bookmark ribbon tucked into spine */}
              <div className="book-ribbon" aria-hidden="true" />
              {/* Left & right stacked paper-block edge thickness */}
              <div className="book-edge book-edge--left" aria-hidden="true" />
              <div className="book-edge book-edge--right" aria-hidden="true" />
              {/* Central binding crease shadow */}
              <div className="book-spine-crease" aria-hidden="true" />

              {/* FIXED LEFT BASE PAGE (Spread 0 Left) */}
              <div className="book-base-page book-base-page--left">
                <SpreadLeft idx={0} />
                <span className="book-page-no">01</span>
              </div>

              {/* FIXED RIGHT BASE PAGE (Last Spread Right) */}
              <div className="book-base-page book-base-page--right">
                <SpreadRight idx={CHAPTERS.length - 1} />
                <span className="book-page-no">
                  {String(CHAPTERS.length * 2).padStart(2, '0')}
                </span>
              </div>

              {/* 4 PHYSICAL DOUBLE-SIDED HINGED PAPER LEAVES */}
              {Array.from({ length: totalLeaves }, (_, i) => {
                const isTurned = turned[i]
                const isTurning = turningSet.has(i)
                const isTopRight = !isTurning && i === spread
                const isTopLeft = !isTurning && i === spread - 1

                return (
                  <div
                    key={i}
                    className={`book-leaf${isTurned ? ' is-turned' : ''}${isTopRight ? ' is-top-right' : ''}${isTopLeft ? ' is-top-left' : ''}${isTurning ? ' is-turning' : ''}`}
                    style={{ zIndex: leafZ[i] }}
                  >
                    {/* FRONT FACE = Right page of Spread i */}
                    <div
                      className="leaf-face leaf-face--front"
                      onClick={isTopRight ? next : undefined}
                      role={isTopRight ? 'button' : undefined}
                      tabIndex={isTopRight ? 0 : undefined}
                      aria-label={isTopRight ? `Turn to ${CHAPTERS[i + 1].label}` : undefined}
                      onKeyDown={
                        isTopRight
                          ? (e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                next()
                              }
                            }
                          : undefined
                      }
                    >
                      <SpreadRight idx={i} />
                      <span className="book-page-no">
                        {String(i * 2 + 2).padStart(2, '0')}
                      </span>
                      {isTopRight && (
                        <>
                          <span className="page-corner-fold page-corner-fold--right" aria-hidden="true" />
                          <span className="page-corner-cue" aria-hidden="true">
                            Turn page →
                          </span>
                        </>
                      )}
                      <span className="leaf-shadow-overlay" aria-hidden="true" />
                    </div>

                    {/* BACK FACE = Left page of Spread i + 1 */}
                    <div
                      className="leaf-face leaf-face--back"
                      onClick={isTopLeft ? prev : undefined}
                      role={isTopLeft ? 'button' : undefined}
                      tabIndex={isTopLeft ? 0 : undefined}
                      aria-label={isTopLeft ? `Turn back to ${CHAPTERS[i].label}` : undefined}
                      onKeyDown={
                        isTopLeft
                          ? (e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                prev()
                              }
                            }
                          : undefined
                      }
                    >
                      <SpreadLeft idx={i + 1} />
                      <span className="book-page-no">
                        {String(i * 2 + 3).padStart(2, '0')}
                      </span>
                      {isTopLeft && (
                        <>
                          <span className="page-corner-fold page-corner-fold--left" aria-hidden="true" />
                          <span className="page-corner-cue page-corner-cue--left" aria-hidden="true">
                            ← Prev page
                          </span>
                        </>
                      )}
                      <span className="leaf-shadow-overlay" aria-hidden="true" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* MOBILE: Crisp 3D Page-Flipping Single-Column Sheet with Swipe + Tap Controls */}
          <div
            className="mobile-flipbook"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              key={`${spread}-${mobileFlipDir}`}
              className={`mobile-book-sheet flip-${mobileFlipDir}`}
            >
              <div className="mobile-book-top">
                <SpreadLeft idx={spread} />
              </div>
              <div className="mobile-book-bottom">
                <SpreadRight idx={spread} />
              </div>
              <div className="mobile-book-foot">
                <button
                  type="button"
                  className="mobile-turn-btn"
                  onClick={prev}
                  disabled={spread === 0}
                >
                  ← Prev
                </button>
                <span className="mobile-book-page-tag">
                  Page {spread + 1} / {CHAPTERS.length}
                </span>
                <button
                  type="button"
                  className="mobile-turn-btn"
                  onClick={next}
                  disabled={spread === CHAPTERS.length - 1}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>

          {/* Booklet Chapter Pill Bar */}
          <div className="book-nav-bar">
            <button
              type="button"
              className="book-arrow"
              onClick={prev}
              disabled={spread === 0}
              aria-label="Turn to previous lookbook spread"
            >
              <ArrowLeftIcon size={16} />
            </button>

            <div
              ref={chaptersRef}
              className="book-chapters"
              role="tablist"
              aria-label="Lookbook chapters"
            >
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  ref={(el) => {
                    chapterBtnsRef.current[idx] = el
                  }}
                  type="button"
                  role="tab"
                  aria-selected={idx === spread}
                  className={idx === spread ? 'is-on' : ''}
                  onClick={() => flipToSpread(idx)}
                >
                  {ch.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="book-arrow"
              onClick={next}
              disabled={spread === CHAPTERS.length - 1}
              aria-label="Turn to next lookbook spread"
            >
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Warm Grounded Roasted-Espresso Footer */}
      <footer className="site-footer" id="story-footer">
        <div className="wrap footer-inner">
          <div className="footer-left">
            <img
              src={HOUSE.seals.goldSm}
              width="92"
              height="92"
              loading="lazy"
              alt="JiaJan Homemade Products seal"
            />
            <div>
              <h2>{HOUSE.motto}.</h2>
              <p>
                {HOUSE.storyOpening} {HOUSE.storyPromise}
              </p>
              <span className="footer-mantra">{HOUSE.mantra.join(' · ')}</span>
            </div>
          </div>

          <address className="footer-address">
            <strong>{HOUSE.brand}</strong>
            {HOUSE.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span>Phone &amp; WhatsApp: {HOUSE.phoneDisplay}</span>
            <div className="footer-ctas">
              <a
                className="footer-wa-btn"
                href={buildWhatsAppLink('Hello JiaJan, I would like to place an enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                <span>Message on WhatsApp</span>
              </a>
              <a className="footer-call-btn" href={`tel:${HOUSE.phoneHref}`}>
                <PhoneIcon size={15} />
                <span>Call {HOUSE.phoneDisplay}</span>
              </a>
            </div>
          </address>
        </div>

        <div className="wrap footer-legal">
          <span>
            Every price, weight, and claim on this site follows JiaJan’s own
            printed labels and posters.
          </span>
          <span>Unpriced tint shades are confirmed directly on WhatsApp.</span>
        </div>
      </footer>
    </>
  )
}
