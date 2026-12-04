/**
 * The three plants the herbal bars are named for, drawn once from fixed seeds:
 * papaya, ramacham (vetiver grass) and shankupushpam (butterfly pea).
 * Leaf green and butterfly-pea blue appear on the site only here.
 */

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const f = (n) => n.toFixed(1)
const rad = (deg) => (deg * Math.PI) / 180
const toward = (x, y, deg, len) => [x + Math.cos(rad(deg)) * len, y + Math.sin(rad(deg)) * len]

/** A pointed leaf from (ax, ay) to (bx, by), widest a little below the middle. */
function leaf(ax, ay, bx, by, w, at = 0.42) {
  const dx = bx - ax
  const dy = by - ay
  const len = Math.hypot(dx, dy) || 1
  const nx = (-dy / len) * w * 2
  const ny = (dx / len) * w * 2
  const mx = ax + dx * at
  const my = ay + dy * at
  return `M${f(ax)} ${f(ay)}Q${f(mx + nx)} ${f(my + ny)} ${f(bx)} ${f(by)}Q${f(mx - nx)} ${f(my - ny)} ${f(ax)} ${f(ay)}Z`
}

const GREENS = ['#3f6b2e', '#4f7d35', '#33592a', '#5d8a3a']

function vetiver() {
  const r = rng(11)
  const blades = []
  for (let i = 0; i < 34; i++) {
    const side = (r() - 0.5) * 2
    const len = 160 + r() * 150
    const bx = 120 + side * 12
    const tx = bx + side * (50 + r() * 70)
    const ty = 320 - len * (0.92 - Math.abs(side) * 0.38)
    const cx = bx + side * len * 0.12
    const cy = 320 - len
    const w = 1.5 + r() * 1.7
    blades.push({ d: `M${f(bx - w)} 320Q${f(cx)} ${f(cy)} ${f(tx)} ${f(ty)}Q${f(cx + w * 1.6)} ${f(cy + 5)} ${f(bx + w)} 320Z`, fill: GREENS[i % 4] })
  }
  return { box: '0 0 240 320', parts: blades }
}

function papaya() {
  const r = rng(5)
  const parts = [
    { d: 'M131 340Q135 250 137 156L144 156Q146 250 150 340Z', fill: '#76845a' },
    ...[196, 222, 250, 276, 302].map((y) => ({ d: `M${f(140 - (340 - y) * 0.02 - 4)} ${y}q5 3 ${f(9 + (340 - y) * 0.03)} 0`, stroke: '#5a6644', width: 1.6 })),
  ]
  const fruit = [[128, 170, '#6f9a2c'], [151, 168, '#7aa233'], [134, 190, '#e39a2b'], [154, 189, '#6f9a2c']]
  const crown = [140, 152]
  for (const a of [-168, -140, -116, -92, -66, -40, -14]) {
    const len = 92 + r() * 30 - (Math.abs(a + 90) < 20 ? 22 : 0)
    const [ex, ey] = toward(...crown, a, len)
    const [qx, qy] = toward(...crown, a - (a < -90 ? -8 : 8), len * 0.55)
    parts.push({ d: `M${crown[0]} ${crown[1]}Q${f(qx)} ${f(qy - 8)} ${f(ex)} ${f(ey)}`, stroke: '#8da35a', width: 2.6 })
    // Side leaves hang a little under their own weight.
    const dir = a + (a + 90) * 0.5
    const fill = GREENS[Math.floor(r() * 4)]
    for (let k = -3; k <= 3; k++) {
      const [tx, ty] = toward(ex, ey, dir + k * 30, 40 + (3 - Math.abs(k)) * 6 + r() * 6)
      parts.push({ d: leaf(ex, ey, tx, ty, 7.5 - Math.abs(k) * 0.6), fill })
      parts.push({ d: `M${f(ex)} ${f(ey)}L${f(ex + (tx - ex) * 0.8)} ${f(ey + (ty - ey) * 0.8)}`, stroke: '#2a4a20', width: 0.8, opacity: 0.55 })
    }
  }
  for (const [x, y, fill] of fruit) parts.push({ ellipse: [x, y, 9.5, 13], fill })
  return { box: '0 0 280 340', parts }
}

