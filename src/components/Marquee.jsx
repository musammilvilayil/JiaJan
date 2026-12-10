const WORDS = ['100% Herbal', 'Chemical-free', 'Handcrafted', 'Lip-safe', 'Nature in Home']

export function Marquee() {
  return (
    <div className="marquee">
      <p className="sr-only">{WORDS.join(', ')}</p>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {[...WORDS, ...WORDS].map((word, i) => <li key={i}>{word}</li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}
