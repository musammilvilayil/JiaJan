import { rupees } from '../lib/order'
import { Link } from '../lib/router'
import { AddControl, Photo, Price } from './Controls'

export const lowest = (product) => Math.min(...product.variants.map((v) => v.price ?? Infinity))

export function ProductCard({ product }) {
  const variant = product.variants[0]
  const sizes = product.variants.length
  const to = `/product/${product.slug}`

  return (
    <li className="card" data-product style={{ '--c': product.color }}>
      <Link to={to} className="card-photo" tabIndex={-1} aria-hidden="true">
        <Photo photo={product.photo} alt="" sizes="(min-width: 900px) 260px, 45vw" />
      </Link>
      <div className="card-body">
        <h3>
          <Link to={to}>
            <i style={{ background: product.color }} aria-hidden="true" />
            {product.name}
          </Link>
        </h3>
        <p className="meta">{product.type} · {sizes > 1 ? `${sizes} sizes` : variant.weight}</p>
        <p className="price">
          {sizes > 1 ? `From ${rupees(lowest(product))}` : <Price product={product} variant={variant} />}
        </p>
        {sizes > 1
          ? <Link to={to} className="btn btn-add">Choose size</Link>
          : <AddControl product={product} variant={variant} />}
      </div>
    </li>
  )
}
