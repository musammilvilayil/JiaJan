import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ALL_ITEMS, HOUSE } from '../atelier/catalog'
import { useBag } from '../atelier/bagContext'
import { formatINR } from '../atelier/whatsapp'
import { ArrowRightIcon, MinusIcon, PlusIcon } from '../ui/Icons'

const FILTERS = [
  { id: 'all', label: 'All items' },
  { id: 'tint', label: 'Lip & Cheek Tints' },
  { id: 'soap', label: 'Herbal Soaps' },
]

/**
 * Soft Rose Petal Boutique — Airy Rounded Gift Box & Custom Set Builder
 * Left: Quick combos + airy rounded picker list.
 * Right: Pillowy blush-petal preview tray with GSAP pop-in cutouts,
 *        shared gift tag input (carried straight to WhatsApp), and checkout CTA.
 */
export function PackBoxBuilder() {
  const {
    entries,
    totalCount,
    pricedSubtotal,
    unpricedEntries,
    giftTo,
    setGiftTo,
    qtyOf,
    increment,
    addBundle,
    setItemQty,
    clearBag,
    setDrawerOpen,
  } = useBag()

  const [tab, setTab] = useState('all')
  const trayRef = useRef(null)
  const prevCountRef = useRef(totalCount)

  const visualItems = []
  for (const { item, qty } of entries) {
    for (let i = 0; i < qty; i++) {
      if (visualItems.length < 8) {
        visualItems.push({ item, key: `${item.sku}-${i}` })
      }
    }
  }

  useEffect(() => {
    if (totalCount > prevCountRef.current && trayRef.current) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!reduced) {
        const nodes = trayRef.current.querySelectorAll('.petal-tray-chip')
        const newest = nodes[nodes.length - 1]
        if (newest) {
          gsap.fromTo(
            newest,
            { scale: 0.7, y: -14, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 0.44, ease: 'back.out(1.7)', clearProps: 'transform' }
          )
        }
      }
    }
    prevCountRef.current = totalCount
  }, [totalCount])

  const shownItems =
    tab === 'all' ? ALL_ITEMS : ALL_ITEMS.filter((item) => item.type === tab)

  return (
    <section className="pack-section" id="pack-box" aria-labelledby="pack-title">
      <div className="wrap">
        <header className="section-head-center">
          <p className="kicker-plain">03 · CURATE YOUR GIFT BOX</p>
          <h2 id="pack-title" className="split-heading">
            <strong>Pack your</strong> <em>JiaJan box</em>
          </h2>
          <p className="section-sub">
            Mix tints and soaps for yourself or someone special. Every pick drops
            straight into your WhatsApp order slip.
          </p>

          <div className="box-preset-row">
            <button
              type="button"
              onClick={() =>
                addBundle(
                  ['soap-papaya', 'soap-ramacham', 'soap-shankupushpam'],
                  'Packed Glow Trio (₹270)'
                )
              }
            >
              + Glow Trio (₹270)
            </button>
            <button
              type="button"
              onClick={() =>
                addBundle(
                  ['tint-redwood', 'soap-papaya'],
                  'Packed Redwood + Papaya (₹290)'
                )
              }
            >
              + Redwood &amp; Papaya (₹290)
            </button>
          </div>
        </header>

        <div className="petal-box-grid">
          {/* LEFT: Rounded Boutique Picker List */}
          <div className="menu-picker">
            <div className="menu-tabs" role="group" aria-label="Filter products">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={tab === f.id ? 'is-on' : ''}
                  aria-pressed={tab === f.id}
                  onClick={() => setTab(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <ul className="menu-list">
              {shownItems.map((item) => {
                const qty = qtyOf(item.sku)
                return (
                  <li key={item.sku} className={`menu-row${qty > 0 ? ' is-picked' : ''}`}>
                    <div className="menu-thumb">
                      <img src={item.photo.small} width="54" height="54" loading="lazy" alt="" />
                      {qty > 0 && <b className="menu-thumb-qty">{qty}</b>}
                    </div>

                    <div className="menu-row-text">
                      <h3>
                        {item.title}
                        <small>{item.weight}</small>
                      </h3>
                      <p>{item.tagline}</p>
                    </div>

                    <div className="menu-row-right">
                      <span className="menu-row-price">
                        {item.mrp ? formatINR(item.mrp) : 'Ask'}
                      </span>
                      {qty === 0 ? (
                        <button
                          type="button"
                          className="menu-plus-btn"
                          onClick={() => increment(item.sku)}
                          aria-label={`Add ${item.title} (${item.weight}) to box`}
                        >
                          <PlusIcon size={15} />
                        </button>
                      ) : (
                        <div className="menu-mini-step" role="group" aria-label={`Quantity for ${item.title}`}>
                          <button
                            type="button"
                            onClick={() => setItemQty(item.sku, qty - 1)}
                            aria-label={`Remove one ${item.title}`}
                          >
                            <MinusIcon size={12} />
                          </button>
                          <span>{qty}</span>
                          <button
                            type="button"
                            onClick={() => increment(item.sku)}
                            aria-label={`Add one more ${item.title}`}
                          >
                            <PlusIcon size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* RIGHT: Pillowy Blush-Petal Live Box Summary */}
          <aside className="petal-summary-card" aria-label="Your box summary">
            <div className="petal-summary-head">
              <div>
                <p className="petal-summary-kicker">
                  {totalCount} {totalCount === 1 ? 'ITEM' : 'ITEMS'} IN YOUR BOX
                </p>
                <h3>Your JiaJan Box</h3>
              </div>
              {totalCount > 0 && (
                <button type="button" className="petal-clear-link" onClick={clearBag}>
                  Clear
                </button>
              )}
            </div>

            <div className="petal-visual-tray" ref={trayRef}>
              {visualItems.length === 0 ? (
                <div className="petal-tray-empty">
                  <img src={HOUSE.seals.goldSm} width="54" height="54" alt="" />
                  <p>Tap + beside any lip tint or soap to pack your box.</p>
                </div>
              ) : (
                <>
                  <div className="petal-tray-chips">
                    {visualItems.map(({ item, key }) => (
                      <button
                        key={key}
                        type="button"
                        className="petal-tray-chip"
                        onClick={() => setItemQty(item.sku, qtyOf(item.sku) - 1)}
                        aria-label={`Take one ${item.title} out of box`}
                        title={`Tap to remove one ${item.title}`}
                      >
                        <img src={item.photo.small} width="54" height="54" alt="" />
                      </button>
                    ))}
                  </div>
                  {totalCount > 8 && (
                    <span className="petal-tray-more">+{totalCount - 8} more inside</span>
                  )}
                </>
              )}
            </div>

            {entries.length > 0 && (
              <ul className="ticket-lines">
                {entries.map(({ item, qty }) => (
                  <li key={item.sku}>
                    <span className="ticket-item-name">
                      <b>{qty}×</b> {item.title}
                      <small>({item.weight})</small>
                    </span>
                    <span className="ticket-line-right">
                      <strong>{item.mrp ? formatINR(item.mrp * qty) : 'Ask'}</strong>
                      <button
                        type="button"
                        onClick={() => setItemQty(item.sku, qty - 1)}
                        aria-label={`Remove one ${item.title}`}
                      >
                        <MinusIcon size={12} />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <label className="ticket-gift-input">
              <span>Gift tag (optional)</span>
              <input
                type="text"
                maxLength={32}
                placeholder="Write a recipient name..."
                value={giftTo}
                onChange={(e) => setGiftTo(e.target.value)}
              />
              {giftTo.trim() && (
                <em className="petal-gift-preview">
                  Included on order:{' '}
                  {/^for\s+/i.test(giftTo.trim()) ? giftTo.trim() : `For ${giftTo.trim()}`}
                </em>
              )}
            </label>

            <div className="petal-summary-foot">
              <div className="ticket-total-row">
                <span>{unpricedEntries.length > 0 ? 'CONFIRMED SUBTOTAL' : 'TOTAL'}</span>
                <strong>{formatINR(pricedSubtotal)}</strong>
              </div>
              {unpricedEntries.length > 0 && (
                <p className="ticket-ask-note">
                  + price to confirm for {unpricedEntries.map((e) => e.item.title).join(', ')}
                </p>
              )}
              <button
                type="button"
                className="btn-berry btn-berry--full"
                disabled={totalCount === 0}
                onClick={() => setDrawerOpen(true)}
              >
                <span>Order on WhatsApp</span>
                <ArrowRightIcon size={15} />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
