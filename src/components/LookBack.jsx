const COLUMNS = [
  { id: 'keep', title: 'Keep', question: 'What worked this year?', colour: '#23803a' },
  { id: 'stop', title: 'Stop', question: 'What drained you?', colour: '#cf2a2a' },
  { id: 'start', title: 'Start', question: 'What do you want to try?', colour: '#1f55e0' },
]

export default function LookBack({ review, setReview, strongest }) {
  return (
    <div className="grid gap-3">
      <div className="card p-4">
        <p className="text-xl font-semibold">{strongest ? strongest.habit.name : 'No habits checked yet'}</p>
        <p className="text-sm text-muted">
          {strongest ? `Strongest habit this week, done on ${strongest.days} of 7 days` : 'Check one off and it shows up here'}
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {COLUMNS.map((column) => (
          <label key={column.id} className="flex min-h-56 flex-col rounded-3xl p-5 md:min-h-96" style={{ background: column.colour }}>
            <span className="text-2xl font-bold">{column.title}</span>
            <textarea
              placeholder={column.question}
              value={review[column.id]}
              onChange={(e) => setReview((all) => ({ ...all, [column.id]: e.target.value }))}
              className="mt-2 flex-1 resize-none rounded-lg placeholder:text-white"
            />
          </label>
        ))}
      </div>
    </div>
  )
}
