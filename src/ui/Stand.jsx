/** A product cutout with a small and a full-size source. */
export function Pic({ img, sizes = '30vw', alt = '', eager = false, className = '' }) {
  return (
    <img
      className={className}
      src={`/img/${img.file}.webp`}
      srcSet={`/img/${img.file}-sm.webp ${Math.round(img.w / 2)}w, /img/${img.file}.webp ${img.w}w`}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      draggable="false"
    />
  )
}

// Half of an ellipse lying on the floor, so the ring can pass behind the product and in front of it.
const arc = (front) => (front ? 'M197 20A97 17 0 0 1 3 20' : 'M3 20A97 17 0 0 1 197 20')

/**
 * Something standing on the polished floor: the product, its reflection, and,
 * once it is in the basket, the gold JiaJan ring drawn round its foot.
 */
export function Stand({ img, sizes, alt, eager, ringed = false, className = '' }) {
  return (
    <span className={`stand${ringed ? ' ringed' : ''} ${className}`}>
      <svg className="ring back" viewBox="0 0 200 40" aria-hidden="true"><path d={arc(false)} pathLength="1" /></svg>
      <Pic className="thing" img={img} sizes={sizes} alt={alt} eager={eager} />
      <Pic className="mirror" img={img} sizes={sizes} eager={eager} />
      <svg className="ring front" viewBox="0 0 200 40" aria-hidden="true"><path d={arc(true)} pathLength="1" /></svg>
    </span>
  )
}
