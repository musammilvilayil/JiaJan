import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { products } from './src/data/products.js'
import { site } from './src/data/site.js'

// Structured data for search engines, written from the same catalogue the shop uses.
// Only printed prices become offers.
function structuredData() {
  const graph = [
    {
      '@type': 'Organization',
      name: 'JiaJan',
      slogan: 'Nature In Home',
      address: [site.name, ...site.address].join(', '),
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: `+${site.whatsapp}` },
    },
    ...products.filter((p) => p.price).map((p) => ({
      '@type': 'Product',
      name: p.kind === 'tint' ? `${p.name} ${p.family}` : p.name,
      description: p.line,
      size: p.weight,
      brand: { '@type': 'Brand', name: 'JiaJan' },
      offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR' },
    })),
  ]
  return {
    name: 'structured-data',
    transformIndexHtml: () => [{
      tag: 'script', attrs: { type: 'application/ld+json' }, injectTo: 'head',
      children: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
    }],
  }
}

export default defineConfig({
  plugins: [react(), structuredData()],
  server: { port: 5190, strictPort: true },
  build: { assetsInlineLimit: 2048 },
})
