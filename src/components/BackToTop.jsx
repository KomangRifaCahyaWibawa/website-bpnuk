import { useEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import Icon from './Icon'

export default function BackToTop() {
  const [show, setShow] = useState(false)
  const lastY = useRef(0)
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const value = window.scrollY
      const delta = value - lastY.current
      lastY.current = value

      // Step aside near the closing sections so the button never covers contact links.
      const remaining =
        document.documentElement.scrollHeight - window.innerHeight - value

      let next = null
      // Appear while scrolling back up, disappear when reading down — it never sits over content.
      if (value <= 1100 || remaining <= 720) next = false
      else if (delta < -6) next = true
      else if (delta > 6) next = false

      if (next !== null) setShow((previous) => (previous === next ? previous : next))
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    requestUpdate()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  const scrollToTop = (event) => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <a
      href="#top"
      onClick={scrollToTop}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      aria-label="Back to top"
      className={`fixed bottom-5 right-4 z-40 mb-[env(safe-area-inset-bottom)] flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 bg-navy text-paper shadow-[0_14px_30px_-12px_rgba(11,16,51,0.7)] transition-[opacity,transform,visibility] duration-300 hover:-translate-y-1 hover:bg-navy-soft sm:bottom-6 sm:right-6 ${
        show ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
      }`}
    >
      <Icon name="arrowUp" size={18} strokeWidth={2.1} />
    </a>
  )
}
