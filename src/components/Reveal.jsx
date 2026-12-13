import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

/**
 * Reveal-on-scroll that is safe by default: the content is visible before the
 * observer runs, and the fade-up is added only when the element actually
 * enters the viewport. Nothing is ever left at opacity 0 if the observer is
 * unavailable, the layout shifts, or the section was mounted off-screen.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  amount = 0.05,
  once = true,
}) {
  const ref = useRef(null)
  const reduce = usePrefersReducedMotion()
  const [animate, setAnimate] = useState(false)

  // If the element is already in view when it mounts, start the animation
  // before the first paint so there is no flash of the finished state.
  useLayoutEffect(() => {
    if (reduce || typeof IntersectionObserver === 'undefined') return

    const node = ref.current
    if (!node) return

    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setAnimate(true)
    }
  }, [reduce])

  useEffect(() => {
    if (reduce || typeof IntersectionObserver === 'undefined') return undefined

    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setAnimate(false)
        }
      },
      { threshold: amount, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [amount, once, reduce])

  const style =
    delay || y !== 24
      ? {
          '--reveal-delay': `${delay}s`,
          '--reveal-y': `${y}px`,
        }
      : undefined

  return (
    <div
      ref={ref}
      className={`${className}${animate && !reduce ? ' reveal-in' : ''}`}
      style={style}
    >
      {children}
    </div>
  )
}
