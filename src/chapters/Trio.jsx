import { trio } from '../data/products'
import { useCart } from '../lib/cart'
import { gsap, useScene } from '../lib/motion'
import { Stand } from '../ui/Stand'
import { Lid } from '../ui/Lid'
import { Buy } from '../ui/Buy'
import { Plant } from '../ui/Plant'
import { Daylight } from '../ui/Daylight'
import './trio.css'

/** Afternoon. The "Glow Challenge" carousel, laid out on the floor: three bars, each by its plant. */
export function Trio() {
  const { has } = useCart()

  const root = useScene((q, { calm, root }) => {
    if (calm) return
    // The afternoon sun crosses the floor from one bar to the next.
    gsap.fromTo(q('.drift'), { xPercent: -95, skewX: 20 }, {
      xPercent: 95, skewX: -12, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section className="chapter afternoon" id="soaps" ref={root} aria-labelledby="soaps-title">
      <div className="wall">
        <div className="chapter-head">
          <span className="poster-no" aria-hidden="true">01\04</span>
          <h2 id="soaps-title">Your Glow Challenge</h2>
          <p className="lead">Meet our glow-boosting herbal trio.</p>
          <p className="caps">Handcrafted · Pure · Made for every skin type</p>
        </div>
      </div>

      <div className="floor">
        <Daylight />
        <ol className="trio">
          {trio.map((s) => (
            <li key={s.id} className={`soap ${s.plant}`}>
              <div className="soap-stage">
                <Plant kind={s.plant} />
                <Stand img={s.img} sizes="(min-width: 900px) 26vw, 80vw" alt={`${s.name} soaps, with their JiaJan labels`} ringed={has(s.id)} />
              </div>
              <Lid product={s} />
              <div className="soap-words">
                <p className="soap-line">{s.line}</p>
                <p className="caps">{s.claims.join(' · ')}</p>
                <p className="soap-note">{s.note}</p>
              </div>
              <Buy product={s} />
            </li>
          ))}
        </ol>
      </div>
      <p className="plinth caps">Handcrafted · Pure · Made for every skin type</p>
    </section>
  )
}
