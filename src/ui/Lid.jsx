import { askUrl, rupees } from '../lib/order'

export const pad = (n) => String(n).padStart(2, '0')

function Ask({ product, what }) {
  return <a href={askUrl(product, what)} target="_blank" rel="noreferrer" aria-label={`Ask JiaJan the ${what} on WhatsApp`}>Ask</a>
}

/**
 * The round white label from the top of a JiaJan lid, in its gold rim.
 * Every product's facts sit here in the same order: weight, price, shelf life, then use.
 * A fact the labels and posters do not print keeps its place and says "Ask".
 */
export function Lid({ product, as: Name = 'h3', className = '', children }) {
  const p = product
  return (
    <div className={`lid${p.name.length > 14 ? ' long' : ''} ${className}`}>
      <div className="lid-paper">
        {p.no && <span className="lid-no" aria-hidden="true">{pad(p.no)}\{pad(p.of)}</span>}
        <Name className="lid-name">{p.name}</Name>
        <span className="lid-family">{p.family}</span>
        {children}
        <dl className="lid-facts">
          <div><dt>Weight</dt><dd>{p.weight}</dd></div>
          <div><dt>Price</dt><dd>{p.price ? rupees(p.price) : <Ask product={p} what="price" />}</dd></div>
          <div><dt>Shelf life</dt><dd>{p.shelf ?? <Ask product={p} what="shelf life" />}</dd></div>
          <div className="lid-use"><dt>{p.useLabel}</dt><dd>{p.use}</dd></div>
        </dl>
      </div>
    </div>
  )
}
