import { useState } from 'react'
import Goals from './components/Goals.jsx'
import HabitsView from './components/HabitsView.jsx'
import LookBack from './components/LookBack.jsx'
import Tabs from './components/Tabs.jsx'
import YearPoster from './components/YearPoster.jsx'
import { areas, goals as startingGoals, habits } from './data/mockData.js'
import { dateKey } from './lib/dates.js'
import { strongestHabit } from './lib/habits.js'
import { useSavedState } from './lib/useSavedState.js'
import { useToday } from './lib/useToday.js'

export default function App() {
  const today = useToday()
  const [tab, setTab] = useState('habits')
  const [yearPage, setYearPage] = useState('goals')

  // Saved on this device until step 5 moves it to the database.
  const [checkIns, setCheckIns] = useSavedState('checkIns', {})
  const [dayLogs, setDayLogs] = useSavedState('dayLogs', {})
  const [goals, setGoals] = useSavedState('goals', startingGoals)
  const [yearLine, setYearLine] = useSavedState('yearLine', '')
  const [review, setReview] = useSavedState('review', { keep: '', stop: '', start: '' })

  const year = today.getFullYear()

  return (
    <main className="mx-auto max-w-6xl px-3 pt-4 pb-10 sm:px-6 sm:pt-6">
      <header className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold">Me</h1>
        <Tabs label="Pages" value={tab} onChange={setTab} options={[{ id: 'year', label: year }, { id: 'habits', label: 'Habits' }]} />
        {tab === 'year' && (
          <div className="sm:ml-auto">
            <Tabs label="Year" value={yearPage} onChange={setYearPage} options={[{ id: 'goals', label: 'Goals' }, { id: 'lookback', label: `Look back at ${year - 1}` }]} />
          </div>
        )}
      </header>

      {tab === 'habits' && (
        <HabitsView
          key={dateKey(today)}
          habits={habits}
          areas={areas}
          today={today}
          checkIns={checkIns}
          setCheckIns={setCheckIns}
          dayLogs={dayLogs}
          setDayLogs={setDayLogs}
        />
      )}
      {tab === 'year' && yearPage === 'goals' && (
        <div className="grid gap-3 grid-cols-1 md:grid-cols-[18rem_minmax(0,1fr)]">
          <YearPoster today={today} line={yearLine} onLineChange={setYearLine} />
          <Goals goals={goals} setGoals={setGoals} areas={areas} habits={habits} />
        </div>
      )}
      {tab === 'year' && yearPage === 'lookback' && (
        <LookBack review={review} setReview={setReview} strongest={strongestHabit(habits, checkIns, today)} />
      )}
    </main>
  )
}
