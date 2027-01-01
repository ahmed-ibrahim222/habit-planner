import { areas } from '../data/mockData.js'
import { percentDone, progress } from '../lib/habits.js'

const RADIUS = 50
const GAP = 6 // degrees between segments

function arc(startDeg, endDeg) {
  const point = (deg) => {
    const rad = ((deg - 90) * Math.PI) / 180
    return `${60 + RADIUS * Math.cos(rad)} ${60 + RADIUS * Math.sin(rad)}`
  }
  const largeArc = endDeg - startDeg > 180 ? 1 : 0
  return `M ${point(startDeg)} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${point(endDeg)}`
}

// One segment per habit, in its own colour, so the ring shows which habits are left.
export default function TodayRing({ habits, values, doneCount }) {
  const percent = percentDone(doneCount, habits.length)
  const slice = 360 / habits.length

  return (
    <svg viewBox="0 0 120 120" className="size-36 shrink-0" role="img" aria-label={`${percent}% of today's habits done`}>
      {habits.map((habit, i) => {
        const colour = habit.colour ?? areas.find((a) => a.id === habit.area_id).colour
        const path = arc(i * slice + GAP / 2, (i + 1) * slice - GAP / 2)
        return (
          <g key={habit.id} fill="none" strokeWidth="14">
            <path d={path} className="stroke-surface" />
            <path
              d={path}
              stroke={colour}
              pathLength="1"
              strokeDasharray="1 1"
              strokeDashoffset={1 - progress(habit, values[habit.id])}
              className="transition-[stroke-dashoffset] duration-300 motion-reduce:transition-none"
            />
          </g>
        )
      })}
      <text x="60" y="62" textAnchor="middle" dominantBaseline="middle" className="fill-ink text-[28px] font-bold">
        {percent}%
      </text>
    </svg>
  )
}
