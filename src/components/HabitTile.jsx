import { dailyTarget, isDone, progress } from '../lib/habits.js'
import HabitArt from './HabitArt.jsx'

// Dark while it waits, full colour once it is done. An amount fills up from the bottom.
// Tapping anywhere on the tile finishes the habit or clears it.
export default function HabitTile({ habit, area, value, streak, onChange }) {
  const done = isDone(habit, value)
  const colour = habit.colour ?? area.colour

  return (
    <div
      className="relative isolate flex h-44 flex-col overflow-hidden rounded-2xl p-3"
      style={{
        background: `color-mix(in srgb, ${colour} 52%, #1b2238)`,
        boxShadow: done ? `0 0 22px color-mix(in srgb, ${colour} 55%, transparent)` : 'none',
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-bottom transition-transform duration-300 motion-reduce:transition-none"
        style={{ background: colour, transform: `scaleY(${progress(habit, value)})` }}
      />
      <button
        type="button"
        aria-pressed={done}
        aria-label={streak > 1 ? `${habit.name}, ${streak} in a row` : habit.name}
        onClick={() => onChange(done ? 0 : dailyTarget(habit))}
        className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:-outline-offset-4"
      />

      <div aria-hidden="true" className="pointer-events-none flex items-start justify-between">
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          {done && <path d="M7.5 12.5l3 3 6-6.5" className="pop" />}
        </svg>
        {done && streak > 1 && (
          <span className="flex items-center gap-1 text-sm font-semibold">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
              <path d="M13 2c1 4 6 6 6 12a7 7 0 0 1-14 0c0-3 2-5 3-6 0 2 1 3 2 3 2-2 1-6 3-9z" />
            </svg>
            {streak}
          </span>
        )}
      </div>

      <div className="pointer-events-none -mt-2 flex flex-1 items-center justify-center">
        <HabitArt name={habit.icon ?? area.icon} done={done} />
      </div>

      <div className="pointer-events-none text-[15px] leading-tight font-semibold">{habit.name}</div>
      {habit.target_type === 'amount' ? (
        <AmountControl habit={habit} value={value} onChange={onChange} />
      ) : (
        habit.target_max && (
          <div className="pointer-events-none text-xs">{habit.target_value} to {habit.target_max} times a week</div>
        )
      )}
    </div>
  )
}

function AmountControl({ habit, value, onChange }) {
  const step = ['hours', 'litres'].includes(habit.unit) ? 0.5 : 1
  const button = 'size-9 shrink-0 cursor-pointer rounded-full bg-black/30 text-xl leading-none disabled:cursor-default disabled:opacity-50'
  return (
    <div className="relative mt-1.5 flex items-center justify-between">
      <button type="button" aria-label={`Less: ${habit.name}`} disabled={!value} onClick={() => onChange(Math.max(0, value - step))} className={button}>
        −
      </button>
      <label className="flex items-baseline text-base font-semibold">
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          placeholder="0"
          aria-label={`${habit.name}, ${habit.unit} done`}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value === '' ? undefined : Math.max(0, e.target.valueAsNumber))}
          className="w-9 rounded text-right placeholder:text-ink"
        />
        <span className="w-9 whitespace-nowrap">&nbsp;/ {habit.target_value}</span>
      </label>
      <button type="button" aria-label={`More: ${habit.name}`} onClick={() => onChange((value ?? 0) + step)} className={button}>
        +
      </button>
    </div>
  )
}
