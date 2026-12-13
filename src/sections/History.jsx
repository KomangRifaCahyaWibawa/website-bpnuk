import { useEffect, useRef, useState } from 'react'
import HistoryArtifact, { HistoryQuote } from '../components/HistoryArtifact'
import HistoryFlightPath from '../components/HistoryFlightPath'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import HistoryArt from '../components/art/HistoryArt'
import { historyMilestones } from '../data/history'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const AUTOPLAY_DELAY = 5500
const SWIPE_THRESHOLD = 44
const GESTURE_SLOP = 8

function MilestoneContent({ item, index }) {
  return (
    <>
      <div className="flex items-end gap-4">
        <span className="font-display text-[clamp(2.9rem,6.5vw,4.6rem)] leading-[0.8] tracking-[-0.05em] text-marigold">
          {item.year}
        </span>
        <span className="mb-1 hidden h-px flex-1 bg-paper/15 sm:block" aria-hidden="true" />
        <span className="mb-1.5 shrink-0 text-right font-mono text-[0.75rem] font-medium uppercase leading-tight tracking-[0.12em] text-paper/70">
          {item.note}
        </span>
      </div>
      <h3 className="display-md mt-5 text-balance text-paper">{item.title}</h3>
      <p className="mt-3 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-paper/70">
        {item.description}
      </p>
      <p className="mt-5 flex items-center gap-2 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-paper/70">
        <span className="h-1 w-1 rounded-full bg-crimson" aria-hidden="true" />
        Chapter {String(index + 1).padStart(2, '0')} / {String(historyMilestones.length).padStart(2, '0')}
      </p>
    </>
  )
}