/** A point on the cubic curve from p0 to p3, and the curve's heading there in degrees. */
function onCurve([p0, p1, p2, p3], t) {
  const u = 1 - t
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0]
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
  const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0])
  const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])
  return [x, y, (Math.atan2(dy, dx) * 180) / Math.PI]
}

function pea() {
  const r = rng(3)
  const vines = [
    [[118, 340], [70, 270], [176, 200], [112, 120]],
    [[112, 120], [80, 80], [126, 40], [160, 34]],
  ]
  const parts = vines.map((v) => ({ d: `M${v[0]}C${v[1]} ${v[2]} ${v[3]}`, stroke: '#4d7a33', width: 2.4 }))
  const flowers = []
  let side = 1
  for (const [vi, v] of vines.entries()) {
    const steps = vi ? [0.25, 0.55, 0.85] : [0.12, 0.3, 0.48, 0.66, 0.84]
    for (const t of steps) {
      const [x, y, h] = onCurve(v, t)
      const out = h + 90 * side + (r() - 0.5) * 30
      const [rx, ry] = toward(x, y, out, 36)
      parts.push({ d: `M${f(x)} ${f(y)}L${f(rx)} ${f(ry)}`, stroke: '#4d7a33', width: 1.3 })
      for (const s of [0.35, 0.7]) {
        const [lx, ly] = toward(x, y, out, 36 * s)
        for (const turn of [-62, 62]) {
          const [tx, ty] = toward(lx, ly, out + turn, 17 + r() * 4)
          parts.push({ d: leaf(lx, ly, tx, ty, 5), fill: GREENS[Math.floor(r() * 4)] })
        }
      }
      const [tx, ty] = toward(rx, ry, out, 19)
      parts.push({ d: leaf(rx, ry, tx, ty, 5.5), fill: GREENS[Math.floor(r() * 4)] })
      if (r() > 0.25) {
        const [fx, fy] = toward(x, y, h - 90 * side + (r() - 0.5) * 40, 16)
        flowers.push({ x: fx, y: fy, turn: h - 90 * side + 90, scale: 0.9 + r() * 0.3 })
      }
      side = -side
    }
  }
  return { box: '0 0 240 340', parts, flowers }
}

// The broad, notched front petal of a butterfly-pea flower, drawn round the origin.
const PETAL = 'M0 -1C-6 -14 -22 -10 -21 3C-20 13 -9 18 0 16C9 18 20 13 21 3C22 -10 6 -14 0 -1Z'

const drawn = { vetiver: vetiver(), papaya: papaya(), pea: pea() }

export function Plant({ kind, className = '' }) {
  const { box, parts, flowers = [] } = drawn[kind]
  return (
    <svg className={`plant ${kind} ${className}`} viewBox={box} aria-hidden="true">
      {parts.map((p, i) => (p.ellipse
        ? <ellipse key={i} cx={p.ellipse[0]} cy={p.ellipse[1]} rx={p.ellipse[2]} ry={p.ellipse[3]} fill={p.fill} />
        : <path key={i} d={p.d} fill={p.fill ?? 'none'} stroke={p.stroke} strokeWidth={p.width} strokeLinecap="round" opacity={p.opacity} />))}
      {flowers.map((fl, i) => (
        <g key={`f${i}`} transform={`translate(${f(fl.x)} ${f(fl.y)}) rotate(${f(fl.turn)}) scale(${f(fl.scale)})`}>
          <path d="M-3 16L0 25L3 16Z" fill="#4d7a33" />
          <path d={PETAL} fill="#2c3aa8" />
          <path d="M0 2C-7 -4 -14 2 -11 8C-8 13 8 13 11 8C14 2 7 -4 0 2Z" fill="#4555c2" />
          <ellipse cx="0" cy="8" rx="4.2" ry="6" fill="#f2efe6" />
          <ellipse cx="0" cy="9.5" rx="1.8" ry="3" fill="#e5bd3f" />
        </g>
      ))}
    </svg>
  )
}
