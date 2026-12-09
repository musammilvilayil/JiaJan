import { useEffect, useRef, useState } from 'react'
import { HOUSE } from '../atelier/catalog'
import { useBag } from '../atelier/bagContext'
import { buildWhatsAppLink, composeOrderText, formatINR } from '../atelier/whatsapp'
import { CloseIcon, CopyIcon, MinusIcon, PlusIcon, WhatsAppIcon } from './Icons'

export function BagSheet() {
  const {
    entries,
    totalCount,
    pricedSubtotal,
    unpricedEntries,
    giftTo,
    drawerOpen,
    setDrawerOpen,
    setItemQty,
    clearBag,
  } = useBag()

  const [details, setDetails] = useState({
    fullName: '',
    town: '',
    pin: '',
    note: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [copied, setCopied] = useState(false)
  const closeRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    if (!drawerOpen) return
    const prevFocus = document.activeElement

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false)
        return
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKey)
    const raf = window.requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      window.removeEventListener('keydown', onKey)
      window.cancelAnimationFrame(raf)
      if (prevFocus instanceof HTMLElement) prevFocus.focus()
    }
  }, [drawerOpen, setDrawerOpen])

  if (!drawerOpen) return null

  const errors = {
    fullName: !details.fullName.trim() ? 'Add your name so JiaJan knows who the order is for.' : null,
    town: !details.town.trim() ? 'Add your town or city.' : null,
    pin: details.pin.length !== 6 ? 'Enter all 6 digits of your pincode.' : null,
  }

  const update = (key) => (e) => {
    const val = key === 'pin' ? e.target.value.replace(/\D/g, '').slice(0, 6) : e.target.value
    setDetails((prev) => ({ ...prev, [key]: val }))
  }

  const previewText = composeOrderText({
    entries,
    pricedSubtotal,
    unpricedEntries,
    details: {
      fullName: details.fullName || '[Your Name]',
      town: details.town || '[Town / City]',
      pin: details.pin || '[Pincode]',
      giftTo,
      note: details.note,
    },
  })

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    const firstErr = Object.keys(errors).find((k) => errors[k])
    if (firstErr) {
      e.currentTarget.elements[firstErr]?.focus()
      return
    }
    const finalMsg = composeOrderText({
      entries,
      pricedSubtotal,
      unpricedEntries,
      details: {
        ...details,
        giftTo,
      },
    })
    window.open(buildWhatsAppLink(finalMsg), '_blank', 'noopener,noreferrer')
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div
      className="sheet-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) setDrawerOpen(false)
      }}
    >
      <aside
        ref={panelRef}
        className="sheet-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
      >
        <div className="sheet-head">
          <div>
            <h2 id="sheet-title">Your JiaJan Bag</h2>
            <p>
              {totalCount === 0
                ? 'Pick tints or soaps to build your WhatsApp order'
                : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} · No online payment needed`}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="sheet-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close bag"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="sheet-scroll">
          {entries.length === 0 ? (
            <div className="sheet-empty">
              <img src={HOUSE.seals.goldSm} width="76" height="76" alt="" />
              <h3>Your bag is empty</h3>
              <p>Pick a tint shade or a handmade soap, and it will wait for you right here.</p>
              <button
                type="button"
                className="btn-solid-dark"
                onClick={() => {
                  setDrawerOpen(false)
                  document.getElementById('tints')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Browse the line-up
              </button>
            </div>
          ) : (
            <>
              <ul className="sheet-items">
                {entries.map(({ item, qty }) => (
                  <li key={item.sku} className="sheet-item">
                    <div className="sheet-thumb">
                      <img src={item.photo.small} width="54" height="54" alt="" />
                    </div>
                    <div className="sheet-item-info">
                      <h3>{item.title}</h3>
                      <p>
                        {item.weight} · {item.mrp ? `${formatINR(item.mrp)} each` : 'Price to confirm'}
                      </p>
                      <div className="sheet-controls">
                        <div className="sheet-stepper">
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
                            onClick={() => setItemQty(item.sku, qty + 1)}
                            aria-label={`Add one ${item.title}`}
                          >
                            <PlusIcon size={12} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="sheet-remove"
                          onClick={() => setItemQty(item.sku, 0)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <strong className="sheet-item-total">
                      {item.mrp ? formatINR(item.mrp * qty) : 'Ask'}
                    </strong>
                  </li>
                ))}
              </ul>

              <div className="sheet-sum">
                <div className="sheet-sum-row">
                  <span>{unpricedEntries.length > 0 ? 'Total so far' : 'Total'}</span>
                  <strong>{formatINR(pricedSubtotal)}</strong>
                </div>
                {unpricedEntries.length > 0 && (
                  <p className="sheet-sum-note">
                    {unpricedEntries.map((e) => e.item.title).join(', ')} does not
                    print a price yet — your WhatsApp message asks JiaJan to confirm it.
                  </p>
                )}
                {giftTo.trim() && (
                  <p className="sheet-gift-badge hand">
                    Gift tag:{' '}
                    {/^for\s+/i.test(giftTo.trim()) ? giftTo.trim() : `For ${giftTo.trim()}`}
                  </p>
                )}
              </div>

              <form className="sheet-form" onSubmit={onSubmit} noValidate>
                <h3>Where should it go?</h3>

                <label className="sheet-field">
                  <span>Your name</span>
                  <input
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ananya Nair"
                    value={details.fullName}
                    onChange={update('fullName')}
                  />
                  {submitted && errors.fullName && <em>{errors.fullName}</em>}
                </label>

                <div className="sheet-field-2">
                  <label className="sheet-field">
                    <span>Town or city</span>
                    <input
                      name="town"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="Perumbavoor / Kochi"
                      value={details.town}
                      onChange={update('town')}
                    />
                    {submitted && errors.town && <em>{errors.town}</em>}
                  </label>
                  <label className="sheet-field">
                    <span>Pincode</span>
                    <input
                      name="pin"
                      type="text"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      placeholder="683550"
                      value={details.pin}
                      onChange={update('pin')}
                    />
                    {submitted && errors.pin && <em>{errors.pin}</em>}
                  </label>
                </div>

                <label className="sheet-field">
                  <span>Optional note (gift / timing)</span>
                  <input
                    name="note"
                    type="text"
                    placeholder="Optional message for JiaJan"
                    value={details.note}
                    onChange={update('note')}
                  />
                </label>

                <button
                  type="button"
                  className="sheet-preview-toggle"
                  onClick={() => setShowPreview((p) => !p)}
                >
                  {showPreview ? 'Hide WhatsApp message' : 'Preview WhatsApp message'}
                </button>

                {showPreview && <pre className="sheet-preview-box">{previewText}</pre>}

                <button type="submit" className="sheet-wa-submit">
                  <WhatsAppIcon size={17} />
                  <span>Send order on WhatsApp</span>
                </button>

                <button type="button" className="sheet-copy-btn" onClick={onCopy}>
                  <CopyIcon size={14} />
                  <span>{copied ? 'Order text copied!' : 'Copy order text'}</span>
                </button>

                <button type="button" className="sheet-clear-all" onClick={clearBag}>
                  Clear bag
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  )
}
