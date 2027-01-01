import { useEffect, useState } from 'react'

// useState that also remembers its value in this browser.
// It stays on this device only. Step 5 replaces it with the database.
export function useSavedState(name, initial) {
  const key = `habit-planner:${name}`

  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is full or blocked: the app still works, it just forgets on close.
    }
  }, [key, value])

  return [value, setValue]
}
