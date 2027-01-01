import { daysLeftInYear } from '../lib/dates.js'

// A felucca on the Nile at sunset.
export default function YearPoster({ today, line, onLineChange }) {
  const days = daysLeftInYear(today)
  return (
    <section aria-label="The year" className="relative isolate min-h-[36rem] md:min-h-[30rem] overflow-hidden rounded-3xl p-5">
      <svg viewBox="0 0 300 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 -z-10 size-full">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b55d9" />
            <stop offset=".45" stopColor="#8f62c9" />
            <stop offset=".75" stopColor="#ee8ba0" />
          </linearGradient>
        </defs>
        <rect width="300" height="520" fill="url(#sky)" />
        <circle cx="214" cy="318" r="27" fill="#ffe08a" />
        <path d="M0 372l42-50 40 50zM52 372l28-34 28 34z" fill="#a0508f" />
        <rect y="370" width="300" height="150" fill="#3f6fb5" />
        <path d="M186 384h58M196 396h38M204 408h22" stroke="#ffe08a" strokeWidth="4" strokeLinecap="round" />
        <path d="M128 396V268q52 44 60 112z" fill="#fff4dd" />
        <path d="M128 262v140" stroke="#5b2338" strokeWidth="4" />
        <path d="M88 398h104q-10 24-34 24h-42q-20 0-28-24z" fill="#c02f3b" />
        <path d="M0 448q50-18 100 0t100 0 100 0v72H0z" fill="#79c3d6" />
        <path d="M0 478q60-22 130-4t170-8v54H0z" fill="#f2cd94" />
      </svg>
      <h2 className="text-6xl font-bold tracking-tight">{today.getFullYear()}</h2>
      <p className="mt-1 font-medium">{days === 1 ? '1 day left' : `${days} days left`}</p>
      <label className="mt-5 block rounded-2xl bg-[#2b2558]/75 p-3 text-sm">
        One line for the year
        <textarea
          rows="2"
          placeholder={`${today.getFullYear()} is the year I...`}
          value={line}
          onChange={(e) => onLineChange(e.target.value)}
          className="mt-1 block w-full resize-none rounded-lg text-lg font-semibold placeholder:text-[#d8d3f5]"
        />
      </label>
    </section>
  )
}