function ChapterCarousel({ item, chapterIndex }) {
  const slides = item.slides ?? []
  const total = slides.length
  const reduce = usePrefersReducedMotion()

  const viewportRef = useRef(null)
  const dotRefs = useRef([])
  const hoverCapable = useRef(false)
  const outgoingTimer = useRef(0)
  const gesture = useRef({
    active: false,
    axis: null,
    startX: 0,
    startY: 0,
    dx: 0,
    pointerId: null,
  })

  const [activeIndex, setActiveIndex] = useState(0)
  const [outgoingIndex, setOutgoingIndex] = useState(null)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [playing, setPlaying] = useState(() => !reduce)

  const activeSlide = slides[activeIndex] ?? slides[0] ?? null
  const nextIndex = total > 1 ? (activeIndex + 1) % total : activeIndex

  const clearOutgoingLater = () => {
    window.clearTimeout(outgoingTimer.current)
    outgoingTimer.current = window.setTimeout(() => setOutgoingIndex(null), 560)
  }

  useEffect(() => () => window.clearTimeout(outgoingTimer.current), [])

  // Only build the expensive SVG slide contents for carousels that are close
  // to the viewport. At rest each carousel keeps the active slide plus the
  // next one; the outgoing slide stays for the duration of the transition.
  useEffect(() => {
    const node = viewportRef.current
    if (!node) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setHasEntered(true)
        observer.disconnect()
      },
      { rootMargin: '320px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    hoverCapable.current = window.matchMedia('(hover: hover)').matches
  }, [])

  useEffect(() => {
    if (reduce) setPlaying(false)
  }, [reduce])

  useEffect(() => {
    const handleVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  useEffect(() => {
    const node = viewportRef.current
    if (!node) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Gentle auto-advance only while the card is visible, untouched and on screen.
  useEffect(() => {
    if (
      !playing ||
      reduce ||
      !inView ||
      !pageVisible ||
      hovered ||
      focused ||
      dragging ||
      total < 2
    ) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setOutgoingIndex(activeIndex)
      setActiveIndex((current) => (current + 1) % total)
      window.clearTimeout(outgoingTimer.current)
      outgoingTimer.current = window.setTimeout(() => setOutgoingIndex(null), 560)
    }, AUTOPLAY_DELAY)

    return () => window.clearTimeout(timer)
  }, [playing, reduce, inView, pageVisible, hovered, focused, dragging, activeIndex, total])

  const goTo = (next) => {
    if (total < 2) return
    const target = ((next % total) + total) % total
    if (target === activeIndex) return

    setOutgoingIndex(activeIndex)
    setActiveIndex(target)
    setDragX(0)
    setDragging(false)
    clearOutgoingLater()
  }

  const goPrev = () => goTo(activeIndex - 1)
  const goNext = () => goTo(activeIndex + 1)

  const togglePlaying = () => {
    const next = !playing
    setPlaying(next)
    // Pressing "play" is explicit intent: resume even though the button keeps focus.
    if (next) setFocused(false)
  }

  const beginGesture = (event) => {
    if (total < 2) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (event.target.closest('button, a')) return

    gesture.current = {
      active: true,
      axis: null,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      pointerId: event.pointerId,
    }
  }

  const moveGesture = (event) => {
    const state = gesture.current
    if (!state.active || state.pointerId !== event.pointerId) return

    const deltaX = event.clientX - state.startX
    const deltaY = event.clientY - state.startY

    if (!state.axis) {
      if (Math.abs(deltaX) < GESTURE_SLOP && Math.abs(deltaY) < GESTURE_SLOP) return
      state.axis = Math.abs(deltaX) > Math.abs(deltaY) ? 'x' : 'y'
      if (state.axis === 'x') {
        setDragging(true)
        event.currentTarget.setPointerCapture?.(event.pointerId)
      }
    }

    // Vertical gestures are left to the browser so page scrolling stays smooth.
    if (state.axis !== 'x') return

    const atStart = activeIndex === 0 && deltaX > 0
    const atEnd = activeIndex === total - 1 && deltaX < 0
    state.dx = atStart || atEnd ? deltaX * 0.35 : deltaX
    setDragX(state.dx)
  }

  const endGesture = () => {
    const state = gesture.current
    if (!state.active) return

    const wasHorizontal = state.axis === 'x'
    const delta = state.dx
    gesture.current = {
      active: false,
      axis: null,
      startX: 0,
      startY: 0,
      dx: 0,
      pointerId: null,
    }
    setDragging(false)
    setDragX(0)

    if (!wasHorizontal) return
    if (delta <= -SWIPE_THRESHOLD) goTo(activeIndex + 1)
    else if (delta >= SWIPE_THRESHOLD) goTo(activeIndex - 1)
  }

  const handleFocus = (event) => {
    if (event.target.matches(':focus-visible')) setFocused(true)
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
  }

  const handleDotKeyDown = (event, dotIndex) => {
    let target = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (dotIndex + 1) % total
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      target = (dotIndex - 1 + total) % total
    else if (event.key === 'Home') target = 0
    else if (event.key === 'End') target = total - 1
    if (target === null) return

    event.preventDefault()
    goTo(target)
    window.requestAnimationFrame(() => dotRefs.current[target]?.focus())
  }

  const handleMouseEnter = () => {
    if (hoverCapable.current) setHovered(true)
  }

  const trackStyle = {
    transform: `translate3d(calc(${-activeIndex * 100}% + ${dragX}px), 0, 0)`,
    transition:
      dragging || reduce ? 'none' : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
  }

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${item.year} — ${item.title}`}
      className="w-full min-w-0 touch-pan-y select-none"
      onPointerDown={beginGesture}
      onPointerMove={moveGesture}
      onPointerUp={endGesture}
      onPointerCancel={endGesture}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <div className="relative min-h-[15rem] w-full overflow-hidden">
        <div className="flex h-full w-full will-change-transform" style={trackStyle}>
          {slides.map((slide, slideIndex) => {
            const shouldRender =
              hasEntered &&
              (slideIndex === activeIndex ||
                slideIndex === nextIndex ||
                slideIndex === outgoingIndex)

            return (
              <div
                key={`${item.year}-slide-${slideIndex}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${slideIndex + 1} of ${total}`}
                aria-hidden={slideIndex === activeIndex ? undefined : true}
                className="flex w-full shrink-0 basis-full flex-col self-stretch"
              >
                <div className="min-h-0 flex-1">
                  {shouldRender ? (
                    slide.type === 'image' ? (
                      <img
                        src={slide.src}
                        alt={slide.alt ?? ''}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    ) : slide.type === 'artifact' ? (
                      <HistoryArtifact slide={slide} />
                    ) : slide.type === 'quote' ? (
                      <HistoryQuote slide={slide} />
                    ) : (
                      <HistoryArt variant={slide.art ?? 'kitchen'} alt={slide.alt ?? ''} />
                    )
                  ) : (
                    <div className="min-h-[15rem] h-full w-full bg-navy-soft" aria-hidden="true" />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {activeSlide?.type !== 'artifact' && activeSlide?.type !== 'quote' ? (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/75 to-transparent"
            aria-hidden="true"
          />
        ) : null}

        {activeSlide?.type !== 'artifact' && activeSlide?.type !== 'quote' ? (
          <span className="absolute left-3 top-3 z-20 rounded-full bg-navy/85 px-2.5 py-1 text-[0.75rem] font-extrabold uppercase tracking-[0.14em] text-paper/85 backdrop-blur-sm">
            {item.year}
          </span>
        ) : null}

        <span
          className="pointer-events-none absolute bottom-2.5 right-4 z-10 font-display text-[2.6rem] leading-none text-paper/20"
          aria-hidden="true"
        >
          {String(chapterIndex + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-col gap-2 border-t border-paper/10 bg-navy/55 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="order-2 min-w-0 text-center text-[0.75rem] leading-snug text-paper/65 sm:order-1 sm:flex-1 sm:truncate sm:text-left">
          {activeSlide?.caption ?? item.note}
        </p>

        {total > 1 ? (
          <div className="order-1 flex items-center justify-between gap-1 sm:order-2 sm:justify-end">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/15 text-paper/80 transition-colors before:absolute before:-inset-0.5 before:rounded-full before:content-[''] hover:border-marigold/60 hover:text-marigold sm:h-9 sm:w-9"
            >
              <Icon name="chevronLeft" size={15} strokeWidth={2.2} />
            </button>

            <span
              className="min-w-10 text-center font-mono text-[0.75rem] font-semibold text-paper/70 sm:hidden"
              aria-hidden="true"
            >
              {activeIndex + 1} / {total}
            </span>

            <div
              role="group"
              aria-label="Choose a slide"
              className="hidden items-center gap-0.5 sm:flex"
            >
              {slides.map((slide, dotIndex) => {
                const selected = dotIndex === activeIndex
                return (
                  <button
                    key={`${item.year}-dot-${dotIndex}`}
                    ref={(node) => {
                      dotRefs.current[dotIndex] = node
                    }}
                    type="button"
                    onClick={() => goTo(dotIndex)}
                    onKeyDown={(event) => handleDotKeyDown(event, dotIndex)}
                    tabIndex={selected ? 0 : -1}
                    aria-label={`Show slide ${dotIndex + 1} of ${total}${
                      slide.caption ? `: ${slide.caption}` : ''
                    }`}
                    aria-current={selected ? 'true' : undefined}
                    className="group/dot flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-paper/10 focus-visible:outline-offset-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                        selected
                          ? 'w-5 bg-marigold'
                          : 'w-1.5 bg-paper/35 group-hover/dot:bg-paper/65'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/15 text-paper/80 transition-colors before:absolute before:-inset-0.5 before:rounded-full before:content-[''] hover:border-marigold/60 hover:text-marigold sm:h-9 sm:w-9"
            >
              <Icon name="chevronRight" size={15} strokeWidth={2.2} />
            </button>

            {!reduce ? (
              <button
                type="button"
                onClick={togglePlaying}
                aria-label={
                  playing ? 'Pause automatic slide rotation' : 'Play automatic slide rotation'
                }
                className="relative ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/15 text-paper/75 transition-colors before:absolute before:-inset-1 before:rounded-full before:content-[''] hover:border-marigold/60 hover:text-marigold sm:h-9 sm:w-9"
              >
                <Icon name={playing ? 'pause' : 'play'} size={13} strokeWidth={2.1} />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {activeIndex + 1} of {total}
      </p>
    </div>
  )
}

export default function History() {
  const sectionRef = useRef(null)
  const artRefs = useRef([])
  const milestoneRefs = useRef([])
  const [activeYear, setActiveYear] = useState(null)

  const jumpToMilestone = (index) => {
    const target = milestoneRefs.current[index]
    if (!target) return

    setActiveYear(historyMilestones[index].year)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })

    const heading = target.querySelector('h3')
    if (!heading) return
    heading.setAttribute('tabindex', '-1')
    requestAnimationFrame(() => heading.focus({ preventScroll: true }))
  }

  return (
    <section
      ref={sectionRef}
      id="history"
      className="grain grain-light section-pad relative overflow-hidden bg-navy text-paper"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-40 top-24 h-[30rem] w-[30rem] rounded-full border border-paper/5" />
        <div className="absolute -right-32 bottom-10 h-[24rem] w-[24rem] rounded-full border border-crimson/20" />
        <svg
          className="absolute inset-x-0 top-0 h-full w-full opacity-[0.06]"
          viewBox="0 0 1200 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-40 120C200 20 420 260 640 180s300-100 640-40"
            stroke="#F6F1E6"
            strokeWidth="1.4"
            strokeDasharray="3 14"
          />
        </svg>
      </div>

      <HistoryFlightPath sectionRef={sectionRef} anchorRefs={artRefs} />

      <div className="container-editorial relative z-10">
        <SectionHeading
          index="02"
          eyebrow="Our history"
          tone="light"
          meta="1998 — 2026"
          title={
            <>
              From a mailing list to a nationwide network,{' '}
              <span className="italic text-marigold">in 28 years.</span>
            </>
          }
          description="Eight moments that turned six students and one email thread into a home for thousands of Malaysians across Britain."
        />

        <Reveal>
          <nav
            aria-label="Jump to a history year"
            className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
          >
            <span className="eyebrow shrink-0 pr-1 text-paper/60">Jump to</span>
            {historyMilestones.map((item, index) => (
              <button
                key={item.year}
                type="button"
                onClick={() => jumpToMilestone(index)}
                aria-current={activeYear === item.year ? 'true' : undefined}
                className={`min-h-11 shrink-0 rounded-full border px-3.5 py-2 font-mono text-[0.8rem] font-bold tracking-[0.08em] transition-colors ${
                  activeYear === item.year
                    ? 'border-marigold bg-marigold text-navy'
                    : 'border-paper/20 text-paper/70 hover:border-marigold/60 hover:text-marigold'
                }`}
              >
                {item.year}
              </button>
            ))}
          </nav>
        </Reveal>

        <ol className="relative mt-10 border-l border-paper/12 pl-6 sm:pl-8 lg:mt-12 lg:border-l-0 lg:pl-0">
          {historyMilestones.map((item, index) => {
            const artLeft = index % 2 === 0
            return (
              <li
                key={item.year}
                ref={(node) => {
                  milestoneRefs.current[index] = node
                }}
                className="relative scroll-mt-28 border-t border-paper/12 py-8 first:border-t-0 first:pt-0 sm:py-10 lg:py-12 lg:first:pt-4"
              >
                <span
                  className="absolute -left-[1.68rem] top-[3.05rem] h-2.5 w-2.5 rounded-full bg-marigold ring-4 ring-navy sm:-left-[2.18rem] lg:hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <Reveal
                    className={`order-1 min-w-0 lg:col-span-6 ${
                      artLeft ? 'lg:order-2 lg:col-start-7' : 'lg:order-1 lg:col-start-1'
                    }`}
                  >
                    <MilestoneContent item={item} index={index} />
                  </Reveal>

                  <Reveal
                    delay={0.08}
                    y={30}
                    className={`order-2 min-w-0 lg:col-span-5 ${
                      artLeft ? 'lg:order-1 lg:col-start-1' : 'lg:order-2 lg:col-start-8'
                    }`}
                  >
                    <div
                      ref={(node) => {
                        artRefs.current[index] = node
                      }}
                      data-history-card={index + 1}
                      className={`relative overflow-hidden rounded-[1.35rem] border border-paper/15 bg-paper/5 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.8)] ${
                        artLeft ? 'lg:-rotate-[1.1deg]' : 'lg:rotate-[1.1deg]'
                      }`}
                    >
                      <ChapterCarousel item={item} chapterIndex={index} />
                    </div>
                  </Reveal>
                </div>
              </li>
            )
          })}
        </ol>

        <Reveal>
          <div className="mt-4 flex flex-col gap-5 rounded-[1.5rem] border border-paper/15 bg-paper/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="eyebrow text-marigold">The next chapter</p>
              <p className="mt-2 max-w-lg font-display text-[1.6rem] leading-tight tracking-[-0.03em] sm:text-[1.9rem]">
                The 2027 story is being written by the next generation of anak rantau.
              </p>
            </div>
            <a href="#get-involved" className="btn btn-primary shrink-0">
              Be part of it
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
