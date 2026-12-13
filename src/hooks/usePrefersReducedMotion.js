import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function matchesReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia(QUERY).matches
}

/**
 * Small native replacement for Motion's useReducedMotion so the eager bundle
 * does not need the whole animation runtime just to read a media query.
 */
export default function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(matchesReducedMotion)

  useEffect(() => {
    if (!window.matchMedia) return undefined

    const media = window.matchMedia(QUERY)
    const handleChange = (event) => setReduce(event.matches)

    if (media.addEventListener) media.addEventListener('change', handleChange)
    else media.addListener(handleChange)

    return () => {
      if (media.removeEventListener) media.removeEventListener('change', handleChange)
      else media.removeListener(handleChange)
    }
  }, [])

  return reduce
}
