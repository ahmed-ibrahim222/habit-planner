import { MOODS } from '../lib/moods.js'
import Face from './Face.jsx'

export default function Journal({ log, onChange }) {
  return (
    <section aria-labelledby="journal-title" className="card flex flex-col p-4">
      <div className="flex items-baseline justify-between">
        <h2 id="journal-title" className="text-lg font-semibold">Journal</h2>
        <span className="text-sm text-muted">{log.mood ? MOODS[log.mood - 1] : ''}</span>
      </div>
      <div role="group" aria-label="Mood" className="mt-3 flex justify-between rounded-full bg-white/12 p-1">
        {MOODS.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={log.mood === i + 1}
            onClick={() => onChange({ ...log, mood: log.mood === i + 1 ? null : i + 1 })}
            className="grid size-11 cursor-pointer place-items-center rounded-full aria-pressed:bg-glow aria-pressed:text-page"
          >
            <Face mood={i + 1} />
          </button>
        ))}
      </div>
      <textarea
        aria-label="How was your day?"
        placeholder="How was your day?"
        value={log.journal_text}
        onChange={(e) => onChange({ ...log, journal_text: e.target.value })}
        className="mt-3 min-h-40 flex-1 resize-none rounded-xl p-2 placeholder:text-muted"
      />
    </section>
  )
}
