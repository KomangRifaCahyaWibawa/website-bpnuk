import { useEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

/**
 * CSS/IntersectionObserver reveal with the same visual timing as the previous
 * Motion implementation, without pulling the animation runtime into the
 * initial bundle.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  amount = 0.18,
  once = true,
}) {
  const ref = useRef(null)
  const reduce = usePrefersReducedMotion()
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return undefined
    }

    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setShown(false)
        }
      },
      { threshold: amount, rootMargin: '0px 0px -60px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [amount, once, reduce])

  const style = reduce
    ? undefined
    : {
        opacity: shown ? 1 : 0,
        transform: shown ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
        transition: `opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        willChange: shown ? undefined : 'opacity, transform',
      }

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
