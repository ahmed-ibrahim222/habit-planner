export default function Ring({ percent, colour = 'var(--color-glow)', className = 'size-12' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label={`${percent}%`}>
      <g fill="none" strokeWidth="4" transform="rotate(-90 24 24)">
        <circle cx="24" cy="24" r="20" stroke="rgb(255 255 255 / 0.2)" />
        {percent > 0 && (
          <circle
            cx="24" cy="24" r="20"
            stroke={colour}
            pathLength="100"
            strokeDasharray="100 100"
            strokeDashoffset={100 - percent}
            className="transition-[stroke-dashoffset] duration-300 motion-reduce:transition-none"
          />
        )}
      </g>
      <text x="24" y="24.5" textAnchor="middle" dominantBaseline="middle" className="fill-ink text-[12px] font-semibold">
        {percent}%
      </text>
    </svg>
  )
}
