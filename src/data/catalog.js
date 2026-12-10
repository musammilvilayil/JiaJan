// Every price, weight and claim here is printed on a JiaJan label or poster.
// A price that is not printed is null, and the shop shows "Ask the price".

export const HOUSE = {
  brand: 'JiaJan',
  motto: 'Nature in Home',
  phoneDisplay: '75588 88422',
  phoneHref: '+917558888422',
  whatsappNumber: '917558888422',
  addressLines: ['Thottungal House, Chelamattom', 'Okkal P.O., Perumbavoor 683550'],
}

const picture = (folder) => (slug, width, height) => ({
  src: `/img/${folder}/${slug}.webp`,
  small: `/img/${folder}/${slug}-sm.webp`,
  width,
  height,
})
const jar = picture('jars')
const bar = picture('soaps')

function tint({ slug, name, tagline, price, color, photo, label = null, howTo }) {
  return {
    slug,
    kind: 'tint',
    name,
    type: 'Lip & Cheek Tint',
    tagline,
    color,
    photo,
    label,
    variants: [{ sku: `tint-${slug}`, weight: '8 g', price }],
    claims: ['100% Natural', 'Moisturizing', 'Lip-safe'],
    details: [
      ['How to use', howTo || 'Apply evenly on lips or cheeks for a soft, tinted shine. Suitable for daily use.'],
      ['Storage', 'Store in a cool, dry place away from sunlight.'],
      ['Shelf life', '6 – 8 months'],
      ['Jar', 'Square glass jar with a gold lid'],
    ],
  }
}

function soap({ slug, name, type = 'Herbal Bar', tagline, color, photo, claims, goodFor }) {
  return {
    slug,
    kind: 'soap',
    name,
    type,
    tagline,
    color,
    photo,
    label: null,
    variants: [{ sku: `soap-${slug}`, weight: '100 g', price: 90 }],
    claims,
    details: [
      ['Skin type', 'Gentle for all skin types'],
      ['Good for', goodFor],
      ['Made', 'Handmade at home'],
    ],
  }
}

export const PRODUCTS = [
  tint({ slug: 'classic-red', name: 'Classic Red', tagline: 'Bold. Timeless. Effortless.', price: null, color: '#AB1525', photo: jar('classic-red', 554, 572) }),
  tint({ slug: 'dusty-rose', name: 'Dusty Rose', tagline: 'Naturally soft. Effortlessly elegant.', price: null, color: '#A75654', photo: jar('dusty-rose', 572, 532) }),
  tint({ slug: 'redwood', name: 'Redwood', tagline: 'Naturally you, beautifully tinted.', price: 200, color: '#861010', photo: jar('redwood', 661, 598), label: jar('redwood-label', 565, 594), howTo: 'Apply evenly on lips as needed. Suitable for daily use.' }),
  tint({ slug: 'velvet-red', name: 'Velvet Red', tagline: 'Natural tint. Healthy glow. Everyday you.', price: 200, color: '#900308', photo: jar('velvet-red', 592, 562), label: jar('velvet-red-label', 595, 646) }),
  tint({ slug: 'wild-ruby', name: 'Wild Ruby', tagline: 'Untamed colour. Natural confidence.', price: null, color: '#631914', photo: jar('wild-ruby', 627, 717) }),
  soap({ slug: 'papaya', name: 'Papaya Herbal Bar', tagline: 'Reveal your natural glow.', color: '#C4842D', photo: bar('papaya', 1126, 645), claims: ['Renews skin', 'Evens skin tone', 'Gentle & revitalizing'], goodFor: 'Your daily glow booster.' }),
  soap({ slug: 'shankupushpam', name: 'Shankupushpam Herbal Bar', tagline: 'Let your skin bloom.', color: '#3F4270', photo: bar('shankupushpam', 1035, 531), claims: ['Brightens complexion', 'Boosts collagen', 'Fights dullness'], goodFor: 'Everyday freshness and calm skin.' }),
  soap({ slug: 'ramacham', name: 'Ramacham + Karimanjal', tagline: 'Earth’s cool touch.', color: '#2C594B', photo: bar('ramacham', 926, 476), claims: ['Purifies skin', 'Reduces tan', 'Cools + refreshes'], goodFor: 'Cooling therapy for glowing skin.' }),
  {
    ...soap({ slug: 'charcoal', name: 'Charcoal Detox Soap', type: 'Detox Soap', tagline: 'Balance your skin, naturally.', color: '#2B2B2B', photo: bar('charcoal', 806, 574), claims: ['Pulls out dirt & impurities', 'Controls excess oil', 'Cleans pores deeply', 'Helps reduce acne'], goodFor: 'Oily, dull or acne-prone skin.' }),
    variants: [
      { sku: 'soap-charcoal-100', weight: '100 g', price: 120 },
      { sku: 'soap-charcoal-75', weight: '75 g', price: 80 },
    ],
  },
]

export const TINTS = PRODUCTS.filter((p) => p.kind === 'tint')

export const SKUS = Object.fromEntries(
  PRODUCTS.flatMap((product) => product.variants.map((variant) => [variant.sku, { product, variant }])),
)
