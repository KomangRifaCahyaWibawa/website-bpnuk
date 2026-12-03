import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { commitments, values } from '../data/site'

const commitmentIconMotion = {
  network: 'group-hover/card:scale-110',
  heart: 'group-hover/card:scale-[1.15]',
  kite: 'group-hover/card:rotate-12',
  seedling: 'group-hover/card:-translate-y-0.5 group-hover/card:scale-110',
}

function WauMotif({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 240"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M100 6 186 96 150 196 100 232 50 196 14 96Z" />
      <path d="M100 44 158 104 132 178 100 198 68 178 42 104Z" />
      <path d="M100 82 130 110 116 152 100 166 84 152 70 110Z" />
      <circle cx="100" cy="116" r="5" />
      <path d="M100 232c10 22-6 32 6 52m0-52c-10 22 6 32-4 52" strokeLinecap="round" />
    </svg>
  )
}

export default function VisionMission() {
  return (
    <section id="vision" className="dot-grid section-pad relative overflow-hidden bg-paper">
      <div className="container-editorial relative z-10">
        <SectionHeading
          index="03"
          eyebrow="What guides us"
          title="Vision & Mission"
          meta="Muhibbah · Gotong-royong · Hormat"
          description="Two statements, three values and four promises. They are the reason a mailing list became a network — and the test we apply to every decision."
        />

        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          <Reveal className="lg:col-span-7">
            <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-marigold p-7 text-navy sm:p-10 lg:p-12">
              <WauMotif className="pointer-events-none absolute -right-8 -top-10 h-64 w-52 text-navy opacity-[0.09]" />
              <div className="relative flex items-center justify-between gap-4">
                <p className="eyebrow">Vision</p>
                <span className="h-px flex-1 bg-navy/20" aria-hidden="true" />
                <span className="eyebrow text-navy/75">01 / 02</span>
              </div>
              <p className="relative mt-8 max-w-[46rem] text-balance font-display text-[clamp(1.95rem,3.9vw,3.65rem)] leading-[1.03] tracking-[-0.04em]">
                A Britain where{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 italic">every Malaysian</span>
                  <span
                    className="absolute inset-x-0 bottom-[0.08em] z-0 h-[0.24em] bg-paper/55"
                    aria-hidden="true"
                  />
                </span>{' '}
                feels at home, and every home has a{' '}
                <span className="italic text-crimson">little Malaysia</span> in it.
              </p>
              <div className="relative mt-auto flex items-center gap-3 pt-9">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/20">
                  <Icon name="kite" size={17} strokeWidth={1.8} />
                </span>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.13em] text-navy/80">
                  Far from home, close at heart
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-navy p-7 text-paper sm:p-10 lg:translate-y-6 lg:p-12">
              <div
                className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 rounded-full border border-marigold/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-4 right-6 h-40 w-40 rounded-full border border-paper/10"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-4">
                <p className="eyebrow text-marigold">Mission</p>
                <span className="h-px flex-1 bg-paper/15" aria-hidden="true" />
                <span className="eyebrow text-paper/60">02 / 02</span>
              </div>
              <p className="relative mt-8 text-balance font-display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.1] tracking-[-0.035em]">
                To <span className="text-marigold">connect</span>, <span className="text-marigold">support</span>{' '}
                and <span className="text-marigold">celebrate</span> Malaysians across the UK, so{' '}
                <span className="italic text-paper">no one has to find their way alone.</span>
              </p>
              <p className="relative mt-auto border-t border-paper/12 pt-5 text-sm leading-relaxed text-paper/60">
                Three verbs. One promise. Every chapter, every volunteer and every festival is
                measured against them.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-24">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/15 pt-3">
              <span className="eyebrow text-crimson">How we work</span>
              <span className="hidden h-px flex-1 bg-ink/10 sm:block" aria-hidden="true" />
              <span className="eyebrow text-muted">Three values, borrowed from home</span>
            </div>
          </Reveal>

          <div className="group/values mt-6 grid gap-5 sm:grid-cols-3 lg:gap-6">
            {values.map((value, index) => (
              <Reveal key={value.word} delay={index * 0.07} className="h-full">
                <article className="group/card relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/15 bg-white/80 p-7 shadow-[0_1px_0_rgba(16,20,46,0.04)] transition-all duration-300 ease-out group-hover/values:opacity-60 hover:-translate-y-1.5 hover:opacity-100! hover:shadow-[6px_6px_0px_#0E1528] sm:p-8">
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-ink/10"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-crimson to-marigold transition-transform duration-500 ease-out group-hover/card:scale-x-100"
                    aria-hidden="true"
                  />

                  <WauMotif className="pointer-events-none absolute -bottom-14 -right-10 h-52 w-40 origin-center text-navy opacity-[0.04] transition-transform duration-500 ease-out group-hover/card:rotate-6 group-hover/card:scale-105" />

                  <div className="relative flex items-center justify-between gap-4">
                    <span className="eyebrow text-crimson/80">Value</span>
                    <span
                      className="font-mono text-[0.62rem] font-bold tracking-[0.14em] text-muted transition-all duration-300 ease-out group-hover/card:-translate-y-0.5 group-hover/card:text-crimson"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="relative mt-8 text-balance font-display text-[clamp(1.65rem,2.6vw,2.25rem)] italic leading-[0.95] tracking-[-0.035em] text-ink">
                    {value.word}
                  </h3>
                  <p className="relative mt-3 max-w-[18rem] text-[0.92rem] leading-relaxed text-muted">
                    {value.meaning}
                  </p>

                  <div className="relative mt-auto flex items-center gap-3 pt-8" aria-hidden="true">
                    <span className="h-px flex-1 bg-ink/10" />
                    <Icon
                      name="kite"
                      size={15}
                      strokeWidth={1.6}
                      className="text-crimson/50 transition-transform duration-300 ease-out group-hover/card:rotate-6 group-hover/card:scale-110"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/15 pt-3">
              <span className="eyebrow text-crimson">Our commitments</span>
              <span className="hidden h-px flex-1 bg-ink/10 sm:block" aria-hidden="true" />
              <span className="eyebrow text-muted">Four things we promise</span>
            </div>
          </Reveal>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07} className="h-full">
                <article className="group/card flex h-full flex-col rounded-xl border border-ink/15 bg-white/70 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0E1528] hover:bg-[#0E1528]">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-crimson/10 text-crimson transition-colors duration-300 ease-out group-hover/card:bg-amber-400/15 group-hover/card:text-amber-400">
                      <Icon
                        name={item.icon}
                        size={20}
                        strokeWidth={1.7}
                        className={`transition-transform duration-300 ease-out ${commitmentIconMotion[item.icon] ?? ''}`}
                      />
                    </span>
                    <span
                      className="font-mono text-[0.58rem] font-bold tracking-[0.14em] text-muted transition-colors duration-300 ease-out group-hover/card:text-amber-400"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[1.55rem] leading-none tracking-[-0.03em] text-ink transition-colors duration-300 ease-out group-hover/card:text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.86rem] leading-relaxed text-muted transition-colors duration-300 ease-out group-hover/card:text-paper/75">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
