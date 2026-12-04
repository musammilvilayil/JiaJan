import { site } from '../data/site'

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

export const whatsappUrl = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

/** "Redwood Herbal Lip & Cheek Tint" reads better in a message than "Redwood" alone. */
export const fullName = (p) => (p.kind === 'tint' ? `${p.name} ${p.family}` : p.name)

/** A prefilled question about something the label does not print, such as a price or shelf life. */
export const askUrl = (p, what = 'price') => whatsappUrl(`Hello JiaJan, please share the ${what} of the ${fullName(p)} (${p.weight}).`)

export function orderMessage({ lines, total, customer }) {
  const open = lines.filter((l) => !l.product.price)
  const text = [
    'Hello JiaJan, I would like to order:',
    '',
    ...lines.map(({ product, qty }) => `• ${fullName(product)} (${product.weight}) × ${qty} — ${product.price ? rupees(product.price * qty) : 'price to confirm'}`),
    '',
  ]
  if (!open.length) text.push(`Total: ${rupees(total)}`)
  else if (total) text.push(`Total so far: ${rupees(total)}, plus the price of ${open.map((l) => l.product.name).join(', ')}.`)
  else text.push('Please share the prices and the total.')
  text.push('', `Name: ${customer.name}`, `Deliver to: ${customer.city}, ${customer.pincode}`)
  return text.join('\n')
}
