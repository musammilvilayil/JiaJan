import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { ITEM_MAP } from './catalog'

const STORAGE_KEY = 'jiajan_atelier_bag_v2'
const BagContext = createContext(null)

function readSavedBag() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return {}
    const clean = {}
    for (const [sku, qty] of Object.entries(parsed)) {
      if (ITEM_MAP[sku] && Number.isInteger(qty) && qty > 0 && qty <= 25) {
        clean[sku] = qty
      }
    }
    return clean
  } catch {
    return {}
  }
}

export function BagProvider({ children }) {
  const [quantities, setQuantities] = useState(readSavedBag)
  const [giftTo, setGiftTo] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [notice, setNotice] = useState(null)
  const [bagPulse, setBagPulse] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [quantities])

  useEffect(() => {
    if (drawerOpen) {
      document.documentElement.classList.add('drawer-lock')
    } else {
      document.documentElement.classList.remove('drawer-lock')
    }
    return () => document.documentElement.classList.remove('drawer-lock')
  }, [drawerOpen])

  const flashNotice = useCallback((label) => {
    setNotice(label)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setNotice(null), 2600)
  }, [])

  const increment = useCallback(
    (sku) => {
      const item = ITEM_MAP[sku]
      if (!item) return
      setQuantities((prev) => ({
        ...prev,
        [sku]: Math.min(25, (prev[sku] || 0) + 1),
      }))
      setBagPulse((n) => n + 1)
      flashNotice(`Added ${item.title} (${item.weight})`)
    },
    [flashNotice]
  )

  const addBundle = useCallback(
    (skus, label) => {
      setQuantities((prev) => {
        const next = { ...prev }
        for (const sku of skus) {
          if (ITEM_MAP[sku]) {
            next[sku] = Math.min(25, (next[sku] || 0) + 1)
          }
        }
        return next
      })
      setBagPulse((n) => n + 1)
      if (label) flashNotice(label)
    },
    [flashNotice]
  )

  const setItemQty = useCallback((sku, nextQty) => {
    setQuantities((prev) => {
      const copy = { ...prev }
      if (!nextQty || nextQty <= 0) {
        delete copy[sku]
      } else {
        copy[sku] = Math.min(25, nextQty)
      }
      return copy
    })
  }, [])

  const clearBag = useCallback(() => {
    setQuantities({})
    setGiftTo('')
  }, [])

  const entries = useMemo(
    () =>
      Object.entries(quantities)
        .filter(([sku, qty]) => ITEM_MAP[sku] && qty > 0)
        .map(([sku, qty]) => ({ item: ITEM_MAP[sku], qty })),
    [quantities]
  )

  const totalCount = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.qty, 0),
    [entries]
  )

  const pricedSubtotal = useMemo(
    () =>
      entries.reduce(
        (sum, entry) => sum + (entry.item.mrp ? entry.item.mrp * entry.qty : 0),
        0
      ),
    [entries]
  )

  const unpricedEntries = useMemo(
    () => entries.filter((entry) => !entry.item.mrp),
    [entries]
  )

  const value = useMemo(
    () => ({
      quantities,
      entries,
      totalCount,
      pricedSubtotal,
      unpricedEntries,
      giftTo,
      setGiftTo,
      bagPulse,
      drawerOpen,
      setDrawerOpen,
      notice,
      increment,
      addBundle,
      setItemQty,
      clearBag,
      qtyOf: (sku) => quantities[sku] || 0,
    }),
    [
      quantities,
      entries,
      totalCount,
      pricedSubtotal,
      unpricedEntries,
      giftTo,
      bagPulse,
      drawerOpen,
      notice,
      increment,
      addBundle,
      setItemQty,
      clearBag,
    ]
  )

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const ctx = useContext(BagContext)
  if (!ctx) throw new Error('useBag must be used inside BagProvider')
  return ctx
}
