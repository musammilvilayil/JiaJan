/**
 * Everything JiaJan sells, with only what the labels and posters print.
 * A price, shelf life or weight that is not printed stays null, and the site says "Ask".
 * `tint` is the colour sampled from the product inside each open jar photo.
 */

// Printed on the Velvet Red and Redwood jar labels.
const tintLabel = {
  family: 'Herbal Lip & Cheek Tint',
  weight: '8 g',
  shelf: '6 – 8 months',
  useLabel: 'How to use',
  use: 'Apply evenly on lips or cheeks for a soft, tinted shine. Suitable for daily use.',
  store: 'Store in a cool, dry place away from sunlight.',
}

export const tints = [
  {
    id: 'classic-red', no: 1, name: 'Classic Red', line: 'Bold. Timeless. Effortless.',
    price: null, tint: '#ab1525', size: 1,
    img: { file: 'jars/classic-red', w: 554, h: 572 },
  },
  {
    id: 'dusty-rose', no: 2, name: 'Dusty Rose', line: 'Naturally soft. Effortlessly elegant.',
    price: null, tint: '#a75654', size: 1,
    img: { file: 'jars/dusty-rose', w: 572, h: 532 },
  },
  {
    id: 'redwood', no: 3, name: 'Redwood', line: 'Naturally you, beautifully tinted.',
    price: 200, tint: '#861010', size: 1.06,
    img: { file: 'jars/redwood', w: 661, h: 598 },
    label: { file: 'jars/redwood-label', w: 565, h: 594 },
  },
  {
    id: 'velvet-red', no: 4, name: 'Velvet Red', line: 'Natural tint. Healthy glow. Everyday you.',
    price: 200, tint: '#900308', size: 1,
    img: { file: 'jars/velvet-red', w: 592, h: 562 },
    label: { file: 'jars/velvet-red-label', w: 595, h: 646 },
  },
  {
    id: 'wild-ruby', no: 5, name: 'Wild Ruby', line: 'Untamed colour. Natural confidence.',
    price: null, tint: '#631914', size: 1.14,
    img: { file: 'jars/wild-ruby', w: 627, h: 717 },
  },
].map((t) => ({ ...tintLabel, ...t, kind: 'tint', of: 5 }))

// What every soap poster prints under its name.
const soapPoster = {
  family: 'Herbal Bar',
  weight: '100 g',
  price: 90,
  shelf: null,
  useLabel: 'Skin type',
  use: 'Gentle for all skin types',
  kind: 'soap',
  of: 4,
}

// The "Glow Challenge" carousel: its cover is 01\04, the three bars are 02\04 to 04\04.
export const trio = [
  {
    id: 'papaya', no: 2, name: 'Papaya Herbal Bar', plant: 'papaya',
    line: 'Reveal your natural glow.',
    claims: ['Renews skin', 'Evens skin tone', 'Gentle & revitalizing'],
    note: 'Your daily glow booster.',
    img: { file: 'soaps/papaya', w: 1126, h: 645 },
  },
  {
    id: 'ramacham', no: 3, name: 'Ramacham + Karimanjal', plant: 'vetiver',
    line: 'Earth’s cool touch.',
    claims: ['Purifies skin', 'Reduces tan', 'Cools + refreshes'],
    note: 'Cooling therapy for glowing skin.',
    img: { file: 'soaps/ramacham', w: 926, h: 476 },
  },
  {
    id: 'shankupushpam', no: 4, name: 'Shankupushpam Herbal Bar', plant: 'pea',
    line: 'Let your skin bloom.',
    claims: ['Brightens complexion', 'Boosts collagen', 'Fights dullness'],
    note: 'Perfect for everyday freshness & calm skin.',
    img: { file: 'soaps/shankupushpam', w: 1035, h: 531 },
  },
].map((s) => ({ ...soapPoster, ...s }))

// The Charcoal Detox Soap comes in two printed sizes; each size is its own basket line.
export const charcoal = {
  id: 'charcoal', name: 'Charcoal Detox Soap', family: 'Detox soap', kind: 'soap',
  line: 'Balance your skin, naturally.',
  claims: ['Handmade', 'Deep cleansing', 'Purifying'],
  shelf: null, useLabel: 'Skin type', use: 'Gentle for all skin types',
  img: { file: 'soaps/charcoal', w: 806, h: 574 },
}
export const charcoalSizes = [
  { ...charcoal, id: 'charcoal-100', of: 'charcoal', weight: '100 g', price: 120 },
  { ...charcoal, id: 'charcoal-75', of: 'charcoal', weight: '75 g', price: 80 },
]

export const products = [...tints, ...trio, ...charcoalSizes]
export const byId = Object.fromEntries(products.map((p) => [p.id, p]))
