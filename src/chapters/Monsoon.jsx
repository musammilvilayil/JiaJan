import { useState } from 'react'
import { byId, charcoal, charcoalSizes } from '../data/products'
import { useCart } from '../lib/cart'
import { rupees } from '../lib/order'
import { gsap, useScene } from '../lib/motion'
import { Stand } from '../ui/Stand'
import { Lid } from '../ui/Lid'
import { Buy } from '../ui/Buy'
import { Rain } from '../ui/Rain'
import { Daylight } from '../ui/Daylight'
import './monsoon.css'

/** Monsoon. Rain falls into the courtyard, the floor turns wet, and the charcoal bar stands in it. */
export function Monsoon() {
  const [size, setSize] = useState(charcoalSizes[0].id)
  const { has } = useCart()
  const chosen = byId[size]

  const root = useScene((q, { calm, root }) => {
    if (calm) return
    // A grey break in the cloud drifts over the wet floor.
    gsap.fromTo(q('.drift'), { xPercent: -50 }, {
      xPercent: 50, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section className="chapter monsoon" id="charcoal" ref={root} aria-labelledby="charcoal-title">
      <Rain />
      <div className="wall">
        <div className="oily">
          <h2 id="charcoal-title">Struggling with oily, dull, or acne-prone skin?</h2>
          <ul>
            <li>Breakouts that keep coming back?</li>
            <li>Clogged pores?</li>
            <li>Skin feeling greasy by mid-day?</li>
            <li>Pollution making your skin look tired?</li>
          </ul>
          <p className="caps">You’re not alone. Let’s fix it.</p>
        </div>
        <div className="detox">
          <h3>Your skin needs a deep detox.</h3>
          <p>Activated charcoal works like a magnet:</p>
          <ul>
            <li>Pulls out dirt &amp; impurities</li>
            <li>Controls excess oil</li>
            <li>Cleans pores deeply</li>
            <li>Helps reduce acne</li>
          </ul>
          <p className="caps">A clean canvas for healthier skin.</p>
        </div>
      </div>

      <div className="floor">
        <Daylight className="grey" />
        <div className="charcoal-stage">
          <Stand img={charcoal.img} sizes="(min-width: 900px) 40vw, 86vw" alt="A stack of Charcoal Detox Soap bars and one bar with its JiaJan label" ringed={has('charcoal')} />
        </div>
        <div className="charcoal-info">
          <p className="intro">Introducing our</p>
          <Lid product={chosen} key={chosen.id} />
          <fieldset className="sizes">
            <legend className="sr">Size</legend>
            {charcoalSizes.map((s) => (
              <label key={s.id}>
                <input type="radio" name="charcoal-size" value={s.id} checked={s.id === size} onChange={() => setSize(s.id)} />
                <span>{s.weight} · {rupees(s.price)}</span>
              </label>
            ))}
          </fieldset>
          <div className="soap-words">
            <p className="soap-line">{charcoal.line}</p>
            <p className="caps">{charcoal.claims.join(' · ')}</p>
          </div>
          <Buy product={chosen} />
        </div>
      </div>
      <p className="plinth caps">DM to order | Handmade with love</p>
    </section>
  )
}
