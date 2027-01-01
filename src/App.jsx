import { useState } from 'react'
import HabitTile from './components/HabitTile.jsx'
import TodayRing from './components/TodayRing.jsx'
import { areas, habits } from './data/mockData.js'
import { countedHabits, habitsForDay, isDone } from './lib/habits.js'

const dateFormat = new Intl.DateTimeFormat('en', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export default function App() {
  // What was logged today: { [habitId]: value }. Step 5 moves this to the check_ins table.
  const [values, setValues] = useState({})

  const [today] = useState(() => new Date())
  const todaysHabits = habitsForDay(habits, today.getDay())
  const counted = countedHabits(todaysHabits, values)
  const doneCount = counted.filter((h) => isDone(h, values[h.id])).length
  const areaById = Object.fromEntries(areas.map((a) => [a.id, a]))

  function setValue(habitId, value) {
    setValues((current) => ({ ...current, [habitId]: value }))
  }

  return (
    <main className="mx-auto max-w-2xl px-4 pt-6 pb-12">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl leading-tight font-bold">Today</h1>
          <p className="text-lg text-muted">{dateFormat.format(today)}</p>
          <p className="mt-2 font-semibold">
            {doneCount} of {counted.length} habits done
          </p>
        </div>
        <TodayRing habits={counted} values={values} doneCount={doneCount} />
      </header>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {todaysHabits.map((habit) => (
          <li key={habit.id}>
            <HabitTile
              habit={habit}
              area={areaById[habit.area_id]}
              value={values[habit.id]}
              onChange={(value) => setValue(habit.id, value)}
            />
          </li>
        ))}
      </ul>
    </main>
  )
}
