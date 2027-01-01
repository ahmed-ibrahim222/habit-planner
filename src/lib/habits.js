import { addDays, dateKey } from './dates.js'

// Days are numbered like JavaScript's Date.getDay(): 0 = Sunday ... 6 = Saturday.
export function habitsForDay(habits, day) {
  return habits.filter((h) => h.is_active && (isFlexible(h) || h.days_of_week.includes(day)))
}

// A flexible habit has no fixed days, like "gym 3 to 5 times a week, whenever it fits".
export function isFlexible(habit) {
  return habit.days_of_week === null
}

// Habits that count in today's percentage. A flexible one counts only once it is done,
// so a rest day never lowers the score.
export function countedHabits(todaysHabits, values) {
  return todaysHabits.filter((h) => !isFlexible(h) || isDone(h, values[h.id]))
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

// checkIns looks like { '2027-01-01': { [habitId]: value } }.
export function daySummary(habits, checkIns, date) {
  const values = checkIns[dateKey(date)] ?? {}
  const counted = countedHabits(habitsForDay(habits, date.getDay()), values)
  const done = counted.filter((h) => isDone(h, values[h.id])).length
  return { done, total: counted.length, percent: percentDone(done, counted.length) }
}

// Planned days done in a row, counting back from the given date.
// Days the habit is not planned for are skipped, and a day still in progress does not break it.
export function currentStreak(habit, checkIns, date) {
  if (isFlexible(habit) || habit.days_of_week.length === 0) return 0
  let streak = 0
  for (let back = 0; ; back++) {
    const day = addDays(date, -back)
    if (!habit.days_of_week.includes(day.getDay())) continue
    if (isDone(habit, checkIns[dateKey(day)]?.[habit.id])) streak++
    else if (back > 0) return streak
  }
}

// The habit done on the most days out of the seven ending on the given date.
export function strongestHabit(habits, checkIns, date) {
  let best = null
  for (const habit of habits.filter((h) => h.is_active)) {
    let days = 0
    for (let back = 0; back < 7; back++) {
      if (isDone(habit, checkIns[dateKey(addDays(date, -back))]?.[habit.id])) days++
    }
    if (days > (best?.days ?? 0)) best = { habit, days }
  }
  return best
}
