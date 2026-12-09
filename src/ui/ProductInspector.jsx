import { useEffect, useRef, useState } from 'react'
import { CHARCOAL_DETOX } from '../atelier/catalog'
import { useBag } from '../atelier/bagContext'
import { buildInquiryLink, formatINR } from '../atelier/whatsapp'
import { CloseIcon, MinusIcon, PlusIcon, WhatsAppIcon } from './Icons'

/**
 * Clean Noolam-inspired full-focus studio inspector (06-rack-saree-detail.png):
 * Soft blurred luminous backdrop, sharp large real product photo, OPEN JAR / PRINTED LABEL
 * toggle (for Redwood & Velvet Red), or 100 g / 75 g toggle (for Charcoal Detox).
 */
export function ProductInspector({ product, onClose }) {
  const { qtyOf, increment, setItemQty } = useBag()
  const [viewMode, setViewMode] = useState('front')
  const [charcoalIdx, setCharcoalIdx] = useState(0)
  const closeRef = useRef(null)

  useEffect(() => {
    setViewMode('front')
    setCharcoalIdx(0)
  }, [product])

  useEffect(() => {
    if (!product) return
    const prevFocus = document.activeElement
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const raf = window.requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      window.removeEventListener('keydown', onKey)
      window.cancelAnimationFrame(raf)
      if (prevFocus instanceof HTMLElement) prevFocus.focus()
    }
  }, [product, onClose])

  if (!product) return null

  const isCharcoal = product.sku?.startsWith('soap-charcoal') || product.isCharcoalGroup
  const activeItem = isCharcoal ? CHARCOAL_DETOX.variants[charcoalIdx] : product
  const hasLabel = Boolean(activeItem.labelPhoto)
  const shownPhoto = viewMode === 'label' && hasLabel ? activeItem.labelPhoto : activeItem.photo
  const qty = qtyOf(activeItem.sku)

  return (
    <div
      className="inspector-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="inspector-card">
        <button
          ref={closeRef}
          type="button"
          className="inspector-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <span>CLOSE</span>
          <CloseIcon size={16} />
        </button>

        <div className="inspector-visual">
          <img
            key={`${activeItem.sku}-${viewMode}`}
            src={shownPhoto.base}
            width={shownPhoto.width}
            height={shownPhoto.height}
            alt={
              viewMode === 'label' && hasLabel
                ? `${activeItem.title} printed base label`
                : `${activeItem.title} real product photo`
            }
          />

          {hasLabel && (
            <div className="front-back-toggle" role="group" aria-label="Switch jar view">
              <button
                type="button"
                className={viewMode === 'front' ? 'is-on' : ''}
                onClick={() => setViewMode('front')}
              >
                OPEN JAR
              </button>
              <button
                type="button"
                className={viewMode === 'label' ? 'is-on' : ''}
                onClick={() => setViewMode('label')}
              >
                PRINTED LABEL
              </button>
            </div>
          )}
        </div>

        <div className="inspector-info">
          <p className="inspector-cat">{activeItem.category} · {activeItem.weight}</p>
          <h2 id="inspector-title">{activeItem.title}</h2>
          <p className="inspector-tagline">“{activeItem.tagline}”</p>

          <p className="inspector-price">
            {activeItem.mrp ? `MRP ${formatINR(activeItem.mrp)}` : 'Ask the price on WhatsApp'}
          </p>

          {isCharcoal && (
            <div className="inspector-size-row" role="radiogroup" aria-label="Select soap bar weight">
              {CHARCOAL_DETOX.variants.map((v, i) => (
                <button
                  key={v.sku}
                  type="button"
                  role="radio"
                  aria-checked={i === charcoalIdx}
                  className={i === charcoalIdx ? 'is-on' : ''}
                  onClick={() => setCharcoalIdx(i)}
                >
                  {v.weight} · {formatINR(v.mrp)}
                </button>
              ))}
            </div>
          )}

          {activeItem.type === 'tint' ? (
            <dl className="inspector-facts">
              <div>
                <dt>Promise</dt>
                <dd>{activeItem.lidPromise}</dd>
              </div>
              <div>
                <dt>How to use</dt>
                <dd>{activeItem.howToUse}</dd>
              </div>
              <div>
                <dt>Storage &amp; Shelf Life</dt>
                <dd>{activeItem.storage} Shelf life: {activeItem.shelfLife}.</dd>
              </div>
            </dl>
          ) : (
            <div className="inspector-soap-facts">
              <p className="inspector-skin-note">{product.skinType || 'Gentle for all skin types'}</p>
              <ul className="inspector-chips">
                {(isCharcoal ? CHARCOAL_DETOX.claims : product.benefits || []).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {isCharcoal && (
                <div className="inspector-charcoal-guide">
                  <p><strong>{CHARCOAL_DETOX.actionHeading}</strong> {CHARCOAL_DETOX.actionIntro}</p>
                  <p>{CHARCOAL_DETOX.actions.join(' · ')}.</p>
                </div>
              )}
            </div>
          )}

          <div className="inspector-actions">
            {qty === 0 ? (
              <button
                type="button"
                className="inspector-primary-btn"
                onClick={() => increment(activeItem.sku)}
              >
                <PlusIcon size={16} />
                <span>{activeItem.mrp ? `Add to bag · ${formatINR(activeItem.mrp)}` : 'Add to WhatsApp order'}</span>
              </button>
            ) : (
              <div className="inspector-qty-pill">
                <button
                  type="button"
                  onClick={() => setItemQty(activeItem.sku, qty - 1)}
                  aria-label={`Remove one ${activeItem.title}`}
                >
                  <MinusIcon size={15} />
                </button>
                <span>{qty} in bag</span>
                <button
                  type="button"
                  onClick={() => increment(activeItem.sku)}
                  aria-label={`Add one more ${activeItem.title}`}
                >
                  <PlusIcon size={15} />
                </button>
              </div>
            )}

            {!activeItem.mrp && (
              <a
                className="inspector-wa-link"
                href={buildInquiryLink(activeItem, 'price')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                <span>Ask price directly</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
