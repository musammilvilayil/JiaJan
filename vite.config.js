import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { HOUSE, PRODUCTS } from './src/data/catalog.js'

// Search engines get one Product entry per size that has a printed price.
function productData() {
  const graph = PRODUCTS.flatMap((product) =>
    product.variants
      .filter((variant) => variant.price !== null)
      .map((variant) => ({
        '@type': 'Product',
        name: product.kind === 'tint' ? `${product.name} ${product.type}` : product.name,
        description: product.tagline,
        size: variant.weight,
        image: product.photo.src,
        brand: { '@type': 'Brand', name: HOUSE.brand },
        offers: { '@type': 'Offer', price: variant.price, priceCurrency: 'INR' },
      })),
  )

  return {
    name: 'jiajan-product-data',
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

// A real HTML file for every page, so links work on any static host.
function pageFiles() {
  const name = (p) => (p.kind === 'tint' ? `${p.name} ${p.type}` : p.name)
  const pages = [
    ['shop', 'Shop'],
    ...PRODUCTS.map((p) => [`product/${p.slug}`, name(p)]),
  ]
  return {
    name: 'jiajan-page-files',
    apply: 'build',
    closeBundle() {
      const html = readFileSync('dist/index.html', 'utf8')
      for (const [path, title] of pages) {
        mkdirSync(`dist/${path}`, { recursive: true })
        writeFileSync(`dist/${path}/index.html`, html.replace(/<title>.*?<\/title>/, `<title>${title} · JiaJan</title>`))
      }
      writeFileSync('dist/404.html', html)
    },
  }
}

export default defineConfig({
  plugins: [react(), productData(), pageFiles()],
  server: { port: 5190, strictPort: true },
  // legacy/ keeps old copies of the site; do not scan their HTML.
  optimizeDeps: { entries: ['index.html'] },
})
