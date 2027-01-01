// Flat drawings for the habit tiles, 96 x 64. The habit's icon field picks one by name.
const CREAM = '#fff1cf'
const GOLD = '#ffc53d'

const ART = {
  mosque: (
    <>
      <path d="M30 56V38c0-9 9-12 18-20 9 8 18 11 18 20v18z" fill={CREAM} />
      <path d="M48 10v8" stroke={GOLD} strokeWidth="3" />
      <path d="M17 56V24l4-7 4 7v32zM71 56V24l4-7 4 7v32z" fill={GOLD} />
      <path d="M42 56V45a6 6 0 0 1 12 0v11z" fill="#0b5148" />
    </>
  ),
  beads: (
    <>
      <ellipse cx="48" cy="28" rx="25" ry="18" fill="none" stroke={GOLD} strokeWidth="8" strokeLinecap="round" strokeDasharray="0.1 9.56" />
      <path d="M48 46v6" stroke={CREAM} strokeWidth="3" />
      <path d="M44 51h8l3 11H41z" fill={CREAM} />
    </>
  ),
  moon: (
    <>
      <path d="M0 64V52q16-10 32-3t32 0 32-1v16z" fill="#8f9bff" opacity=".6" />
      <path d="M56 8a19 19 0 1 0 12 28A17 17 0 0 1 56 8z" fill={GOLD} />
      <path d="M76 12v6M73 15h6M26 18v4M24 20h4" stroke={CREAM} strokeWidth="2" />
    </>
  ),
  book: (
    <>
      <path d="M16 14q18-5 32 4 14-9 32-4v38q-18-5-32 4-14-9-32-4z" fill={CREAM} />
      <path d="M48 18v38M23 23q9-2 17 2M23 32q9-2 17 2M56 25q8-4 17-2M56 34q8-4 17-2" stroke="#c69a55" strokeWidth="2.5" fill="none" />
    </>
  ),
  laptop: (
    <>
      <rect x="24" y="10" width="48" height="34" rx="4" fill={CREAM} />
      <rect x="28" y="14" width="40" height="26" rx="2" fill="#35175f" />
      <path d="M41 21l-6 6 6 6M55 21l6 6-6 6" stroke={GOLD} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 46h68l-4 8H18z" fill={GOLD} />
    </>
  ),
  dumbbell: (
    <>
      <rect x="28" y="28" width="40" height="8" fill={CREAM} />
      <rect x="18" y="14" width="12" height="36" rx="4" fill={GOLD} />
      <rect x="66" y="14" width="12" height="36" rx="4" fill={GOLD} />
      <rect x="10" y="22" width="8" height="20" rx="3" fill="#4b150d" />
      <rect x="78" y="22" width="8" height="20" rx="3" fill="#4b150d" />
    </>
  ),
  wheel: (
    <>
      <path d="M48 30L34 60h28z" fill="none" stroke={CREAM} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="48" cy="28" r="21" fill="none" stroke={CREAM} strokeWidth="3" />
      <path d="M48 7v42M27 28h42M33 13l30 30M63 13L33 43" stroke={CREAM} strokeWidth="1.5" />
      <g fill={GOLD}>
        <circle cx="48" cy="7" r="5" /><circle cx="48" cy="49" r="5" /><circle cx="27" cy="28" r="5" /><circle cx="69" cy="28" r="5" />
      </g>
      <circle cx="48" cy="28" r="4" fill="#5d1d04" />
    </>
  ),
  house: (
    <>
      <path d="M26 30h44v28H26z" fill={CREAM} />
      <path d="M18 33L48 8l30 25z" fill={GOLD} />
      <path d="M43 58V43h10v15z" fill="#7d1243" />
      <path d="M48 38c-9-6-4-11 0-7 4-4 9 1 0 7z" fill="#ff5c9c" />
    </>
  ),
  headphones: (
    <>
      <path d="M24 42V34a24 24 0 0 1 48 0v8" fill="none" stroke={CREAM} strokeWidth="6" />
      <rect x="18" y="36" width="14" height="22" rx="6" fill={GOLD} />
      <rect x="64" y="36" width="14" height="22" rx="6" fill={GOLD} />
      <path d="M42 42v8M48 38v16M54 42v8" stroke={CREAM} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  cup: (
    <>
      <path d="M24 26h38v16a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14z" fill={CREAM} />
      <path d="M62 30h5a7 7 0 0 1 0 14h-5" fill="none" stroke={CREAM} strokeWidth="4" />
      <path d="M36 20q-4-5 0-10M48 20q-4-5 0-10" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      <path d="M18 60h50" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
}

const SPARKS = [[6, 20, CREAM], [88, 10, GOLD], [4, 46, GOLD], [92, 42, CREAM], [80, 58, '#ffa4c8'], [14, 6, '#a9e5ff']]

export default function HabitArt({ name, done }) {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" className="h-16 w-24 overflow-visible">
      <g opacity={done ? 1 : 0.8}>{ART[name]}</g>
      {done && (
        <g className="pop">
          {SPARKS.map(([x, y, colour]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill={colour} />
          ))}
        </g>
      )}
    </svg>
  )
}
