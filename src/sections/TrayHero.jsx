import { useState } from 'react'
import { HOUSE, SHADES } from '../atelier/catalog'
import { useBag } from '../atelier/bagContext'
import { buildInquiryLink, formatINR } from '../atelier/whatsapp'
import { ArrowLeftIcon, ArrowRightIcon, MinusIcon, PlusIcon } from '../ui/Icons'

const PETAL_GLOWS = {
  'tint-classic-red': 'rgba(181, 36, 56, 0.14)',
  'tint-dusty-rose': 'rgba(176, 98, 102, 0.16)',
  'tint-redwood': 'rgba(146, 36, 46, 0.15)',
  'tint-velvet-red': 'rgba(162, 26, 46, 0.15)',
  'tint-wild-ruby': 'rgba(116, 36, 52, 0.16)',
}

/**
 * Soft Rose Petal Boutique — Centered Hero with Big Jar:
 * Airy sunlit blush-petal backdrop, centered Playfair editorial headline,
 * huge floating real photographed glass jar (with instant Open jar / Printed label flip),
 * tactile 5-shade pigment switcher pills, and direct Add / Inspect CTAs.
 */
export function TrayHero({ onInspectProduct }) {
  const { qtyOf, increment, setItemQty } = useBag()
  const [activeIdx, setActiveIdx] = useState(2) // Start on Redwood (₹200)
  const [showLabel, setShowLabel] = useState(false)

  const shade = SHADES[activeIdx]
  const qty = qtyOf(shade.sku)
  const hasLabel = Boolean(shade.labelPhoto)
  const activePhoto = showLabel && hasLabel ? shade.labelPhoto : shade.photo
  const petalGlow = PETAL_GLOWS[shade.sku] || PETAL_GLOWS['tint-redwood']

  const selectShade = (idx) => {
    setActiveIdx(idx)
    setShowLabel(false)
  }

  const prev = () => selectShade((activeIdx - 1 + SHADES.length) % SHADES.length)
  const next = () => selectShade((activeIdx + 1) % SHADES.length)

  return (
    <section
      className="petal-hero"
      id="hero"
      aria-labelledby="hero-title"
      style={{ '--petal-glow': petalGlow }}
    >
      <div className="wrap petal-hero-inner">
        <div className="petal-hero-head">
          <p className="petal-pill-tag">
            <i aria-hidden="true" />
            <span>{HOUSE.motto} · {HOUSE.locationShort}</span>
          </p>

          <h1 id="hero-title" className="petal-hero-title">
            Herbal tint, <em>pure petals.</em>
          </h1>

          <p className="petal-hero-sub">
            Small-batch {shade.weight} lip &amp; cheek tints and handmade herbal
            soaps — {shade.lidPromise.toLowerCase()}.
          </p>
        </div>

        {/* Centered Big Jar Showcase Stage */}
        <div className="petal-stage-wrap">
          <button
            type="button"
            className="petal-arrow"
            onClick={prev}
            aria-label="Previous shade"
          >
            <ArrowLeftIcon size={17} />
          </button>

          <div className="petal-medallion">
            <span className="petal-code-pill">
              No. {shade.code} / 05
            </span>

            <div className="petal-seal-badge" aria-hidden="true">
              <img src={HOUSE.seals.goldSm} width="54" height="54" alt="" />
            </div>

            <button
              type="button"
              className="petal-jar-btn"
              onClick={() => onInspectProduct(shade)}
              aria-label={`Inspect ${shade.title} jar up close`}
            >
              <img
                key={`${shade.sku}-${showLabel ? 'label' : 'jar'}`}
                src={activePhoto.base}
                srcSet={`${activePhoto.small} 320w, ${activePhoto.base} 660w`}
                sizes="(min-width: 900px) 360px, 72vw"
                width={activePhoto.width}
                height={activePhoto.height}
                alt={
                  showLabel && hasLabel
                    ? `${shade.title} printed jar base label`
                    : `${shade.title} open glass lip and cheek tint jar`
                }
                fetchPriority="high"
              />
            </button>

            <div className="petal-medallion-foot">
              {hasLabel ? (
                <div className="petal-view-pill" role="group" aria-label="Switch jar view">
                  <button
                    type="button"
                    className={!showLabel ? 'is-on' : ''}
                    onClick={() => setShowLabel(false)}
                  >
                    Open jar
                  </button>
                  <button
                    type="button"
                    className={showLabel ? 'is-on' : ''}
                    onClick={() => setShowLabel(true)}
                  >
                    Printed label
                  </button>
                </div>
              ) : (
                <span className="petal-spec-chip">8 g square glass · Gold lid</span>
              )}
            </div>
          </div>

          <button
            type="button"
            className="petal-arrow"
            onClick={next}
            aria-label="Next shade"
          >
            <ArrowRightIcon size={17} />
          </button>
        </div>

        {/* Centered Interactive 5-Shade Pigment Swatches */}
        <div className="petal-swatches" role="tablist" aria-label="Choose tint shade">
          {SHADES.map((item, idx) => {
            const isSelected = idx === activeIdx
            return (
              <button
                key={item.sku}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`petal-swatch${isSelected ? ' is-on' : ''}`}
                style={{ '--dot-pigment': item.pigment }}
                onClick={() => selectShade(idx)}
              >
                <span className="petal-swatch-dot" aria-hidden="true" />
                <span>{item.title}</span>
              </button>
            )
          })}
        </div>

        {/* Centered Active Shade Readout & Action Pill Row */}
        <div key={shade.sku} className="petal-active-bar">
          <div className="petal-active-text">
            <strong>{shade.title}</strong>
            <span className="petal-sep" aria-hidden="true">·</span>
            <em>“{shade.tagline}”</em>
            <span className="petal-sep" aria-hidden="true">·</span>
            {shade.mrp ? (
              <b className="petal-active-price">{formatINR(shade.mrp)}</b>
            ) : (
              <a
                className="petal-ask-link"
                href={buildInquiryLink(shade, 'price')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask price on WhatsApp
              </a>
            )}
          </div>

          <div className="petal-cta-row">
            {qty === 0 ? (
              <button
                type="button"
                className="btn-berry"
                onClick={() => increment(shade.sku)}
              >
                <PlusIcon size={15} />
                <span>
                  {shade.mrp
                    ? `Add ${shade.title} — ${formatINR(shade.mrp)}`
                    : `Add ${shade.title} to bag`}
                </span>
              </button>
            ) : (
              <div className="btn-berry-stepper" role="group" aria-label={`Quantity for ${shade.title}`}>
                <button
                  type="button"
                  onClick={() => setItemQty(shade.sku, qty - 1)}
                  aria-label={`Remove one ${shade.title}`}
                >
                  <MinusIcon size={14} />
                </button>
                <span>{qty} {shade.title} in bag</span>
                <button
                  type="button"
                  onClick={() => increment(shade.sku)}
                  aria-label={`Add one more ${shade.title}`}
                >
                  <PlusIcon size={14} />
                </button>
              </div>
            )}

            <button
              type="button"
              className="btn-petal-outline"
              onClick={() => onInspectProduct(shade)}
            >
              <span>Inspect jar &amp; label</span>
              <ArrowRightIcon size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
