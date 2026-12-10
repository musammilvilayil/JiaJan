import { useBag } from '../lib/bag'
import { flyToBag } from '../lib/fly'
import { fullName, priceQuestion } from '../lib/order'
import { MinusIcon, PlusIcon } from './Icons'

export function Stepper({ sku, label }) {
  const { qtyOf, setQty } = useBag()
  const qty = qtyOf(sku)
  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" onClick={() => setQty(sku, qty - 1)} aria-label={qty === 1 ? `Remove ${label}` : `One less ${label}`}>
        <MinusIcon />
      </button>
      <output aria-live="polite">{qty}</output>
      <button type="button" onClick={() => setQty(sku, qty + 1)} aria-label={`One more ${label}`}>
        <PlusIcon />
      </button>
    </div>
  )
}

export function AddControl({ product, variant }) {
  const { qtyOf, add } = useBag()
  const label = `${fullName(product)} ${variant.weight}`
  if (qtyOf(variant.sku) > 0) return <Stepper sku={variant.sku} label={label} />
  return (
    <button type="button" className="btn btn-add" onClick={(e) => { flyToBag(e.currentTarget); add(variant.sku) }} aria-label={`Add to bag: ${label}`}>
      Add to bag
    </button>
  )
}

export function Price({ product, variant }) {
  if (variant.price !== null) return `₹${variant.price}`
  return (
    <a className="ask" href={priceQuestion(product, variant)} target="_blank" rel="noreferrer">
      Ask the price
    </a>
  )
}

export function Photo({ photo, alt, sizes, eager = false }) {
  return (
    <img
      src={photo.src}
      srcSet={`${photo.small} ${Math.round(photo.width / 2)}w, ${photo.src} ${photo.width}w`}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
