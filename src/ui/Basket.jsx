import { useState } from 'react'
import { useCart } from '../lib/cart'
import { goTo } from '../lib/motion'
import { orderMessage, rupees, whatsappUrl } from '../lib/order'
import { Sheet } from './Sheet'
import { Pic } from './Stand'
import { Stepper } from './Buy'
import { Icon } from './Icon'

/** The basket: what is in it, the running total, and the WhatsApp order. */
export function Basket() {
  const { lines, total, open, setOpen, setQty } = useCart()
  const [customer, setCustomer] = useState({ name: '', city: '', pincode: '' })
  const [tried, setTried] = useState(false)
  const close = () => setOpen(false)
  const unpriced = lines.filter((l) => !l.product.price)

  const problems = {
    name: !customer.name.trim() && 'Add your name, so JiaJan knows who the order is for.',
    city: !customer.city.trim() && 'Add your town or city.',
    pincode: customer.pincode.length !== 6 && 'Enter all 6 digits of your pincode.',
  }
  const field = (key) => ({
    value: customer[key],
    'aria-invalid': tried && problems[key] ? true : undefined,
    'aria-describedby': tried && problems[key] ? `err-${key}` : undefined,
    onChange: (e) => {
      const v = key === 'pincode' ? e.target.value.replace(/\D/g, '').slice(0, 6) : e.target.value
      setCustomer((c) => ({ ...c, [key]: v }))
    },
  })
  const error = (key) => tried && problems[key] && <em id={`err-${key}`}>{problems[key]}</em>

  const send = (e) => {
    e.preventDefault()
    setTried(true)
    const first = Object.keys(problems).find((k) => problems[k])
    if (first) { e.currentTarget.elements[first].focus(); return }
    window.open(whatsappUrl(orderMessage({ lines, total, customer })), '_blank', 'noopener,noreferrer')
  }

  return (
    <Sheet open={open} onClose={close} className="basket" label="Your basket">
      <div className="basket-head">
        <h2>Your basket</h2>
        <button type="button" className="round" onClick={close} aria-label="Close your basket"><Icon name="close" size={22} /></button>
      </div>

      {lines.length === 0 ? (
        <div className="basket-empty">
          <p>Nothing in it yet.</p>
          <p className="fine">Pick a shade or a soap in the courtyard, and it waits for you here.</p>
          <button type="button" className="btn" onClick={() => { close(); setTimeout(() => goTo('#tints'), 60) }}><span>See the tints</span><Icon name="right" size={18} /></button>
        </div>
      ) : (
        <div className="basket-body">
          <ul className="basket-lines">
            {lines.map(({ product, qty }) => (
              <li key={product.id}>
                <span className="basket-thumb"><Pic img={product.img} sizes="96px" /></span>
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.kind === 'tint' ? 'Tint, ' : ''}{product.weight}, {product.price ? `${rupees(product.price)} each` : 'price to confirm'}</p>
                  <div className="basket-controls">
                    <Stepper name={product.name} qty={qty} onChange={(n) => setQty(product.id, n)} />
                    <button type="button" className="bin" onClick={() => setQty(product.id, 0)} aria-label={`Remove ${product.name}`}><Icon name="bin" size={20} /></button>
                  </div>
                </div>
                <b>{product.price ? rupees(product.price * qty) : 'Ask'}</b>
              </li>
            ))}
          </ul>

          <p className="basket-total"><span>{unpriced.length ? 'Total so far' : 'Total'}</span><b>{rupees(total)}</b></p>
          {unpriced.length > 0 && (
            <p className="fine basket-open">JiaJan has not printed a price for {unpriced.map((l) => l.product.name).join(', ')} yet. Your message asks for it, and the total is confirmed on WhatsApp.</p>
          )}

          <form className="basket-form" onSubmit={send} noValidate>
            <h3>Where should it go?</h3>
            <label>Name<input name="name" autoComplete="name" {...field('name')} />{error('name')}</label>
            <label>Town or city<input name="city" autoComplete="address-level2" {...field('city')} />{error('city')}</label>
            <label>Pincode<input name="pincode" inputMode="numeric" autoComplete="postal-code" {...field('pincode')} />{error('pincode')}</label>
            <button type="submit" className="btn wide"><span>Send order on WhatsApp</span><Icon name="out" size={20} /></button>
            <p className="fine">WhatsApp opens with your order written out. Press send there, and JiaJan confirms it with you.</p>
          </form>
        </div>
      )}
    </Sheet>
  )
}
