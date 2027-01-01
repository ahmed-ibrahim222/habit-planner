import { addDays, dateKey } from '../lib/dates.js'

// Areas and habits, kept here until step 4 moves them to the database.
// Field names match the planned tables, plus target_max for a range like "3 to 5 times".
const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6]

export const areas = [
  { id: 1, name_en: 'Study', name_ar: 'المذاكرة', colour: '#1a5fd0', icon: 'book', sort_order: 1 },
  { id: 2, name_en: 'Gym', name_ar: 'الجيم', colour: '#d42d17', icon: 'dumbbell', sort_order: 2 },
  { id: 3, name_en: 'Projects', name_ar: 'المشاريع', colour: '#7a35d6', icon: 'laptop', sort_order: 3 },
  { id: 4, name_en: 'Outing', name_ar: 'الفسحة', colour: '#c2410c', icon: 'wheel', sort_order: 4 },
  { id: 5, name_en: 'Family', name_ar: 'العيلة', colour: '#c81e6b', icon: 'house', sort_order: 5 },
  { id: 6, name_en: 'Friends online', name_ar: 'الأصحاب أونلاين', colour: '#0878a8', icon: 'headphones', sort_order: 6 },
  { id: 7, name_en: 'Friends in person', name_ar: 'الأصحاب على الطبيعة', colour: '#2c7d17', icon: 'cup', sort_order: 7 },
  { id: 8, name_en: 'Worship', name_ar: 'العبادات', colour: '#0a7f6f', icon: 'mosque', sort_order: 8 },
]

// icon is the name of a drawing in HabitArt.jsx.
// icon and colour: null means "use the area's".
// days_of_week: null means flexible, so it can be done on any day.
const habit = (fields) => ({ icon: null, colour: null, unit: null, target_max: null, is_active: true, ...fields })

export const habits = [
  habit({ id: 1, area_id: 8, name: 'Five prayers', target_type: 'amount', target_value: 5, unit: 'prayers', days_of_week: EVERY_DAY }),
  habit({ id: 2, area_id: 8, name: 'Daily istighfar', icon: 'beads', colour: '#66750f', target_type: 'daily', target_value: 1, days_of_week: EVERY_DAY }),
  habit({ id: 3, area_id: 8, name: 'Qiyam al-layl', icon: 'moon', colour: '#3b3fd8', target_type: 'daily', target_value: 1, days_of_week: EVERY_DAY }),
  habit({ id: 4, area_id: 1, name: 'University study', target_type: 'amount', target_value: 2, unit: 'hours', days_of_week: EVERY_DAY }),
  habit({ id: 5, area_id: 3, name: 'Work on projects', target_type: 'daily', target_value: 1, days_of_week: EVERY_DAY }),
  habit({ id: 6, area_id: 2, name: 'Go to the gym', target_type: 'times_per_week', target_value: 3, target_max: 5, days_of_week: null }),
  // Still examples, until the real ones are decided.
  habit({ id: 7, area_id: 4, name: 'Weekly outing', target_type: 'times_per_week', target_value: 1, days_of_week: [5] }),
  habit({ id: 8, area_id: 5, name: 'Time with family', target_type: 'daily', target_value: 1, days_of_week: EVERY_DAY }),
  habit({ id: 9, area_id: 6, name: 'Call or play online', target_type: 'times_per_week', target_value: 3, days_of_week: [1, 3, 5] }),
  habit({ id: 10, area_id: 7, name: 'Meet friends', target_type: 'times_per_week', target_value: 1, days_of_week: [4] }),
]

// Example goals. step is how much one tap on the + button adds.
export const goals = [
  { id: 1, area_id: 3, title: 'Finish 3 projects', target_value: 3, unit: 'projects', current_value: 1, step: 1, habit_ids: [5] },
  { id: 2, area_id: 1, title: 'Read 24 books', target_value: 24, unit: 'books', current_value: 0, step: 1, habit_ids: [4] },
  { id: 3, area_id: 2, title: 'Go to the gym 150 times', target_value: 150, unit: 'visits', current_value: 4, step: 1, habit_ids: [6] },
  { id: 4, area_id: 7, title: 'Meet friends 40 times', target_value: 40, unit: 'meetups', current_value: 2, step: 1, habit_ids: [10] },
]

// Made-up check-ins and moods for the six days before today, so the week strip is not empty.
// Each row: days ago, mood, { habitId: value }.
const SAMPLE_DAYS = [
  [6, 4, { 1: 5, 2: 1, 4: 2, 5: 1, 6: 1, 8: 1 }],
  [5, 3, { 1: 5, 3: 1, 4: 1, 5: 1 }],
  [4, 5, { 1: 5, 2: 1, 3: 1, 4: 2, 6: 1, 8: 1, 9: 1 }],
  [3, 2, { 1: 4, 2: 1 }],
  [2, 4, { 1: 5, 2: 1, 4: 2, 5: 1, 6: 1 }],
  [1, 4, { 1: 5, 2: 1, 4: 2, 5: 1, 8: 1 }],
]

export function sampleHistory(today) {
  const checkIns = {}
  const dayLogs = {}
  for (const [daysAgo, mood, values] of SAMPLE_DAYS) {
    const key = dateKey(addDays(today, -daysAgo))
    checkIns[key] = values
    dayLogs[key] = { mood, journal_text: '' }
  }
  return { checkIns, dayLogs }
}
