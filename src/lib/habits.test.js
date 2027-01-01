import { describe, expect, it } from 'vitest'
import { dateKey, daysLeftInYear } from './dates.js'
import { countedHabits, currentStreak, daySummary, habitsForDay, isDone, percentDone, progress, strongestHabit } from './habits.js'

const gym = { target_type: 'times_per_week', target_value: 4, is_active: true, days_of_week: [0, 2] }
const water = { target_type: 'amount', target_value: 2, is_active: true, days_of_week: [0, 1] }

describe('habitsForDay', () => {
  it('keeps only habits planned for that day', () => {
    expect(habitsForDay([gym, water], 1)).toEqual([water])
  })
  it('hides paused habits', () => {
    expect(habitsForDay([{ ...gym, is_active: false }], 0)).toEqual([])
  })
})

describe('flexible habits', () => {
  const flexibleGym = { ...gym, id: 9, days_of_week: null }
  const dailyWater = { ...water, id: 1 }

  it('show up on any day', () => {
    expect(habitsForDay([flexibleGym], 5)).toEqual([flexibleGym])
  })
  it('count towards today only when done', () => {
    const today = [dailyWater, flexibleGym]
    expect(countedHabits(today, {})).toEqual([dailyWater])
    expect(countedHabits(today, { 9: 1 })).toEqual(today)
  })
})

describe('progress', () => {
  it('measures an amount against its target', () => {
    expect(progress(water, 0.5)).toBe(0.25)
    expect(isDone(water, 1.5)).toBe(false)
    expect(isDone(water, 3)).toBe(true)
  })
  it('needs one check for a times-per-week habit', () => {
    expect(isDone(gym, 1)).toBe(true)
  })
  it('treats a habit with nothing logged as not started', () => {
    expect(progress(water)).toBe(0)
  })
})

describe('percentDone', () => {
  it('rounds, and handles a day with no habits', () => {
    expect(percentDone(1, 3)).toBe(33)
    expect(percentDone(0, 0)).toBe(0)
  })
})

describe('history', () => {
  const daily = { id: 1, target_type: 'daily', target_value: 1, is_active: true, days_of_week: [0, 1, 2, 3, 4, 5, 6] }
  const friday = new Date(2027, 0, 1)
  const checkIns = { '2026-12-29': { 1: 1 }, '2026-12-31': { 1: 1 }, '2027-01-01': { 1: 1 } }

  it('counts a streak back across the new year and stops at a missed day', () => {
    expect(currentStreak(daily, checkIns, friday)).toBe(2)
  })
  it('keeps the streak while today is still open', () => {
    expect(currentStreak(daily, { '2026-12-31': { 1: 1 } }, friday)).toBe(1)
  })
  it('skips days the habit is not planned for', () => {
    const fridays = { ...daily, days_of_week: [5] }
    expect(currentStreak(fridays, { '2026-12-25': { 1: 1 }, '2027-01-01': { 1: 1 } }, friday)).toBe(2)
  })
  it('sums up one day', () => {
    expect(daySummary([daily], checkIns, friday)).toEqual({ done: 1, total: 1, percent: 100 })
    expect(daySummary([daily], {}, friday)).toEqual({ done: 0, total: 1, percent: 0 })
  })
  it('finds the strongest habit, or none', () => {
    expect(strongestHabit([daily], checkIns, friday)).toEqual({ habit: daily, days: 3 })
    expect(strongestHabit([daily], {}, friday)).toBe(null)
  })
})

describe('dates', () => {
  it('uses the local day', () => {
    expect(dateKey(new Date(2027, 0, 1, 1, 0))).toBe('2027-01-01')
  })
  it('counts the days left in the year', () => {
    expect(daysLeftInYear(new Date(2027, 0, 1))).toBe(364)
  })
})
