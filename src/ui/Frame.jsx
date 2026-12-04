import { useCart } from '../lib/cart'
import { goTo } from '../lib/motion'
import { Icon } from './Icon'

/**
 * The veranda you look out from: a teak beam across the top that carries the name and the basket,
 * and a teak pillar at each edge. It stays while the courtyard scrolls past.
 */
export function Frame() {
  const { count, setOpen, pulse } = useCart()
  return (
    <>
      <header className="beam">
        <a className="beam-home" href="#tints" onClick={(e) => { e.preventDefault(); goTo('#tints') }}>
          <img src="/img/brand/logo-gold-96.webp" width="96" height="96" alt="" />
          <span>JiaJan</span>
        </a>
        <button type="button" className="beam-basket" onClick={() => setOpen(true)} aria-label={`Open your basket, ${count} ${count === 1 ? 'item' : 'items'}`}>
          <Icon name="basket" size={22} />
          <span>Basket</span>
          <b key={pulse} className={pulse ? 'bump' : undefined}>{count}</b>
        </button>
      </header>
      <div className="pillar left" aria-hidden="true" />
      <div className="pillar right" aria-hidden="true" />
    </>
  )
}
