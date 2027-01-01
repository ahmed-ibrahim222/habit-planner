import { isDone, progress } from '../lib/habits.js'

const TILE = 'relative isolate flex h-44 w-full flex-col overflow-hidden rounded-3xl bg-surface p-4 text-start'

function targetLabel(habit) {
  if (habit.target_type === 'amount') return `${habit.target_value} ${habit.unit} a day`
  if (habit.target_type === 'times_per_week') {
    if (habit.target_max) return `${habit.target_value} to ${habit.target_max} times a week`
    return habit.target_value === 1 ? 'Once a week' : `${habit.target_value} times a week`
  }
  return 'Every day'
}

// The tile fills with the area's colour from the bottom as the habit gets done.
function TileContent({ habit, area, value }) {
  const colour = habit.colour ?? area.colour
  // Darkened so the light text stays readable while the fill is halfway up.
  const fill = `color-mix(in srgb, ${colour} 45%, var(--color-page))`
  return (
    <>
      <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: colour, opacity: 0.12 }} />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-bottom transition-transform duration-300 motion-reduce:transition-none"
        style={{ background: fill, transform: `scaleY(${progress(habit, value)})` }}
      />
      <span className="flex items-start justify-between">
        <span aria-hidden="true" className="text-3xl">{habit.icon ?? area.icon}</span>
        {isDone(habit, value) && (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 rounded-full p-1.5 text-page" style={{ background: colour }}>
            <path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span className="mt-1 text-lg leading-tight font-bold">{habit.name}</span>
      <span className="text-sm">{targetLabel(habit)}</span>
    </>
  )
}

export default function HabitTile({ habit, area, value, onChange }) {
  if (habit.target_type !== 'amount') {
    const done = isDone(habit, value)
    return (
      <button type="button" aria-pressed={done} onClick={() => onChange(done ? 0 : 1)} className={`${TILE} cursor-pointer`}>
        <TileContent habit={habit} area={area} value={value} />
      </button>
    )
  }

  const step = ['hours', 'litres'].includes(habit.unit) ? 0.5 : 1
  const stepButton = 'size-10 shrink-0 cursor-pointer rounded-full bg-page/60 text-2xl leading-none font-bold disabled:cursor-default disabled:opacity-50'
  return (
    <div className={TILE}>
      <TileContent habit={habit} area={area} value={value} />
      <div className="mt-auto flex items-center justify-between gap-1">
        <button type="button" aria-label={`Less: ${habit.name}`} disabled={!value} onClick={() => onChange(Math.max(0, value - step))} className={stepButton}>
          −
        </button>
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          placeholder="0"
          aria-label={`${habit.name}, ${habit.unit} today`}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value === '' ? undefined : Math.max(0, e.target.valueAsNumber))}
          className="w-full min-w-0 rounded-lg text-center text-xl font-bold placeholder:text-ink"
        />
        <button type="button" aria-label={`More: ${habit.name}`} onClick={() => onChange((value ?? 0) + step)} className={stepButton}>
          +
        </button>
      </div>
    </div>
  )
}
