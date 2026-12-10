import { useEffect, useState } from 'react'
import { PRODUCTS } from '../data/catalog'
import FlexCarousel from './FlexCarousel/FlexCarousel'
import { PosterCard } from './PosterCard'

// Velvet Red opens the row.
const first = PRODUCTS.findIndex((p) => p.slug === 'velvet-red')
const ROW = [...PRODUCTS.slice(first), ...PRODUCTS.slice(0, first)]
const ITEMS = ROW.map((product) => ({
  src: `/img/posters/large/${product.slug}.webp`,
  alt: `${product.name} poster`,
  title: product.name,
}))

const PHONE = '(max-width: 699px)'

export function Hero() {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(null)
  const [flat, setFlat] = useState(false)
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches)

  useEffect(() => {
    const query = window.matchMedia(PHONE)
    const sync = () => setPhone(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  return (
    <section className="hero" aria-labelledby="hero-title" style={{ '--shade': ROW[index].color }}>
      <div className="hero-bg" aria-hidden="true">
        {ROW.map((product, i) => (
          <img key={product.slug} src={`/img/posters/bg/${product.slug}.webp`} alt="" className={i === index ? 'is-on' : undefined} />
        ))}
      </div>

      <div className="hero-stage">
        {flat ? (
          // Browsers without WebGL 2 get a plain row of the same posters.
          <div className="hero-flat">
            {ROW.map((product, i) => (
              <button type="button" key={product.slug} onClick={() => setOpen(product)}>
                <img src={ITEMS[i].src} alt={ITEMS[i].alt} />
              </button>
            ))}
          </div>
        ) : (
          <FlexCarousel
            items={ITEMS}
            preset="liquid"
            intro="bloom"
            captions={false}
            cardHeight={phone ? 0.72 : 0.74}
            gap={phone ? 12 : 28}
            radius={phone ? 14 : 20}
            lensWidth={phone ? 1.25 : 0.82}
            bend={phone ? 0.08 : 0.16}
            dispersion={0.12}
            focusOnClick={false}
            captureWheel={false}
            drift={open ? 0 : phone ? 34 : 46}
            onChange={setIndex}
            onSelect={(i) => setOpen(ROW[i])}
            onUnsupported={() => setFlat(true)}
          />
        )}
      </div>
      <h1 id="hero-title" className="hero-line">Colour from nature, made at home.</h1>

      <PosterCard product={open} onClose={() => setOpen(null)} />
    </section>
  )
}
