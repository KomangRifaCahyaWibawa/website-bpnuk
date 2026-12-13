import { useEffect, useRef } from 'react'
import Button from '../components/Button'
import Icon from '../components/Icon'
import HeroArt from '../components/art/HeroArt'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import { site } from '../data/site'

const tickerItems = [
  '42 affiliated associations',
  '7 regional chapters',
  '5,800+ registered members',
  '100% volunteer-run',
  'Est. 1998 · London',
  'Far from home, close at heart',
]

function TickerRow({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {tickerItems.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-5 text-[0.75rem] font-extrabold uppercase tracking-[0.14em]">
            {item}
          </span>
          <Icon name="kite" size={13} strokeWidth={1.8} className="text-navy/45" />
        </span>
      ))}
    </div>
  )
}

export default function Hero() {
  const artRef = useRef(null)
  const artInnerRef = useRef(null)
  const reduce = usePrefersReducedMotion()

  // Keep the gentle illustration parallax, but drive it with one passive
  // scroll listener instead of loading Motion in the critical path.
  useEffect(() => {
    const inner = artInnerRef.current
    if (reduce) {
      if (inner) inner.style.transform = ''
      return undefined
    }

    let frame = 0

    const update = () => {
      frame = 0
      const node = artRef.current
      const target = artInnerRef.current
      if (!node || !target) return

      const rect = node.getBoundingClientRect()
      const viewport = window.innerHeight || 1
      const span = viewport + rect.height
      if (span <= 0) return

      const progress = Math.min(Math.max((viewport - rect.top) / span, 0), 1)
      target.style.transform = `translate3d(0, ${(-34 * progress).toFixed(2)}px, 0)`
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
  }, [reduce])

  return (
    <section className="grain grain-light relative overflow-hidden bg-navy text-paper">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-40 -top-32 h-[42rem] w-[42rem] rounded-full border border-marigold/10" />
        <div className="absolute -right-24 -top-16 h-[32rem] w-[32rem] rounded-full border border-paper/5" />
        <div className="absolute -left-52 bottom-20 h-[30rem] w-[30rem] rounded-full border border-crimson/20" />
        <svg
          viewBox="0 0 1200 820"
          className="absolute inset-0 h-full w-full opacity-[0.09]"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-60 160C180 70 330 260 560 224c238-38 330-156 560-60 170 72 220 260 420 226"
            stroke="#F6F1E6"
            strokeWidth="1.4"
            strokeDasharray="2 12"
          />
          <circle cx="214" cy="124" r="4" fill="#F5C400" />
          <circle cx="724" cy="182" r="4" fill="#F5C400" />
          <circle cx="1124" cy="334" r="4" fill="#F5C400" />
        </svg>
      </div>

      <div className="container-editorial relative z-10 grid gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7 xl:col-span-7">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-marigold">
            <span>{site.fullName}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">Est. {site.founded}</span>
          </p>

          <h1 className="display-hero mt-5 text-balance">
            <span className="block text-paper">Rantau</span>
            <span className="block italic text-marigold">
              UK<span className="text-crimson">.</span>
            </span>
          </h1>

          <p className="mt-7 font-display text-[clamp(1.45rem,3vw,2.1rem)] italic text-paper/90">
            {site.tagline}
          </p>
          <p className="mt-5 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-paper/70">
            {site.meaning}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href="#get-involved"
              icon="arrowRight"
              variant="primary"
              className="w-full px-6 sm:w-auto sm:px-7"
            >
              Join Rantau UK — it&apos;s free
            </Button>
            <Button
              href="#tickets"
              variant="outlineLight"
              icon="ticket"
              className="w-full px-6 sm:w-auto"
            >
              Get Festival tickets
            </Button>
          </div>
        </div>

        <div className="relative lg:col-span-5 xl:col-span-5">
          <div ref={artRef} className="relative mx-auto max-w-[31rem] lg:mr-0">
            <div
              className="absolute -inset-3 rotate-2 rounded-[2rem] bg-crimson/25"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-paper/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
              <div ref={artInnerRef} className="will-change-transform">
                <HeroArt className="aspect-[4/5] w-full" />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/95 via-navy/55 to-transparent px-5 pb-4 pt-16">
                <p className="text-[0.75rem] font-bold uppercase tracking-[0.15em] text-marigold">
                  Kuala Lumpur → London · since 1998
                </p>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-paper/70">
                  A network in motion — an original Rantau UK illustration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-y border-navy/10 bg-marigold text-navy">
        <p className="sr-only">
          42 affiliated associations, 7 regional chapters, 5,800+ registered members,
          100% volunteer-run, established 1998 in London. Far from home, close at heart.
        </p>
        <div className="marquee overflow-hidden py-2.5" aria-hidden="true">
          <div className="marquee-track">
            <TickerRow />
            <TickerRow hidden />
          </div>
        </div>
      </div>
    </section>
  )
}
