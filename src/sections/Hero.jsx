import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Button from '../components/Button'
import Icon from '../components/Icon'
import HeroArt from '../components/art/HeroArt'
import { site } from '../data/site'

const tickerItems = [
  '42 affiliated associations',
  '7 regional chapters',
  '5,800+ registered members',
  '100% volunteer-run',
  'Est. 1998 · London',
  'Far from home, close at heart',
]

function HeroReveal({ ready, delay = 0, children }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 24 }}
      transition={{ duration: 0.68, delay: ready ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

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

export default function Hero({ introComplete = true }) {
  const artRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: artRef,
    offset: ['start end', 'end start'],
  })
  const artY = useTransform(scrollYProgress, [0, 1], [0, -34])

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
          <HeroReveal ready={introComplete}>
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-marigold">
              <span className="h-px w-8 bg-marigold/60" aria-hidden="true" />
              <span>{site.fullName}</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Est. {site.founded}</span>
            </p>
          </HeroReveal>

          <HeroReveal ready={introComplete} delay={0.07}>
            <h1 className="display-hero mt-5 text-balance">
              <span className="block text-paper">Rantau</span>
              <span className="block italic text-marigold">
                UK<span className="text-crimson">.</span>
              </span>
            </h1>
          </HeroReveal>

          <HeroReveal ready={introComplete} delay={0.14}>
            <p className="mt-7 font-display text-[clamp(1.45rem,3vw,2.1rem)] italic text-paper/90">
              {site.tagline}
            </p>
            <p className="mt-5 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-paper/70">
              {site.meaning}
            </p>
          </HeroReveal>

          <HeroReveal ready={introComplete} delay={0.21}>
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
          </HeroReveal>
        </div>

        <div className="relative lg:col-span-5 xl:col-span-5">
          <motion.div
            ref={artRef}
            className="relative mx-auto max-w-[31rem] lg:mr-0"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.985 }}
            animate={
              introComplete
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: reduce ? 0 : 26, scale: reduce ? 1 : 0.985 }
            }
            transition={{ duration: 0.9, delay: introComplete ? 0.15 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="absolute -inset-3 rotate-2 rounded-[2rem] bg-crimson/25"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-paper/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
              <motion.div style={reduce ? undefined : { y: artY }}>
                <HeroArt className="aspect-[4/5] w-full" />
              </motion.div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/95 via-navy/55 to-transparent px-5 pb-4 pt-16">
                <p className="text-[0.75rem] font-bold uppercase tracking-[0.15em] text-marigold">
                  Kuala Lumpur → London · since 1998
                </p>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-paper/70">
                  A network in motion — an original Rantau UK illustration.
                </p>
              </div>
            </div>
          </motion.div>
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
