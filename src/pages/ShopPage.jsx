import { Shop } from '../components/Shop'

const TITLES = {
  all: ['Shop', 'Every JiaJan tint and soap, handmade at home.'],
  tint: ['Lip & cheek tints', 'Five herbal shades in 8 g glass jars with gold lids.'],
  soap: ['Herbal soaps', 'Four handmade bars, gentle for all skin types.'],
}

export function ShopPage({ search }) {
  const params = new URLSearchParams(search)
  const category = TITLES[params.get('c')] ? params.get('c') : 'all'
  const [title, text] = TITLES[category]

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
      </header>
      <Shop category={category} focusSearch={params.has('search')} />
    </>
  )
}
