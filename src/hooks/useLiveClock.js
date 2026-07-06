import { useEffect, useState } from 'react'

/** Returns a Date object that updates every second. */
export function useLiveClock() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return now
}
