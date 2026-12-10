import { useEffect, useMemo, useState } from 'react'
import { PRODUCTS } from '../data/catalog'
import DriftWall from './DriftWall/DriftWall'
import { PosterCard } from './PosterCard'

function useScreenWidth() {
  const [width, setWidth] = useState(() => window.innerWidth)
  useEffect(() => {
    const sync = () => setWidth(window.innerWidth)
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])
  return width
}

export function PosterWall() {
  const width = useScreenWidth()
  const phone = width < 700
  const tileWidth = phone ? 132 : 210
  const gap = phone ? 12 : 18
  // The tilt pulls the far side inwards, so build well past both edges.
  const columns = Math.ceil(width / (tileWidth + gap)) + (phone ? 2 : 5)
  const [open, setOpen] = useState(null)

  const items = useMemo(() => {
    const posters = PRODUCTS.map((product) => ({
      image: `/img/posters/${product.slug}.webp`,
      product,
      title: `${product.name} poster`,
      href: `/product/${product.slug}`,
      unique: PRODUCTS.length,
    }))
    // Three rows, so item i sits in column i % columns with three different posters.
    return Array.from({ length: columns * 3 }, (_, i) => posters[((i % columns) * 3 + Math.floor(i / columns)) % posters.length])
  }, [columns])

  return (
    <section className="posters" aria-labelledby="posters-title">
      <div className="wrap posters-head">
        <h2 id="posters-title">From our posters</h2>
        <p>Tap a poster to turn it over.</p>
      </div>
      <div className="posters-wall">
        <DriftWall
          items={items}
          columns={columns}
          tileWidth={tileWidth}
          tileHeight={phone ? 165 : 262}
          gap={gap}
          tilt={16}
          turn={phone ? -12 : -10}
          perspective={1200}
          depth={phone ? 40 : 100}
          speed={38}
          paused={open !== null}
          onSelect={(item) => setOpen(item.product)}
          parallax={0.6}
          lift={64}
          fade={0.45}
          dim={0.92}
          overlayColor="#23070d"
        />
      </div>
      <PosterCard product={open} onClose={() => setOpen(null)} />
    </section>
  )
}
