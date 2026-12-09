import { HOUSE } from '../atelier/catalog'
import { useBag } from '../atelier/bagContext'
import { formatINR } from '../atelier/whatsapp'

const NAV_LINKS = [
  { id: 'tints', label: 'Lip & Cheek' },
  { id: 'soaps', label: 'Soaps' },
  { id: 'pack-box', label: 'Gift Box' },
  { id: 'book', label: 'Lookbook' },
]

export function TopNav({ activeSection, onNavigate }) {
  const { totalCount, pricedSubtotal, unpricedEntries, bagPulse, drawerOpen, setDrawerOpen, notice } = useBag()

  return (
    <>
      <header className="top-nav-wrap">
        <div className="top-nav-pill">
          <a
            href="#hero"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('hero')
            }}
          >
            <img src={HOUSE.seals.goldIcon} width="34" height="34" alt="" fetchPriority="high" />
            <span>{HOUSE.brand}</span>
          </a>

          <nav className="nav-center" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(item.id)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="nav-bag-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open bag, ${totalCount} ${totalCount === 1 ? 'item' : 'items'}`}
          >
            <span>Bag</span>
            <b key={bagPulse} className={bagPulse > 0 ? 'is-pop' : undefined}>
              {totalCount}
            </b>
          </button>
        </div>
      </header>

      {notice && (
        <div className="bag-toast" role="status" aria-live="polite">
          <span>{notice}</span>
          <button type="button" onClick={() => setDrawerOpen(true)}>
            View bag →
          </button>
        </div>
      )}

      {totalCount > 0 && !drawerOpen && (
        <button
          type="button"
          className="phone-bag-bar"
          onClick={() => setDrawerOpen(true)}
          aria-label={`Open bag with ${totalCount} items`}
        >
          <span className="phone-bag-info">
            <strong>
              {totalCount} {totalCount === 1 ? 'item' : 'items'} in bag
            </strong>
            <span>
              {unpricedEntries.length > 0 && pricedSubtotal === 0
                ? 'Price to confirm on WhatsApp'
                : `${formatINR(pricedSubtotal)}${unpricedEntries.length > 0 ? ' + ask price' : ''}`}
            </span>
          </span>
          <span className="phone-bag-cta">Order on WhatsApp →</span>
        </button>
      )}
    </>
  )
}
