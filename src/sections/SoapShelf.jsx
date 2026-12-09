import { useState } from 'react'
import { CHARCOAL_DETOX, HERBAL_BARS } from '../atelier/catalog'
import { useBag } from '../atelier/bagContext'
import { formatINR } from '../atelier/whatsapp'
import { MinusIcon, PlusIcon } from '../ui/Icons'

const ALL_SOAPS = [
  ...HERBAL_BARS.map((bar) => ({
    ...bar,
    group: 'glow',
    isCharcoalGroup: false,
    wash:
      bar.slug === 'papaya'
        ? '#FBF3E8'
        : bar.slug === 'ramacham'
          ? '#F6EFE8'
          : '#F1F2F8',
  })),
  {
    sku: CHARCOAL_DETOX.variants[0].sku,
    slug: 'charcoal',
    title: CHARCOAL_DETOX.title,
    category: CHARCOAL_DETOX.category,
    weight: '100 g / 75 g',
    mrp: 120,
    tagline: CHARCOAL_DETOX.tagline,
    ritualNote:
      'Activated charcoal pulls out dirt & impurities, controls excess oil, cleans pores deeply, and helps reduce acne.',
    skinType: CHARCOAL_DETOX.skinType,
    benefits: CHARCOAL_DETOX.claims,
    photo: CHARCOAL_DETOX.photo,
    group: 'detox',
    isCharcoalGroup: true,
    wash: '#F3EFF0',
  },
]

const FILTER_TABS = [
  { id: 'all', label: 'All soaps', count: 4 },
  { id: 'glow', label: 'Glow Trio', count: 3 },
  { id: 'detox', label: 'Charcoal Detox', count: 1 },
]

/**
 * Soft Rose Petal Boutique — Airy Rounded 2x2 Handmade Herbal Soap Card Grid
 */
export function SoapShelf({ onInspectProduct }) {
  const { qtyOf, increment, setItemQty } = useBag()
  const [filter, setFilter] = useState('all')
  const [charcoalSizeIdx, setCharcoalSizeIdx] = useState(0)

  const visible =
    filter === 'all' ? ALL_SOAPS : ALL_SOAPS.filter((item) => item.group === filter)

  return (
    <section className="shelf-section" id="soaps" aria-labelledby="shelf-title">
      <div className="wrap">
        <header className="section-head-center">
          <p className="kicker-plain">02 · HANDMADE HERBAL SOAPS</p>
          <h2 id="shelf-title" className="split-heading">
            <strong>Daily bars for</strong> <em>soft glow</em>
          </h2>
          <p className="section-sub">
            Handcrafted, pure, and gentle for every skin type — pick from the
            Glow Trio or deep-cleansing Charcoal Detox.
          </p>

          <div className="shelf-pills" role="group" aria-label="Filter handmade soaps">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`shelf-pill${filter === tab.id ? ' is-on' : ''}`}
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
              >
                <span>{tab.label}</span>
                <b>{tab.count}</b>
              </button>
            ))}
          </div>
        </header>

        <div className={`soap-cards-grid${visible.length === 1 ? ' is-single' : ''}`}>
          {visible.map((soap) => {
            const buyTarget = soap.isCharcoalGroup
              ? CHARCOAL_DETOX.variants[charcoalSizeIdx]
              : soap
            const qty = qtyOf(buyTarget.sku)

            return (
              <article key={soap.slug} className="soap-boutique-card">
                <button
                  type="button"
                  className="soap-card-media"
                  style={{ '--soap-wash': soap.wash }}
                  onClick={() => onInspectProduct(soap)}
                  aria-label={`Inspect ${soap.title}`}
                >
                  <span className="soap-card-badge">{soap.category}</span>
                  <img
                    src={soap.photo.base}
                    srcSet={`${soap.photo.small} 400w, ${soap.photo.base} 1020w`}
                    sizes="(min-width: 900px) 42vw, 90vw"
                    width={soap.photo.width}
                    height={soap.photo.height}
                    loading="lazy"
                    alt={`${soap.title} handmade herbal soaps`}
                  />
                </button>

                <div className="soap-card-body">
                  <div className="soap-card-top">
                    <div>
                      <h3>{soap.title}</h3>
                      <p className="soap-card-note">
                        “{soap.tagline}” — {soap.ritualNote}
                      </p>
                    </div>
                    <div className="soap-card-price">
                      <strong>{formatINR(buyTarget.mrp)}</strong>
                      <small>{buyTarget.weight}</small>
                    </div>
                  </div>

                  <ul className="soap-card-chips">
                    {soap.benefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                    <li>{soap.skinType}</li>
                  </ul>

                  {soap.isCharcoalGroup && (
                    <div className="charcoal-size-toggle" role="radiogroup" aria-label="Charcoal soap weight">
                      {CHARCOAL_DETOX.variants.map((v, idx) => (
                        <button
                          key={v.sku}
                          type="button"
                          role="radio"
                          aria-checked={idx === charcoalSizeIdx}
                          className={idx === charcoalSizeIdx ? 'is-on' : ''}
                          onClick={() => setCharcoalSizeIdx(idx)}
                        >
                          {v.weight} · {formatINR(v.mrp)}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="soap-card-actions">
                    {qty === 0 ? (
                      <button
                        type="button"
                        className="btn-berry btn-berry--sm"
                        onClick={() => increment(buyTarget.sku)}
                      >
                        <PlusIcon size={14} />
                        <span>Add · {formatINR(buyTarget.mrp)}</span>
                      </button>
                    ) : (
                      <div className="btn-berry-stepper btn-berry-stepper--sm" role="group" aria-label={`Quantity for ${buyTarget.title}`}>
                        <button
                          type="button"
                          onClick={() => setItemQty(buyTarget.sku, qty - 1)}
                          aria-label={`Remove one ${buyTarget.title}`}
                        >
                          <MinusIcon size={13} />
                        </button>
                        <span>{qty} in bag</span>
                        <button
                          type="button"
                          onClick={() => increment(buyTarget.sku)}
                          aria-label={`Add one more ${buyTarget.title}`}
                        >
                          <PlusIcon size={13} />
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      className="btn-petal-outline btn-petal-outline--sm"
                      onClick={() => onInspectProduct(soap)}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
