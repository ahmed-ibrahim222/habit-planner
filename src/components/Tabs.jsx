export default function Tabs({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="card flex rounded-full p-1">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className="min-h-9 cursor-pointer rounded-full px-4 text-sm font-medium whitespace-nowrap text-muted aria-pressed:bg-[#7883a8]/60 aria-pressed:text-ink"
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
