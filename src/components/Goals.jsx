import { useState } from 'react'
import { percentDone } from '../lib/habits.js'
import HabitArt from './HabitArt.jsx'
import Ring from './Ring.jsx'

function GoalCard({ goal, area, helpers, onAdd }) {
  const percent = Math.min(100, percentDone(goal.current_value, goal.target_value))
  return (
    <li className="card flex flex-col gap-3 p-4">
      <div className="flex items-center gap-3">
        <Ring percent={percent} colour={`color-mix(in srgb, ${area.colour} 65%, white)`} />
        <div>
          <h3 className="leading-tight font-semibold">{goal.title}</h3>
          <p className="text-sm text-muted">{area.name_en}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium">{goal.current_value} of {goal.target_value} {goal.unit}</p>
        <div className="flex gap-2">
          <button type="button" aria-label={`Take ${goal.step} off: ${goal.title}`} disabled={goal.current_value === 0} onClick={() => onAdd(-goal.step)} className="min-h-9 min-w-9 cursor-pointer rounded-full bg-white/15 disabled:cursor-default disabled:opacity-40">
            −
          </button>
          <button type="button" aria-label={`Add ${goal.step}: ${goal.title}`} onClick={() => onAdd(goal.step)} className="min-h-9 cursor-pointer rounded-full px-4 text-sm font-semibold" style={{ background: area.colour }}>
            +{goal.step}
          </button>
        </div>
      </div>
      {helpers.map((habit) => (
        <p key={habit.id} className="flex items-center gap-2 text-sm text-muted">
          <span className="grid size-6 place-items-center rounded-md *:h-4 *:w-5" style={{ background: habit.colour ?? area.colour }}>
            <HabitArt name={habit.icon ?? area.icon} />
          </span>
          Helped by {habit.name}
        </p>
      ))}
    </li>
  )
}

export default function Goals({ goals, setGoals, areas, habits }) {
  const [title, setTitle] = useState('')
  const [target, setTarget] = useState('')
  const [areaId, setAreaId] = useState(areas[0].id)

  function change(id, amount) {
    setGoals((all) => all.map((g) => (g.id === id ? { ...g, current_value: Math.max(0, g.current_value + amount) } : g)))
  }

  function addGoal(event) {
    event.preventDefault()
    if (!title.trim()) return
    setGoals((all) => [
      ...all,
      { id: crypto.randomUUID(), area_id: areaId, title: title.trim(), target_value: Number(target), unit: '', current_value: 0, step: 1, habit_ids: [] },
    ])
    setTitle('')
    setTarget('')
  }

  return (
    <div className="grid grid-cols-1 content-start gap-3">
      <ul className="grid gap-3 sm:grid-cols-2">
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            goal={goal}
            area={areas.find((a) => a.id === goal.area_id)}
            helpers={habits.filter((h) => goal.habit_ids.includes(h.id))}
            onAdd={(amount) => change(goal.id, amount)}
          />
        ))}
      </ul>
      <form onSubmit={addGoal} className="card grid grid-cols-1 gap-3 p-3">
        <div className="flex gap-2">
          <input required aria-label="Goal" placeholder="Add a goal" value={title} onChange={(e) => setTitle(e.target.value)} className="min-h-11 min-w-0 flex-1 rounded-lg px-2 placeholder:text-muted" />
          <input required type="number" min="1" step="1" inputMode="numeric" aria-label="How many times" placeholder="How many" value={target} onChange={(e) => setTarget(e.target.value)} className="min-h-11 w-24 rounded-lg bg-white/10 px-2 placeholder:text-muted" />
          <button type="submit" className="min-h-11 cursor-pointer rounded-xl bg-ink px-4 font-semibold text-page">Add</button>
        </div>
        <div role="group" aria-label="Area" className="flex flex-wrap gap-1.5">
          {areas.map((area) => (
            <button key={area.id} type="button" aria-pressed={area.id === areaId} onClick={() => setAreaId(area.id)} className="min-h-9 cursor-pointer rounded-lg bg-white/12 px-3 text-sm aria-pressed:bg-ink aria-pressed:text-page">
              {area.name_en}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}
