// Areas and habits, kept here until step 4 moves them to the database.
// Field names match the planned tables, plus target_max for a range like "3 to 5 times".
const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6]

export const areas = [
  { id: 1, name_en: 'Study', name_ar: 'المذاكرة', colour: '#7aa8ff', icon: '📚', sort_order: 1 },
  { id: 2, name_en: 'Gym', name_ar: 'الجيم', colour: '#ff8a6b', icon: '🏋️', sort_order: 2 },
  { id: 3, name_en: 'Projects', name_ar: 'المشاريع', colour: '#b79bff', icon: '💻', sort_order: 3 },
  { id: 4, name_en: 'Outing', name_ar: 'الفسحة', colour: '#ffc94d', icon: '🎡', sort_order: 4 },
  { id: 5, name_en: 'Family', name_ar: 'العيلة', colour: '#ff9ecb', icon: '🏠', sort_order: 5 },
  { id: 6, name_en: 'Friends online', name_ar: 'الأصحاب أونلاين', colour: '#5fd0d6', icon: '🎧', sort_order: 6 },
  { id: 7, name_en: 'Friends in person', name_ar: 'الأصحاب على الطبيعة', colour: '#7ed48a', icon: '☕', sort_order: 7 },
  { id: 8, name_en: 'Worship', name_ar: 'العبادات', colour: '#c6e05a', icon: '🕌', sort_order: 8 },
]

// icon and colour: null means "use the area's".
// days_of_week: null means flexible, so it can be done on any day.
const habit = (fields) => ({ icon: null, colour: null, unit: null, target_max: null, is_active: true, ...fields })

export const habits = [
  habit({ id: 1, area_id: 8, name: 'Five prayers', target_type: 'amount', target_value: 5, unit: 'prayers', days_of_week: EVERY_DAY }),
  habit({ id: 2, area_id: 8, name: 'Daily istighfar', icon: '📿', target_type: 'daily', target_value: 1, days_of_week: EVERY_DAY }),
  habit({ id: 3, area_id: 8, name: 'Qiyam al-layl', icon: '🌙', target_type: 'daily', target_value: 1, days_of_week: EVERY_DAY }),
  habit({ id: 4, area_id: 1, name: 'University study', target_type: 'amount', target_value: 2, unit: 'hours', days_of_week: EVERY_DAY }),
  habit({ id: 5, area_id: 3, name: 'Work on projects', target_type: 'daily', target_value: 1, days_of_week: EVERY_DAY }),
  habit({ id: 6, area_id: 2, name: 'Go to the gym', target_type: 'times_per_week', target_value: 3, target_max: 5, days_of_week: null }),
  // Still examples, until the real ones are decided.
  habit({ id: 7, area_id: 4, name: 'Weekly outing', target_type: 'times_per_week', target_value: 1, days_of_week: [5] }),
  habit({ id: 8, area_id: 5, name: 'Time with family', target_type: 'daily', target_value: 1, days_of_week: EVERY_DAY }),
  habit({ id: 9, area_id: 6, name: 'Call or play online', target_type: 'times_per_week', target_value: 3, days_of_week: [1, 3, 5] }),
  habit({ id: 10, area_id: 7, name: 'Meet friends', target_type: 'times_per_week', target_value: 1, days_of_week: [4] }),
]
