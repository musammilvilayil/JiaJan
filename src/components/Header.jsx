import { useBag } from '../lib/bag'
import { Link } from '../lib/router'
import { BagIcon, SearchIcon } from './Icons'

const LINKS = [
  ['/', 'Home'],
  ['/shop', 'Shop'],
  ['/shop?c=tint', 'Tints'],
  ['/shop?c=soap', 'Soaps'],
  ['/#story', 'Our story'],
]

export function Header({ path, search, onBag }) {
  const { count } = useBag()
  const here = path + search
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link className="brand" to="/">
          <img src="/img/brand/logo-gold-96.webp" width="40" height="40" alt="" />
          <span>JiaJan</span>
        </Link>
        <nav className="header-nav" aria-label="Main">
          {LINKS.map(([to, label]) => (
            <Link key={to} to={to} aria-current={here === to ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="icon-btn" to="/shop?search=1" aria-label="Search products">
            <SearchIcon />
          </Link>
          <button type="button" data-bag className="icon-btn" onClick={onBag} aria-label={`Open bag, ${count} items`}>
            <BagIcon />
            {count > 0 && <span className="badge" key={count}>{count}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
