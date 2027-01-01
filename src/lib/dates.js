// Dates are handled in the phone's own time zone, never UTC,
// so a habit checked at 1 am lands on the right day.
export function dateKey(date) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function addDays(date, count) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + count)
}

export function daysLeftInYear(date) {
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  return (Date.UTC(date.getFullYear(), 11, 31) - today) / 86400000
}
