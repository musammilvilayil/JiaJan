import { site } from '../data/site'
import { whatsappUrl } from '../lib/order'
import { gsap, useScene } from '../lib/motion'
import { Daylight } from '../ui/Daylight'
import { Icon } from '../ui/Icon'
import './story.css'

/** Evening. The story poster's words, and where JiaJan lives. */
export function Story() {
  const root = useScene((q, { calm, root }) => {
    if (calm) return
    // The last of the light goes long and low before it leaves the floor.
    gsap.fromTo(q('.drift'), { xPercent: -30, skewX: 34, opacity: 1 }, {
      xPercent: 60, skewX: 46, opacity: 0.35, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom bottom', scrub: true },
    })
  })

  return (
    <section className="chapter evening" id="story" ref={root} aria-labelledby="story-title">
      <div className="wall">
        <h2 id="story-title">Our Story Begins.</h2>
        <p className="lead">Every brand starts with a dream… Ours is simple — to bring nature back into your home.</p>
        <p className="caps">Handmade. Pure. Natural.</p>
      </div>
      <div className="floor">
        <Daylight className="dusk" />
        <div className="visit">
          <h3>Find JiaJan</h3>
          <address>
            {site.name}<br />
            {site.address.map((line) => <span key={line}>{line}<br /></span>)}
          </address>
          <div className="visit-links">
            <a className="btn" href={whatsappUrl('Hello JiaJan, ')} target="_blank" rel="noreferrer"><span>Message on WhatsApp</span><Icon name="chat" size={20} /></a>
            <a className="btn line" href={`tel:${site.tel}`}><span>Call {site.phone}</span><Icon name="phone" size={20} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <img src="/img/brand/logo-white-256.webp" width="256" height="256" alt="JiaJan, homemade products" loading="lazy" />
      <div>
        <p className="foot-name">Nature in Home</p>
        <p>Prices, weights and claims on this site are the ones printed on JiaJan’s own labels and posters. Where a label prints no price, ask on WhatsApp.</p>
      </div>
    </footer>
  )
}
