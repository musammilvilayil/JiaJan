import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { SKUS } from '../data/catalog'

const KEY = 'jiajan_atelier_bag_v2'
const MAX = 25
const BagContext = createContext(null)

function load() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY)) || {}
    return Object.fromEntries(
      Object.entries(saved).filter(([sku, qty]) => SKUS[sku] && Number.isInteger(qty) && qty > 0 && qty <= MAX),
    )
  } catch {
    return {}
  }
}

export function BagProvider({ children }) {
  const [quantities, setQuantities] = useState(load)
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(quantities))
    } catch {
      // Private mode: the bag still works for this visit.
    }
  }, [quantities])

  const setQty = useCallback((sku, qty) => {
    setQuantities((current) => {
      const next = { ...current }
      if (qty <= 0) delete next[sku]
      else next[sku] = Math.min(MAX, qty)
      return next
    })
  }, [])

  const add = useCallback((sku) => {
    const { product, variant } = SKUS[sku]
    setQuantities((current) => ({ ...current, [sku]: Math.min(MAX, (current[sku] || 0) + 1) }))
    setToast(`${product.name}, ${variant.weight} added to your bag`)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(null), 2600)
  }, [])

  const value = useMemo(() => {
    const lines = Object.entries(quantities).map(([sku, qty]) => ({ ...SKUS[sku], sku, qty }))
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      subtotal: lines.reduce((sum, line) => sum + (line.variant.price || 0) * line.qty, 0),
      unpriced: lines.filter((line) => line.variant.price === null).length,
      qtyOf: (sku) => quantities[sku] || 0,
      add,
      setQty,
      toast,
    }
  }, [quantities, add, setQty, toast])

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export const useBag = () => useContext(BagContext)
