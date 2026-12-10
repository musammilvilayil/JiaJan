import { useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../data/catalog'
import { navigate } from '../lib/router'
import { lowest, ProductCard } from './ProductCard'
import { SearchIcon } from './Icons'

const CATEGORIES = [
  ['all', 'All', '/shop'],
  ['tint', 'Lip & cheek tints', '/shop?c=tint'],
  ['soap', 'Soaps', '/shop?c=soap'],
]

// Products without a printed price go last in both price orders.
function byPrice(direction) {
  return (a, b) => {
    const pa = lowest(a)
    const pb = lowest(b)
    if (pa === pb) return 0
    if (pa === Infinity) return 1
    if (pb === Infinity) return -1
    return (pa - pb) * direction
  }
}

const SORTS = { featured: () => 0, low: byPrice(1), high: byPrice(-1) }

export function Shop({ category, focusSearch }) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const searchRef = useRef(null)
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)

  useEffect(() => {
    if (focusSearch) searchRef.current.focus()
  }, [focusSearch])

  const shown = PRODUCTS.filter((product) => {
    if (category !== 'all' && product.kind !== category) return false
    const text = [product.name, product.type, product.tagline, ...product.claims, ...product.details.map((d) => d[1])]
      .join(' ')
      .toLowerCase()
    return words.every((word) => text.includes(word))
  }).sort(SORTS[sort])

  return (
    <div className="wrap shop">
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Category">
          {CATEGORIES.map(([id, label, to]) => (
            <button key={id} type="button" className="chip" aria-pressed={category === id} onClick={() => navigate(to)}>
              {label}
            </button>
          ))}
        </div>
        <div className="tools">
          <label className="search">
            <span className="sr-only">Search products</span>
            <SearchIcon />
            <input ref={searchRef} type="search" placeholder="Search: tan, oily skin, rose" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <label className="sort">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <p className="meta" role="status">{shown.length} {shown.length === 1 ? 'product' : 'products'}</p>

      {shown.length > 0 ? (
        <ul className="grid">
          {shown.map((product) => <ProductCard key={product.slug} product={product} />)}
        </ul>
      ) : (
        <div className="empty">
          <p>Nothing matches your search.</p>
          <button type="button" className="btn btn-line" onClick={() => { setQuery(''); navigate('/shop') }}>
            Show all products
          </button>
        </div>
      )}
    </div>
  )
}
