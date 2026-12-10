import { useState } from 'react'
import { PRODUCTS } from '../data/catalog'
import { rupees } from '../lib/order'
import { Link } from '../lib/router'
import { AddControl, Photo } from './Controls'

// Each need points at a soap whose poster makes that claim.
const NEEDS = [
  ['Glow', 'papaya'],
  ['Brighter skin', 'shankupushpam'],
  ['Less tan', 'ramacham'],
  ['Oily or acne-prone', 'charcoal'],
]

export function Finder() {
  const [need, setNeed] = useState(0)
  const soap = PRODUCTS.find((p) => p.slug === NEEDS[need][1])
  const variant = soap.variants[0]

  return (
    <section className="finder" aria-labelledby="finder-title" style={{ '--c': soap.color }}>
      <div className="wrap">
        <h2 id="finder-title">What does your skin need?</h2>
        <div className="needs" role="group" aria-label="Skin need">
          {NEEDS.map(([label], i) => (
            <button key={label} type="button" className="need" aria-pressed={i === need} onClick={() => setNeed(i)}>
              {label}
            </button>
          ))}
        </div>

        <div className="match" key={soap.slug} data-product>
          <Link className="match-photo" to={`/product/${soap.slug}`} aria-label={`See ${soap.name} details`}>
            <Photo photo={soap.photo} alt="" sizes="(min-width: 760px) 500px, 86vw" />
          </Link>
          <div className="match-info" aria-live="polite">
            <h3>{soap.name}</h3>
            <p>{soap.tagline}</p>
            <ul>
              {soap.claims.map((claim) => <li key={claim}>{claim}</li>)}
            </ul>
            <p className="price">{rupees(variant.price)} · {variant.weight}</p>
            <AddControl product={soap} variant={variant} />
          </div>
        </div>
      </div>
    </section>
  )
}
