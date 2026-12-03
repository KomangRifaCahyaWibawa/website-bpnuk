import { useRef } from 'react'
import HistoryFlightPath from '../components/HistoryFlightPath'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import HistoryArt from '../components/art/HistoryArt'
import { historyMilestones } from '../data/history'

function MilestoneContent({ item, index }) {
  return (
    <>
      <div className="flex items-end gap-4">
        <span className="font-display text-[clamp(2.9rem,6.5vw,4.6rem)] leading-[0.8] tracking-[-0.05em] text-marigold">
          {item.year}
        </span>
        <span className="mb-1 hidden h-px flex-1 bg-paper/15 sm:block" aria-hidden="true" />
        <span className="mb-1.5 shrink-0 text-right font-mono text-[0.58rem] font-medium uppercase leading-tight tracking-[0.14em] text-paper/60">
          {item.note}
        </span>
      </div>
      <h3 className="display-md mt-5 text-balance text-paper">{item.title}</h3>
      <p className="mt-3 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-paper/60">
        {item.description}
      </p>
      <p className="mt-5 flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-paper/55">
        <span className="h-1 w-1 rounded-full bg-crimson" aria-hidden="true" />
        Chapter {String(index + 1).padStart(2, '0')} / {String(historyMilestones.length).padStart(2, '0')}
      </p>
    </>
  )
}

export default function History() {
  const sectionRef = useRef(null)
  const artRefs = useRef([])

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

        <ol className="relative mt-14 border-l border-paper/12 pl-6 sm:pl-8 lg:mt-16 lg:border-l-0 lg:pl-0">
          {historyMilestones.map((item, index) => {
            const artLeft = index % 2 === 0
            return (
              <li
                key={item.year}
                className="relative border-t border-paper/12 py-10 first:border-t-0 first:pt-0 sm:py-12 lg:py-16 lg:first:pt-4"
              >
                <span
                  className="absolute -left-[1.68rem] top-[3.05rem] h-2.5 w-2.5 rounded-full bg-marigold ring-4 ring-navy sm:-left-[2.18rem] lg:hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <Reveal
                    className={`order-1 lg:col-span-6 ${
                      artLeft ? 'lg:order-2 lg:col-start-7' : 'lg:order-1 lg:col-start-1'
                    }`}
                  >
                    <MilestoneContent item={item} index={index} />
                  </Reveal>

                  <Reveal
                    delay={0.08}
                    y={30}
                    className={`order-2 lg:col-span-5 ${
                      artLeft ? 'lg:order-1 lg:col-start-1' : 'lg:order-2 lg:col-start-8'
                    }`}
                  >
                    <div
                      ref={(node) => {
                        artRefs.current[index] = node
                      }}
                      data-history-card={index + 1}
                      className={`group relative overflow-hidden rounded-[1.35rem] border border-paper/15 bg-paper/5 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.8)] ${
                        artLeft ? 'lg:-rotate-[1.1deg]' : 'lg:rotate-[1.1deg]'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.025]">
                        <HistoryArt variant={item.art} alt={item.artAlt} />
                      </div>
                      <span className="absolute left-4 top-4 rounded-full bg-navy/85 px-2.5 py-1 text-[0.56rem] font-extrabold uppercase tracking-[0.16em] text-paper/80 backdrop-blur-sm">
                        {item.year}
                      </span>
                      <span
                        className="absolute bottom-3 right-4 font-display text-[2.6rem] leading-none text-paper/20"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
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
