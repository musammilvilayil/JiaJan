import { HOUSE } from '../data/catalog'
import { useBag } from '../lib/bag'
import { whatsappLink } from '../lib/order'

const STEPS = [
  ['Fill your bag', 'Choose shades and soaps.'],
  ['Add your details', 'Your name, town and PIN code.'],
  ['Send on WhatsApp', 'The order message is already written for you.'],
]

// Shows the order message taking shape as the bag fills.
function ChatPreview() {
  const { lines } = useBag()
  return (
    <div className="chat" aria-label="Preview of your WhatsApp order">
      <p className="chat-head">{HOUSE.brand} · WhatsApp</p>
      <div className="bubble">
        <p>Hello {HOUSE.brand}, I would like to order:</p>
        {lines.length > 0 ? (
          <ul>
            {lines.map(({ sku, product, variant, qty }) => (
              <li key={sku}>{product.name} ({variant.weight}) × {qty}</li>
            ))}
          </ul>
        ) : (
          <p className="chat-hint">Your picks appear here.</p>
        )}
      </div>
    </div>
  )
}

export function About() {
  return (
    <>
      <section className="how" aria-labelledby="how-title">
        <div className="wrap how-grid">
          <div>
            <h2 id="how-title">How to order</h2>
            <ol>
              {STEPS.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <ChatPreview />
        </div>
      </section>

      <section className="story" id="story" aria-labelledby="story-title">
        <div className="wrap story-inner">
          <img src="/img/brand/logo-white-256.webp" width="150" height="150" alt="JiaJan seal" loading="lazy" />
          <h2 id="story-title">{HOUSE.motto}</h2>
          <p>Every brand starts with a dream… Ours is simple: to bring nature back into your home.</p>
          <p>Handmade. Pure. Natural.</p>
        </div>
      </section>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <strong>{HOUSE.brand}</strong>
          <address>{HOUSE.addressLines.map((line) => <span key={line}>{line}</span>)}</address>
        </div>
        <div>
          <a href={whatsappLink(`Hello ${HOUSE.brand}, I have a question.`)} target="_blank" rel="noreferrer">WhatsApp {HOUSE.phoneDisplay}</a>
          <a href={`tel:${HOUSE.phoneHref}`}>Call {HOUSE.phoneDisplay}</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
