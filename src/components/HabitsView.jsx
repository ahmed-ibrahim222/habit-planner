import { useState } from 'react'
import { addDays, dateKey } from '../lib/dates.js'
import { currentStreak, daySummary, habitsForDay } from '../lib/habits.js'
import HabitTile from './HabitTile.jsx'
import Journal from './Journal.jsx'
import WeekStrip from './WeekStrip.jsx'

const titleFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
const EMPTY_LOG = { mood: null, journal_text: '' }

export default function HabitsView({ habits, areas, today, checkIns, setCheckIns, dayLogs, setDayLogs }) {
  const [selected, setSelected] = useState(today)
  const [lastDay, setLastDay] = useState(today)

  const key = dateKey(selected)
  const values = checkIns[key] ?? {}
  const summary = daySummary(habits, checkIns, selected)

  function moveWeek(days) {
    setLastDay(addDays(lastDay, days))
    setSelected(addDays(selected, days))
  }

  function setValue(habitId, value) {
    setCheckIns((all) => ({ ...all, [key]: { ...all[key], [habitId]: value } }))
  }

  return (
    <div className="grid grid-cols-1 gap-3">
      <WeekStrip
        habits={habits}
        checkIns={checkIns}
        dayLogs={dayLogs}
        today={today}
        lastDay={lastDay}
        selected={selected}
        onSelect={setSelected}
        onMove={moveWeek}
      />
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="day-title" className="card p-3 sm:p-4">
          <div className="flex flex-wrap items-baseline gap-x-3 px-1">
            <h2 id="day-title" className="text-xl font-semibold">{titleFormat.format(selected).replace(',', '')}</h2>
            <span className="text-sm text-muted">{summary.done} of {summary.total}</span>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {habitsForDay(habits, selected.getDay()).map((habit) => (
              <li key={habit.id}>
                <HabitTile
                  habit={habit}
                  area={areas.find((a) => a.id === habit.area_id)}
                  value={values[habit.id]}
                  streak={currentStreak(habit, checkIns, selected)}
                  onChange={(value) => setValue(habit.id, value)}
                />
              </li>
            ))}
          </ul>
        </section>
        <Journal log={dayLogs[key] ?? EMPTY_LOG} onChange={(log) => setDayLogs((all) => ({ ...all, [key]: log }))} />
      </div>
    </div>
  )
}
