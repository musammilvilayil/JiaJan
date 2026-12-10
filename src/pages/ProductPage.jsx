import { useState } from 'react'
import { PRODUCTS, TINTS } from '../data/catalog'
import { fullName, priceLabel, whatsappLink } from '../lib/order'
import { Link } from '../lib/router'
import { useBag } from '../lib/bag'
import { AddControl, Price } from '../components/Controls'
import { ProductCard } from '../components/ProductCard'
import { DetoxStory } from '../components/Features'

function pictures(product) {
  return [
    { id: 'main', label: product.kind === 'tint' ? 'Inside the jar' : 'The bars', src: product.photo.src, cutout: true },
    { id: 'scene', label: 'Styled', src: `/img/scene/${product.slug}.webp` },
    ...(product.label ? [{ id: 'label', label: 'Label', src: product.label.src, cutout: true }] : []),
  ]
}

function Gallery({ product }) {
  const list = pictures(product)
  const [active, setActive] = useState(0)
  const picture = list[active]

  return (
    <div className="gallery">
      <div className={`gallery-main${picture.cutout ? ' is-cutout' : ''}`}>
        <img key={picture.id} src={picture.src} alt={`${fullName(product)}: ${picture.label.toLowerCase()}`} />
      </div>
      <div className="thumbs" role="group" aria-label="Pictures">
        {list.map((item, i) => (
          <button key={item.id} type="button" aria-pressed={i === active} aria-label={item.label} onClick={() => setActive(i)}>
            <img src={item.src} alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}

export function ProductPage({ product, onBag }) {
  const [sku, setSku] = useState(product.variants[0].sku)
  const { count } = useBag()
  const variant = product.variants.find((v) => v.sku === sku)
  const isTint = product.kind === 'tint'
  const related = PRODUCTS.filter((p) => p.kind === product.kind && p.slug !== product.slug).slice(0, 4)
  const question = whatsappLink(`Hello JiaJan, I have a question about ${fullName(product)} (${variant.weight}).`)

  return (
    <div style={{ '--c': product.color }}>
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/shop?c=${product.kind}`}>{isTint ? 'Tints' : 'Soaps'}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="wrap product">
        <Gallery product={product} />

        <div className="buy" data-product>
          <img hidden alt="" src={product.photo.small} />
          <p className="meta">{product.type}</p>
          <h1>{product.name}</h1>
          <p className="lede">{product.tagline}</p>

          <p className="price price-big">
            <Price product={product} variant={variant} />
            <span>{variant.weight}</span>
          </p>

          {isTint && (
            <div className="shade-links">
              <p>Shade: <strong>{product.name}</strong></p>
              <div>
                {TINTS.map((tint) => (
                  <Link key={tint.slug} to={`/product/${tint.slug}`} style={{ '--shade': tint.color }} aria-label={tint.name} aria-current={tint.slug === product.slug ? 'true' : undefined} />
                ))}
              </div>
            </div>
          )}

          {product.variants.length > 1 && (
            <div className="chips" role="group" aria-label="Size">
              {product.variants.map((v) => (
                <button key={v.sku} type="button" className="chip" aria-pressed={v.sku === sku} onClick={() => setSku(v.sku)}>
                  {v.weight} · {priceLabel(v.price)}
                </button>
              ))}
            </div>
          )}

          <div className="actions">
            <AddControl key={variant.sku} product={product} variant={variant} />
            {count > 0 && <button type="button" className="btn btn-primary" onClick={onBag}>View bag ({count})</button>}
          </div>
          <a className="btn btn-line" href={question} target="_blank" rel="noreferrer">Ask about this on WhatsApp</a>

          <ul className="pills">
            {product.claims.map((claim) => <li key={claim}>{claim}</li>)}
          </ul>

          <div className="accordion">
            <details open>
              <summary>Product details</summary>
              <dl>
                <div><dt>Type</dt><dd>{isTint ? 'Herbal lip & cheek tint' : product.type}</dd></div>
                <div><dt>Net weight</dt><dd>{product.variants.map((v) => v.weight).join(' or ')}</dd></div>
                {product.details.map(([term, text]) => (
                  <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
                ))}
                <div><dt>Made by</dt><dd>JiaJan, Chelamattom, Perumbavoor</dd></div>
              </dl>
            </details>
            <details>
              <summary>The JiaJan promise</summary>
              <p>{isTint ? '100% herbal, chemical-free and handcrafted.' : 'Handmade and pure, for every skin type.'} Nature in Home.</p>
            </details>
            <details>
              <summary>Ordering and payment</summary>
              <p>Add to your bag, fill in your name, town and PIN code, and send the order on WhatsApp. There is no online payment: you confirm payment and delivery in the chat.</p>
            </details>
          </div>
        </div>
      </div>

      {product.slug === 'charcoal' ? (
        <DetoxStory link={false} />
      ) : (
        <section className="band" aria-label={`About ${product.name}`}>
          <div className="wrap split">
            <img className="split-photo" src={`/img/scene/${product.slug}.webp`} alt="" loading="lazy" />
            <div className="split-copy">
              <h2>{product.tagline}</h2>
              <ul className="ticks">
                {product.claims.map((claim) => <li key={claim}>{claim}</li>)}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="featured" aria-labelledby="related-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="related-title">{isTint ? 'More shades' : 'More soaps'}</h2>
            <Link to="/shop">Shop all</Link>
          </div>
          <ul className="grid grid-featured">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </ul>
        </div>
      </section>
    </div>
  )
}
