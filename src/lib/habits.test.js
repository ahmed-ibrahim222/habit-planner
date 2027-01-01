import { describe, expect, it } from 'vitest'
import { countedHabits, habitsForDay, isDone, percentDone, progress } from './habits.js'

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
