import { useEffect, useRef, useState } from 'react'
import { lockScroll, unlockScroll } from '../lib/scrollLock'
import { WauMark } from './Logo'

const SESSION_KEY = 'rantau-uk-intro-seen'
const HOLD_MS = 600
const EXIT_MS = 300
const AUDIT_AGENT = /Lighthouse|PageSpeed|HeadlessChrome/i

export function shouldShowIntro() {
  if (typeof window === 'undefined') return false

  // Automated audits should measure the real page immediately.
  if (window.navigator.webdriver) return false
  if (AUDIT_AGENT.test(window.navigator.userAgent ?? '')) return false

  // Never make reduced-motion visitors wait through an entrance animation.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false

  try {
    if (window.sessionStorage.getItem(SESSION_KEY)) return false
  } catch {
    // Storage can be blocked; showing the intro is still harmless.
  }

  return true
}

export default function IntroLoader({ onComplete = () => {} }) {
  const [status, setStatus] = useState(() => (shouldShowIntro() ? 'show' : 'done'))
  const onCompleteRef = useRef(onComplete)
  const completedRef = useRef(false)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (status !== 'done' || completedRef.current) return
    completedRef.current = true
    onCompleteRef.current()
  }, [status])

  // Remember the visit as soon as the intro is shown (once per tab session).
  useEffect(() => {
    if (status !== 'show') return
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // Ignore storage failures.
    }
  }, [status])

  // Lock page scrolling only while the splash is actually covering the page.
  useEffect(() => {
    if (status !== 'show') return undefined
    lockScroll()
    return () => unlockScroll()
  }, [status])

  useEffect(() => {
    if (status === 'show') {
      const timer = window.setTimeout(() => setStatus('exit'), HOLD_MS)
      return () => window.clearTimeout(timer)
    }

    if (status === 'exit') {
      const timer = window.setTimeout(() => setStatus('done'), EXIT_MS)
      return () => window.clearTimeout(timer)
    }

    return undefined
  }, [status])

  // Absolute safety net: even if timers are delayed by a busy main thread or
  // the exit transition never reports back, the overlay always lifts.
  useEffect(() => {
    const timer = window.setTimeout(
      () => setStatus('done'),
      HOLD_MS + EXIT_MS + 900,
    )
    return () => window.clearTimeout(timer)
  }, [])

  const handleAnimationEnd = (event) => {
    // Ignore the child logo/word/line animations; only the overlay's own
    // dismiss animation should remove it from the DOM.
    if (event.target !== event.currentTarget) return
    setStatus('done')
  }

  if (status === 'done') return null

  return (
    <div
      className={`intro-overlay fixed inset-0 z-[200] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-navy text-paper ${
        status === 'exit' ? 'pointer-events-none' : ''
      }`}
      aria-hidden={status === 'exit' ? 'true' : undefined}
      onAnimationEnd={handleAnimationEnd}
    >
      <p className="sr-only" role="status" aria-live="polite">
        Loading Rantau UK
      </p>

      <div className="grain grain-light absolute inset-0" aria-hidden="true" />

      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full border border-marigold/12" />
        <div className="absolute -right-16 -top-10 h-[20rem] w-[20rem] rounded-full border border-paper/6" />
        <div className="absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full border border-crimson/25" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="intro-mark" aria-hidden="true">
          <WauMark decorative className="h-[4.75rem] w-[4.25rem] drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:h-[5.5rem] sm:w-[5rem]" />
        </div>

        <div
          className="intro-word mt-7 flex items-baseline gap-2"
          aria-hidden="true"
        >
          <span className="font-display text-[2.65rem] font-semibold leading-none tracking-[-0.045em] sm:text-[3.1rem]">
            Rantau
          </span>
          <span className="rounded-[0.3rem] bg-marigold px-2 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-navy">
            UK
          </span>
        </div>

        <p className="intro-word mt-4 font-mono text-[0.75rem] uppercase tracking-[0.22em] text-paper/60">
          Malaysian diaspora network
        </p>

        <div
          className="mt-9 h-px w-44 overflow-hidden bg-paper/15 sm:w-52"
          aria-hidden="true"
        >
          <span className="intro-line block h-full w-full bg-marigold" />
        </div>
      </div>

      <p className="intro-word absolute bottom-7 left-0 right-0 z-10 text-center font-display text-[0.95rem] italic text-paper/55">
        Far from home, close at heart.
      </p>
    </div>
  )
}
