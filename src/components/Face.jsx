// Mouths from sad to happy, in the same order as MOODS in lib/moods.js.
const MOUTHS = ['M7.5 17.5q4.5-5 9 0', 'M8 16.5q4-2.5 8 0', 'M8 15.5h8', 'M8 14.5q4 2.5 8 0', 'M7.5 13.5q4.5 5.5 9 0']

export default function Face({ mood, className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9 9.5v.4M15 9.5v.4" strokeWidth="2.4" />
      <path d={MOUTHS[mood - 1]} />
    </svg>
  )
}
