import { useEffect, useRef, useState } from 'react'
import { navigate } from '../lib/router'
import { AddControl, Price } from './Controls'
import FlipCard from './FlipCard/FlipCard'
import { CloseIcon } from './Icons'

const cardSize = () => {
  const width = Math.min(340, window.innerWidth - 32)
  return { width, height: Math.max(380, Math.min(Math.round(width * 1.35), window.innerHeight - 110)) }
}

function Card({ product, onClose }) {
  const [flipped, setFlipped] = useState(false)
  const [size] = useState(cardSize)
  const note = product.details.find(([term]) => term === 'How to use' || term === 'Good for')

  // Show the poster for a moment, then turn it over.
  useEffect(() => {
    const timer = setTimeout(() => setFlipped(true), 320)
    return () => clearTimeout(timer)
  }, [])

  const open = () => {
    onClose()
    navigate(`/product/${product.slug}`)
  }

  return (
    <FlipCard
      {...size}
      flipped={flipped}
      onFlipChange={setFlipped}
      radius={18}
      tiltMax={7}
      background="#FFFFFF"
      color="#241A1A"
      ariaLabel={`${product.name} card. Press Enter to turn it over.`}
      front={<img className="flip-poster" src={`/img/posters/large/${product.slug}.webp`} alt={`${product.name} poster`} />}
      back={
        <div className="flip-info" style={{ '--shade': product.color }}>
          <p className="flip-type">{product.type}</p>
          <h3>{product.name}</h3>
          <p className="flip-tagline">{product.tagline}</p>
          <ul className="flip-claims">
            {product.claims.slice(0, 3).map((claim) => <li key={claim}>{claim}</li>)}
          </ul>
          {note && (
            <p className="flip-note"><b>{note[0]}:</b> {note[1]}</p>
          )}
          <img className="flip-photo" src={product.photo.small} alt="" />
          <div className="flip-buy">
            {product.variants.map((variant) => (
              <div className="flip-row" key={variant.sku}>
                <span><strong><Price product={product} variant={variant} /></strong> {variant.weight}</span>
                <AddControl product={product} variant={variant} />
              </div>
            ))}
            <button type="button" className="flip-more" onClick={open}>Full details</button>
          </div>
        </div>
      }
    />
  )
}

export function PosterCard({ product, onClose }) {
  const ref = useRef(null)
  // A tap that opened the card must not also count as a tap outside it.
  const pressedOutside = useRef(false)

  useEffect(() => {
    const dialog = ref.current
    if (product && !dialog.open) dialog.showModal()
    if (!product && dialog.open) dialog.close()
  }, [product])

  return (
    <dialog
      ref={ref}
      className="poster-card"
      aria-label={product ? `${product.name} details` : undefined}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onPointerDown={(event) => { pressedOutside.current = event.target === ref.current }}
      onClick={(event) => {
        if (event.target === ref.current && pressedOutside.current) onClose()
        pressedOutside.current = false
      }}
    >
      {product && (
        <>
          <button type="button" className="icon-btn poster-card-close" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </button>
          <Card key={product.slug} product={product} onClose={onClose} />
        </>
      )}
    </dialog>
  )
}
