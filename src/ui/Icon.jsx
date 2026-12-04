// One stroke weight, round ends, drawn on a 24 grid.
const paths = {
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M18 6 6 18',
  right: 'M4 12h15M13 6l6 6-6 6',
  bin: 'M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13',
  out: 'M8 16 17 7M10 7h7v7',
  basket: 'M3.5 10h17l-2 9.5h-13zM8 10l3-5.5M16 10l-3-5.5M9.5 13.5v3M14.5 13.5v3',
  chat: 'M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 19z',
  phone: 'M6.5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z',
  pin: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
}

export function Icon({ name, size = 20 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
