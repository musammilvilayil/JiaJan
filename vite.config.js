import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ALL_ITEMS, HOUSE } from './src/atelier/catalog.js'

function injectJsonLd() {
  const graph = [
    {
      '@type': 'Organization',
      name: HOUSE.brand,
      slogan: HOUSE.motto,
      address: [HOUSE.brand, ...HOUSE.addressLines].join(', '),
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: HOUSE.phoneHref,
      },
    },
    ...ALL_ITEMS.filter((item) => item.mrp !== null).map((item) => ({
      '@type': 'Product',
      name: item.type === 'tint' ? `${item.title} ${item.category}` : item.title,
      description: item.tagline,
      size: item.weight,
      brand: { '@type': 'Brand', name: HOUSE.brand },
      offers: {
        '@type': 'Offer',
        price: item.mrp,
        priceCurrency: 'INR',
      },
    })),
  ]

  return {
    name: 'jiajan-jsonld',
    transformIndexHtml: () => [
      {
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        injectTo: 'head',
        children: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
      },
    ],
  }
}

export default defineConfig({
  plugins: [react(), injectJsonLd()],
  server: { port: 5190, strictPort: true },
  build: {
    assetsInlineLimit: 2048,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'motion-libs', test: /node_modules[\\/](gsap|lenis)/, priority: 15 },
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|scheduler)/, priority: 10 },
          ],
        },
      },
    },
  },
})
