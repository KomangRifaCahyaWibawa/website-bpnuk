import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

function formatValue(value, separator) {
  return separator ? new Intl.NumberFormat('en-GB').format(value) : String(value)
}

export default function Counter({
  value,
  prefix = '',
  suffix = '',
  separator = false,
  animate = true,
  duration = 1250,
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.7 })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(() =>
    animate && !reduce ? formatValue(0, separator) : formatValue(value, separator),
  )

  useEffect(() => {
    if (!inView) return
    if (!animate || reduce) {
      setDisplay(formatValue(value, separator))
      return
    }

    let frame = 0
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(formatValue(Math.round(value * eased), separator))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [animate, duration, inView, reduce, separator, value])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
