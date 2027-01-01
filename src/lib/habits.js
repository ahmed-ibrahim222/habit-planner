// Days are numbered like JavaScript's Date.getDay(): 0 = Sunday ... 6 = Saturday.
export function habitsForDay(habits, day) {
  return habits.filter((h) => h.is_active && h.days_of_week.includes(day))
}

// The value that counts as finished for one day.
// "4 times per week" still means doing it once on the day itself.
export function dailyTarget(habit) {
  return habit.target_type === 'amount' ? habit.target_value : 1
}

// How much of today's target is logged, from 0 to 1.
export function progress(habit, value = 0) {
  return Math.min(Math.max(value / dailyTarget(habit), 0), 1)
}

export function isDone(habit, value) {
  return progress(habit, value) === 1
}

export function percentDone(doneCount, total) {
  return total === 0 ? 0 : Math.round((doneCount / total) * 100)
}
