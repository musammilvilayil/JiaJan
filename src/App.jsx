import { useEffect } from 'react'
import { PRODUCTS } from './data/catalog'
import { BagProvider, useBag } from './lib/bag'
import { useOverlay } from './lib/overlay'
import { Link, navigate, useRoute } from './lib/router'
import { fullName, rupees } from './lib/order'
import { Header } from './components/Header'
import { Footer } from './components/About'
import { Dialog } from './components/Dialog'
import { BagDrawer } from './components/BagDrawer'
import { Home } from './pages/Home'
import { ShopPage } from './pages/ShopPage'
import { ProductPage } from './pages/ProductPage'

function Store() {
  const { path, search } = useRoute()
  const { overlay, open, close } = useOverlay()
  const { count, subtotal, toast } = useBag()
  const product = PRODUCTS.find((p) => path === `/product/${p.slug}`)

  useEffect(() => {
    const name = product ? fullName(product) : path === '/shop' ? 'Shop' : null
    document.title = name ? `${name} · JiaJan` : 'JiaJan · Herbal lip & cheek tints and handmade soaps'
  }, [path, product])

  let page
  if (path === '/') page = <Home />
  else if (path === '/shop') page = <ShopPage key={search} search={search} />
  else if (product) page = <ProductPage key={product.slug} product={product} onBag={() => open('bag')} />
  else {
    page = (
      <div className="wrap empty">
        <h1>Page not found</h1>
        <Link className="btn btn-primary" to="/shop">Go to the shop</Link>
      </div>
    )
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={path} search={search} onBag={() => open('bag')} />

      <main id="main">{page}</main>
      <Footer />

      {count > 0 && (
        <button type="button" className="bag-bar" onClick={() => open('bag')}>
          <span>{count} {count === 1 ? 'item' : 'items'}{subtotal > 0 && ` · ${rupees(subtotal)}`}</span>
          <strong>View bag</strong>
        </button>
      )}

      <div className="toast" role="status">{toast && !overlay && <p>{toast}</p>}</div>

      <Dialog open={overlay === 'bag'} onClose={close} title="Your bag" className="dialog-bag">
        <BagDrawer onShop={() => navigate('/shop')} />
      </Dialog>
    </>
  )
}

export function App() {
  return (
    <BagProvider>
      <Store />
    </BagProvider>
  )
}
