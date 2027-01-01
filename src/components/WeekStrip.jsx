import { addDays, dateKey } from '../lib/dates.js'
import { daySummary } from '../lib/habits.js'
import { MOODS } from '../lib/moods.js'
import Face from './Face.jsx'
import Ring from './Ring.jsx'

const dayFormat = new Intl.DateTimeFormat('en', { weekday: 'short' })

// Seven days ending on lastDay. Tap one to see or fix its check-ins.
export default function WeekStrip({ habits, checkIns, dayLogs, today, lastDay, selected, onSelect, onMove }) {
  const days = [6, 5, 4, 3, 2, 1, 0].map((back) => addDays(lastDay, -back))
  const atToday = dateKey(lastDay) === dateKey(today)
  const arrow = 'size-9 shrink-0 cursor-pointer rounded-full text-2xl leading-none disabled:cursor-default disabled:opacity-25 max-sm:absolute max-sm:-top-14'

  return (
    <section aria-label="Week" className="card relative flex items-center p-1.5 sm:p-3">
      <button type="button" aria-label="Previous week" onClick={() => onMove(-7)} className={`${arrow} max-sm:right-10`}>‹</button>
      <ul className="grid flex-1 grid-cols-7">
        {days.map((day) => {
          const key = dateKey(day)
          const mood = dayLogs[key]?.mood
          const isSelected = key === dateKey(selected)
          return (
            <li key={key}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(day)}
                className="mx-auto flex w-full max-w-24 cursor-pointer flex-col items-center gap-1.5 rounded-2xl py-2.5 text-xs font-medium aria-pressed:bg-[#7883a8]/60 sm:text-sm"
              >
                <span>{dayFormat.format(day)} {day.getDate()}</span>
                <Ring percent={daySummary(habits, checkIns, day).percent} className="size-10 sm:size-14" />
                {mood ? (
                  <>
                    <Face mood={mood} className="size-4.5" />
                    <span className="sr-only">{MOODS[mood - 1]}</span>
                  </>
                ) : (
                  <span className="size-4.5" />
                )}
              </button>
            </li>
          )
        })}
      </ul>
      <button type="button" aria-label="Next week" disabled={atToday} onClick={() => onMove(7)} className={`${arrow} max-sm:right-0`}>›</button>
    </section>
  )
}
