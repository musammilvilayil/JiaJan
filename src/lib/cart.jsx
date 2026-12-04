import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { byId } from '../data/products'

const CartContext = createContext(null)
const KEY = 'jiajan-basket-v1' // raise it when ids change, so an old basket never turns into something else

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? {}
    return Object.fromEntries(
      Object.entries(saved).filter(([id, qty]) => byId[id] && Number.isInteger(qty) && qty > 0 && qty < 100),
    )
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(restore)
  const [open, setOpen] = useState(false)
  const [pulse, setPulse] = useState(0) // counts additions, so the basket count can bump

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* private mode */ }
  }, [items])

  const setQty = useCallback((id, qty) => setItems((s) => {
    const next = { ...s }
    if (qty > 0) next[id] = Math.min(qty, 99)
    else delete next[id]
    return next
  }), [])

  const add = useCallback((id) => {
    setItems((s) => ({ ...s, [id]: Math.min((s[id] ?? 0) + 1, 99) }))
    setPulse((n) => n + 1)
  }, [])

  const value = useMemo(() => {
    const lines = Object.entries(items).map(([id, qty]) => ({ product: byId[id], qty }))
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * (l.product.price ?? 0), 0),
      qtyOf: (id) => items[id] ?? 0,
      /** True when any size of this product is in the basket: it then wears the gold ring. */
      has: (id) => lines.some((l) => l.product.id === id || l.product.of === id),
      open, setOpen, pulse, setQty, add,
    }
  }, [items, open, pulse, setQty, add])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
