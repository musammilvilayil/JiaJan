import { useState } from 'react'
import { useBag } from '../lib/bag'
import { orderText, rupees, whatsappLink } from '../lib/order'
import { Photo, Stepper } from './Controls'

const DETAILS_KEY = 'jiajan_details'
const BLANK = { name: '', town: '', pin: '', gift: '', note: '' }

function loadDetails() {
  try {
    return { ...BLANK, ...JSON.parse(window.localStorage.getItem(DETAILS_KEY)) }
  } catch {
    return BLANK
  }
}

const FIELDS = [
  ['name', 'Your name', { autoComplete: 'name' }, (v) => v.trim().length > 1 || 'Enter your name'],
  ['town', 'Town', { autoComplete: 'address-level2' }, (v) => v.trim().length > 1 || 'Enter your town'],
  ['pin', 'PIN code', { autoComplete: 'postal-code', inputMode: 'numeric', maxLength: 6 }, (v) => /^[1-9]\d{5}$/.test(v.trim()) || 'Enter a 6-digit PIN code'],
  ['gift', 'Gift tag name (optional)', {}, () => true],
  ['note', 'Note (optional)', {}, () => true],
]

export function BagDrawer({ onShop }) {
  const { lines, count, subtotal, unpriced } = useBag()
  const [details, setDetails] = useState(loadDetails)
  const [errors, setErrors] = useState({})
  const [link, setLink] = useState(null)

  if (lines.length === 0) {
    return (
      <div className="bag">
        <h2>Your bag</h2>
        <div className="empty">
          <p>Your bag is empty.</p>
          <button type="button" className="btn btn-primary" onClick={onShop}>Browse products</button>
        </div>
      </div>
    )
  }

  const change = (field, value) => {
    const next = { ...details, [field]: value }
    setDetails(next)
    setErrors((current) => ({ ...current, [field]: undefined }))
    setLink(null)
    try {
      window.localStorage.setItem(DETAILS_KEY, JSON.stringify(next))
    } catch {
      // Private mode: nothing to remember.
    }
  }

  const submit = (event) => {
    event.preventDefault()
    const found = {}
    for (const [field, , , check] of FIELDS) {
      const result = check(details[field])
      if (result !== true) found[field] = result
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      event.currentTarget.elements[first].focus()
      return
    }
    const url = whatsappLink(orderText({ lines, subtotal, unpriced, details }))
    window.open(url, '_blank', 'noopener')
    setLink(url)
  }

  return (
    <div className="bag">
      <h2>Your bag <span>({count})</span></h2>

      <ul className="lines">
        {lines.map(({ sku, product, variant, qty }) => (
          <li key={sku}>
            <div className="line-photo"><Photo photo={product.photo} alt="" sizes="72px" /></div>
            <div>
              <strong>{product.name}</strong>
              <span className="meta">{variant.weight}</span>
              <Stepper sku={sku} label={`${product.name} ${variant.weight}`} />
            </div>
            <span className="price">{variant.price === null ? 'To confirm' : rupees(variant.price * qty)}</span>
          </li>
        ))}
      </ul>

      <div className="total">
        <span>{unpriced ? 'Subtotal' : 'Total'}</span>
        <strong>{subtotal > 0 ? rupees(subtotal) : 'To confirm'}</strong>
      </div>
      {unpriced > 0 && <p className="meta">JiaJan confirms the missing price on WhatsApp.</p>}

      <form onSubmit={submit} noValidate>
        <h3>Delivery details</h3>
        {FIELDS.map(([field, label, props]) => (
          <label key={field} className={`field field-${field}`}>
            <span>{label}</span>
            <input
              name={field}
              value={details[field]}
              onChange={(e) => change(field, e.target.value)}
              aria-invalid={Boolean(errors[field])}
              {...props}
            />
            {errors[field] && <small role="alert">{errors[field]}</small>}
          </label>
        ))}
        <button type="submit" className="btn btn-whatsapp">Send order on WhatsApp</button>
        <p className="meta" role="status">
          {link
            ? <>Press send in WhatsApp to place the order. <a href={link} target="_blank" rel="noreferrer">WhatsApp did not open?</a></>
            : 'No online payment. You confirm payment and delivery in the chat.'}
        </p>
      </form>
    </div>
  )
}
