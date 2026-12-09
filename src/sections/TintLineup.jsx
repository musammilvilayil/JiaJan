import { SHADES } from '../atelier/catalog'
import { useBag } from '../atelier/bagContext'
import { formatINR } from '../atelier/whatsapp'
import { MinusIcon, PlusIcon } from '../ui/Icons'

const CARD_PETAL_WASHES = {
  'tint-classic-red': '#FBF0F2',
  'tint-dusty-rose': '#FAF0EF',
  'tint-redwood': '#F9ECEC',
  'tint-velvet-red': '#FBEFF1',
  'tint-wild-ruby': '#F6EAEB',
}

/**
 * Soft Rose Petal Boutique — Airy Rounded Card Grid Shop for all 5 Shades
 */
export function TintLineup({ onInspectProduct }) {
  const { qtyOf, increment, setItemQty } = useBag()

  return (
    <section className="lineup-section" id="tints" aria-labelledby="lineup-title">
      <div className="wrap">
        <header className="section-head-center">
          <p className="kicker-plain">01 · HERBAL LIP &amp; CHEEK TINTS</p>
          <h2 id="lineup-title" className="split-heading">
            <strong>Five</strong> <em>hand-poured shades</em>
          </h2>
          <p className="section-sub">
            8 g square glass jars with brushed gold lids. Tap any jar to view
            its real printed base label &amp; care note.
          </p>
        </header>

        <div className="petal-cards-grid">
          {SHADES.map((shade) => {
            const qty = qtyOf(shade.sku)
            const wash = CARD_PETAL_WASHES[shade.sku] || '#F9ECEE'

            return (
              <article key={shade.sku} className="petal-product-card">
                <button
                  type="button"
                  className="petal-card-media"
                  style={{ '--card-wash': wash }}
                  onClick={() => onInspectProduct(shade)}
                  aria-label={`Inspect ${shade.title} Herbal Lip and Cheek Tint`}
                >
                  <span className="petal-card-num">{shade.code}</span>
                  {shade.labelPhoto && (
                    <span className="petal-card-label-pill">Printed label ↗</span>
                  )}
                  <img
                    src={shade.photo.base}
                    srcSet={`${shade.photo.small} 320w, ${shade.photo.base} 620w`}
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 86vw"
                    width={shade.photo.width}
                    height={shade.photo.height}
                    loading="lazy"
                    alt={`${shade.title} open glass jar`}
                  />
                </button>

                <div className="petal-card-body">
                  <div className="petal-card-top">
                    <span className="petal-card-name-wrap">
                      <i
                        className="pigment-pip"
                        style={{ backgroundColor: shade.pigment }}
                        aria-hidden="true"
                      />
                      <h3>{shade.title}</h3>
                    </span>
                    <strong className="petal-card-price">
                      {shade.mrp ? formatINR(shade.mrp) : 'Ask price'}
                    </strong>
                  </div>

                  <p className="petal-card-tagline">{shade.tagline}</p>

                  <p className="petal-card-meta">
                    {shade.weight} · {shade.shelfLife} · 100% Herbal
                  </p>

                  <div className="petal-card-cta">
                    {qty === 0 ? (
                      <button
                        type="button"
                        className="petal-add-btn"
                        onClick={() => increment(shade.sku)}
                        aria-label={`Add ${shade.title} to bag`}
                      >
                        <PlusIcon size={14} />
                        <span>{shade.mrp ? `Add to bag · ${formatINR(shade.mrp)}` : 'Add to bag'}</span>
                      </button>
                    ) : (
                      <div className="petal-qty-pill" role="group" aria-label={`Quantity for ${shade.title}`}>
                        <button
                          type="button"
                          onClick={() => setItemQty(shade.sku, qty - 1)}
                          aria-label={`Remove one ${shade.title}`}
                        >
                          <MinusIcon size={13} />
                        </button>
                        <span>{qty} in bag</span>
                        <button
                          type="button"
                          onClick={() => increment(shade.sku)}
                          aria-label={`Add one more ${shade.title}`}
                        >
                          <PlusIcon size={13} />
                        </button>
                      </div>
                    )}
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
