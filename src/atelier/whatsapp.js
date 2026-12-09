import { HOUSE } from './catalog'

export function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function buildWhatsAppLink(message) {
  return `https://wa.me/${HOUSE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function itemDisplayTitle(item) {
  return item.type === 'tint' ? `${item.title} ${item.category}` : item.title
}

export function buildInquiryLink(item, topic = 'price') {
  const text = `Hello ${HOUSE.brand}, could you please share the ${topic} for ${itemDisplayTitle(item)} (${item.weight})?`
  return buildWhatsAppLink(text)
}

export function composeOrderText({ entries, pricedSubtotal, unpricedEntries, details }) {
  const rows = entries.map(({ item, qty }) => {
    const costLabel = item.mrp ? formatINR(item.mrp * qty) : 'Ask price'
    return `- ${itemDisplayTitle(item)} (${item.weight}) x ${qty} — ${costLabel}`
  })

  const lines = [
    `Hello ${HOUSE.brand}, I would like to place an order:`,
    '',
    ...rows,
    '',
  ]

  if (unpricedEntries.length === 0) {
    lines.push(`Order Total: ${formatINR(pricedSubtotal)}`)
  } else if (pricedSubtotal > 0) {
    const names = unpricedEntries.map((entry) => entry.item.title).join(', ')
    lines.push(
      `Confirmed Subtotal: ${formatINR(pricedSubtotal)} (+ price to confirm for ${names})`
    )
  } else {
    lines.push('Please confirm the prices and order total.')
  }

  lines.push(
    '',
    `Name: ${details.fullName.trim()}`,
    `Delivery: ${details.town.trim()}, ${details.pin.trim()}`
  )

  if (details.giftTo && details.giftTo.trim()) {
    const cleanGift = details.giftTo.trim()
    lines.push(
      `Gift tag: ${/^for\s+/i.test(cleanGift) ? cleanGift : `For ${cleanGift}`}`
    )
  }

  if (details.note && details.note.trim()) {
    lines.push(`Note: ${details.note.trim()}`)
  }

  return lines.join('\n')
}
