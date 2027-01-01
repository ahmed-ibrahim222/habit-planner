import { useEffect, useState } from 'react'
import { dateKey } from './dates.js'

// Today's date. An installed app can stay open overnight, so check again every minute
// and whenever it comes back to the screen.
export function useToday() {
  const [today, setToday] = useState(() => new Date())

  useEffect(() => {
    function refresh() {
      setToday((current) => (dateKey(current) === dateKey(new Date()) ? current : new Date()))
    }
    const timer = setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return today
}
