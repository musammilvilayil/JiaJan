import { useState } from 'react'
import { byId, tints } from '../data/products'
import { useCart } from '../lib/cart'
import { gsap, goTo, useScene } from '../lib/motion'
import { Stand, Pic } from '../ui/Stand'
import { Lid, pad } from '../ui/Lid'
import { Buy } from '../ui/Buy'
import { Daylight } from '../ui/Daylight'
import './courtyard.css'

// The page runs through one day in the courtyard.
const day = [
  { href: '#tints', label: 'Lip & cheek tints', time: 'Morning' },
  { href: '#soaps', label: 'Herbal soaps', time: 'Afternoon' },
  { href: '#charcoal', label: 'Charcoal detox', time: 'Monsoon' },
  { href: '#story', label: 'Our story', time: 'Evening' },
]

/**
 * Morning. The five tints stand on the red-oxide floor. Tapping a jar walks the light to it,
 * the floor throws back its colour, and its lid label lies beside it with every printed fact.
 */
export function Courtyard() {
  const [pick, setPick] = useState('redwood')
  const { has } = useCart()
  const chosen = byId[pick]

  const root = useScene((q, { calm, root }) => {
    if (calm) return
    // The sun comes in over the roof and settles on the jar picked first.
    gsap.from(q('.sun'), { xPercent: -340, opacity: 0, duration: 2, ease: 'expo.out', delay: 0.2 })
    // As the morning goes, the light square leans.
    gsap.to(q('.drift'), { skewX: -16, xPercent: 22, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } })
  })

  return (
    <section className="chapter court" id="tints" ref={root} style={{ '--tint': chosen.tint }} aria-labelledby="court-title">
      <div className="wall">
        <img
          className="seal"
          src="/img/brand/logo-gold-512.webp"
          srcSet="/img/brand/logo-gold-256.webp 256w, /img/brand/logo-gold-512.webp 512w"
          sizes="(min-width: 900px) 12vw, 84px"
          width="512"
          height="512"
          alt="JiaJan, homemade products"
          fetchPriority="high"
        />
        <div className="court-words">
          <h1 id="court-title">Nature in Home.</h1>
          <p>Herbal lip and cheek tints and herbal soaps, made by hand at home in Chelamattom, Perumbavoor.</p>
        </div>
        <nav className="day" aria-label="The courtyard from morning to evening">
          <ol>
            {day.map((d, i) => (
              <li key={d.href}>
                <a href={d.href} onClick={(e) => { e.preventDefault(); goTo(d.href) }} aria-current={i === 0 ? 'location' : undefined}>
                  <span className="day-no" aria-hidden="true">{pad(i + 1)}</span>
                  <span className="day-what">{d.label}</span>
                  <span className="day-time">{d.time}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="floor">
        <div className="shelf" role="group" aria-label="Choose a shade" style={{ '--at': tints.indexOf(chosen) }}>
          <Daylight />
          {tints.map((t) => (
            <button type="button" key={t.id} className="jar" aria-pressed={t.id === pick} onClick={() => setPick(t.id)} style={{ '--s': t.size }}>
              <Stand img={t.img} sizes="(min-width: 900px) 13vw, 24vw" eager ringed={has(t.id)} />
              <span className="jar-name">
                <span className="jar-no" aria-hidden="true">{pad(t.no)}\05</span>
                {t.name}
                {has(t.id) && <span className="sr">, in your basket</span>}
              </span>
            </button>
          ))}
        </div>

        <div className="pick">
          <Lid product={chosen} as="h2" key={chosen.id} />
          <div className="pick-act">
            <p className="pick-line">{chosen.line}</p>
            <p className="caps">100% Natural · Moisturizing · Lip-safe</p>
            <Buy product={chosen} />
            {chosen.label && (
              <figure className="pick-label">
                <Pic img={chosen.label} sizes="120px" alt={`The ${chosen.name} jar with its label: how to use, storage, shelf life, net weight 8 g and MRP ₹200.`} />
                <figcaption>The jar label, as printed</figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>

      <p className="plinth caps">100% Herbal | Chemical-free | Handcrafted</p>
    </section>
  )
}
