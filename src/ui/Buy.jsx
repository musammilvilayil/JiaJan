import { useEffect, useRef, useState } from 'react'
import { useCart } from '../lib/cart'
import { askUrl, fullName } from '../lib/order'
import { Icon } from './Icon'

export function Stepper({ name, qty, onChange }) {
  return (
    <span className="stepper" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" onClick={() => onChange(qty - 1)} aria-label={`One less ${name}`}><Icon name="minus" size={18} /></button>
      <output aria-live="polite">{qty}</output>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label={`One more ${name}`}><Icon name="plus" size={18} /></button>
    </span>
  )
}

/**
 * Add to basket, which turns into a quantity stepper once the product is in.
 * A product without a printed price can still go in the basket; JiaJan confirms the price on WhatsApp.
 */
export function Buy({ product, className = '' }) {
  const { qtyOf, add, setQty } = useCart()
  const qty = qtyOf(product.id)
  const box = useRef(null)
  const [moved, setMoved] = useState(false)
  const name = fullName(product)

  // Keep keyboard focus in place when the button and the stepper swap.
  useEffect(() => {
    if (!moved) return
    box.current?.querySelector('.stepper button:last-child, .btn')?.focus({ preventScroll: true })
    setMoved(false)
  }, [moved, qty])

  return (
    <div className={`buy ${className}`} ref={box}>
      {qty === 0 ? (
        <button type="button" className="btn" aria-label={`Add ${name} to your basket`} onClick={(e) => { if (e.detail === 0) setMoved(true); add(product.id) }}>
          <span>Add to basket</span><Icon name="plus" size={18} />
        </button>
      ) : (
        <>
          <Stepper name={name} qty={qty} onChange={(n) => { if (n === 0) setMoved(true); if (n > qty) add(product.id); else setQty(product.id, n) }} />
          <span className="buy-in">In your basket</span>
        </>
      )}
      {!product.price && (
        <a className="ask" href={askUrl(product)} target="_blank" rel="noreferrer">
          Ask the price on WhatsApp<Icon name="out" size={16} />
        </a>
      )}
    </div>
  )
}
