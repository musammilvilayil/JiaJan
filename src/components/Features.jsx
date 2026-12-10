import { PRODUCTS } from '../data/catalog'
import { useBag } from '../lib/bag'
import { rupees } from '../lib/order'
import { Link } from '../lib/router'
import { AddControl } from './Controls'
import { ProductCard } from './ProductCard'

const find = (slug) => PRODUCTS.find((p) => p.slug === slug)

export function Featured() {
  return (
    <section className="featured" aria-labelledby="featured-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="featured-title">Featured</h2>
          <Link to="/shop">See all {PRODUCTS.length} products</Link>
        </div>
        <ul className="grid grid-featured">
          {['velvet-red', 'redwood', 'papaya', 'shankupushpam'].map((slug) => <ProductCard key={slug} product={find(slug)} />)}
        </ul>
      </div>
    </section>
  )
}

const RANGES = [
  ['/shop?c=tint', 'Lip & cheek tints', 'Five shades, 8 g glass jars', 'wild-ruby'],
  ['/shop?c=soap', 'Herbal soaps', 'Four handmade bars', 'charcoal'],
]

export function Ranges() {
  return (
    <section className="wrap ranges" aria-label="Product ranges">
      {RANGES.map(([to, title, text, scene]) => (
        <Link key={to} to={to} className="range">
          <img src={`/img/scene/${scene}.webp`} alt="" loading="lazy" />
          <span>
            <strong>{title}</strong>
            {text}
          </span>
        </Link>
      ))}
    </section>
  )
}

export function Spotlight() {
  const product = find('velvet-red')
  const variant = product.variants[0]
  return (
    <section className="spotlight" aria-labelledby="spot-title">
      <div className="wrap split">
        <img className="split-photo" src="/img/scene/velvet-red.webp" width="850" height="794" alt="Velvet Red tint jars with gold lids" loading="lazy" />
        <div className="split-copy" data-product>
          <h2 id="spot-title">Velvet Red</h2>
          <p className="lede">{product.tagline}</p>
          <p>A herbal lip and cheek tint in a square glass jar. Apply evenly on lips or cheeks for a soft, tinted shine.</p>
          <dl className="facts">
            <div><dt>Net weight</dt><dd>{variant.weight}</dd></div>
            <div><dt>Shelf life</dt><dd>6 – 8 months</dd></div>
            <div><dt>Price</dt><dd>{rupees(variant.price)}</dd></div>
          </dl>
          <img hidden alt="" src={product.photo.small} />
          <div className="actions">
            <AddControl product={product} variant={variant} />
            <Link className="btn btn-primary" to="/product/velvet-red">Full details</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

const TRIO = ['papaya', 'ramacham', 'shankupushpam']

export function Trio() {
  const { add } = useBag()
  const soaps = TRIO.map(find)
  const total = soaps.reduce((sum, soap) => sum + soap.variants[0].price, 0)
  return (
    <section className="trio" aria-labelledby="trio-title">
      <div className="wrap">
        <h2 id="trio-title">The glow-boosting herbal trio</h2>
        <p>Handcrafted, pure, made for every skin type.</p>
        <ul>
          {soaps.map((soap) => (
            <li key={soap.slug}>
              <Link to={`/product/${soap.slug}`}>
                <img src={`/img/scene/${soap.slug}.webp`} alt="" loading="lazy" />
                <strong>{soap.name}</strong>
                <span>{soap.claims.join(' · ')}</span>
              </Link>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-light" onClick={() => soaps.forEach((soap) => add(soap.variants[0].sku))}>
          Add all three · {rupees(total)}
        </button>
      </div>
    </section>
  )
}

export function DetoxStory({ link = true }) {
  const soap = find('charcoal')
  return (
    <section className="detox" aria-labelledby="detox-title">
      <div className="wrap split">
        <div className="split-copy">
          <h2 id="detox-title">Struggling with oily, dull or acne-prone skin?</h2>
          <ul className="ticks">
            <li>Breakouts that keep coming back?</li>
            <li>Clogged pores?</li>
            <li>Skin feeling greasy by mid-day?</li>
            <li>Pollution making your skin look tired?</li>
          </ul>
          <h3>Activated charcoal works like a magnet</h3>
          <ul className="pills">
            {soap.claims.map((claim) => <li key={claim}>{claim}</li>)}
          </ul>
          <p>A clean canvas for healthier skin.</p>
          {link && <Link className="btn btn-light" to="/product/charcoal">See Charcoal Detox Soap</Link>}
        </div>
        <img className="split-photo" src="/img/scene/charcoal.webp" width="1000" height="563" alt="Charcoal Detox Soap bars with aloe vera and charcoal" loading="lazy" />
      </div>
    </section>
  )
}
