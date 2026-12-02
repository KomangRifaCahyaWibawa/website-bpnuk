import Counter from '../components/Counter'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ChapterNetwork from '../components/art/ChapterNetwork'
import { aboutStats, chapters, site } from '../data/site'

function statText(stat) {
  if (stat.display) return stat.display
  const formatted = stat.separator
    ? new Intl.NumberFormat('en-GB').format(stat.value)
    : stat.value
  return `${formatted}${stat.suffix ?? ''}`
}

export default function About() {
  return (
    <section id="about" className="section-pad bg-paper">
      <div className="container-editorial">
        <SectionHeading
          index="01"
          eyebrow="The network"
          title="About Rantau UK"
          description={site.description}
          meta="1998 — today"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="display-md text-balance">
                A network built on a simple promise:{' '}
                <span className="italic text-crimson">nobody has to find their way alone.</span>
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-muted">
                {site.longDescription}
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-7 flex flex-wrap gap-2">
                {['Founded 1998', 'London & across the UK', 'Volunteer-run', 'Everyone welcome'].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/15 bg-paper-bright px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-ink/70"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <Reveal className="h-full" delay={0.06}>
              <div className="flex h-full flex-col rounded-[1.5rem] bg-navy p-6 text-paper sm:p-7">
                <p className="eyebrow text-marigold">The network</p>
                <p className="mt-4 font-display text-[2.15rem] leading-none tracking-[-0.04em]">
                  Rantau UK
                </p>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">
                  {site.fullName}
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="eyebrow text-paper/60">Founded</dt>
                    <dd className="mt-1 font-semibold">1998</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-paper/60">Based in</dt>
                    <dd className="mt-1 leading-snug">London, with chapters across the UK</dd>
                  </div>
                </dl>
                <p className="mt-auto border-t border-paper/10 pt-5 font-display text-xl italic text-marigold">
                  {site.tagline}
                </p>
              </div>
            </Reveal>

            <Reveal className="h-full" delay={0.12}>
              <div className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-marigold p-6 text-navy sm:p-7">
                <span
                  className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-navy/15"
                  aria-hidden="true"
                />
                <p className="eyebrow">Merantau</p>
                <p className="mt-4 font-display text-[1.7rem] leading-[1.1] tracking-[-0.03em]">
                  To leave home to find your way in the world.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-navy/72">{site.meaning}</p>
                <div className="mt-auto flex items-center gap-2 pt-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
                  <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.15em]">
                    Anak rantau
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 border-y border-ink/15">
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {aboutStats.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={index * 0.05}
                className={`flex flex-col border-ink/10 px-1 py-8 sm:px-5 ${
                  index % 2 === 1 ? 'border-l' : ''
                } ${index > 1 ? 'sm:border-l' : ''} ${
                  index === 2 ? 'sm:border-l-0 lg:border-l' : ''
                } ${index !== 0 ? 'sm:border-t-0' : ''}`}
              >
                <dt className="order-2 mt-3 max-w-[9rem] text-[0.68rem] font-bold uppercase leading-snug tracking-[0.12em] text-muted">
                  {stat.label}
                </dt>
                <dd className="order-1 font-display text-[clamp(2.5rem,4.6vw,3.7rem)] leading-[0.9] tracking-[-0.05em] text-ink">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    separator={stat.separator}
                    animate={stat.animate !== false}
                  />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <p className="mt-3 text-right text-[0.66rem] uppercase tracking-[0.12em] text-muted">
          All figures are fictional demo content
        </p>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-crimson">Chapters</p>
              <h3 className="display-md mt-3 text-balance">Seven places we call home.</h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
                Campus societies and regional associations, linked into one UK-wide network.
                The diagram is a network, not a map.
              </p>
              <ChapterNetwork className="mt-6 w-full max-w-[27rem]" />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <ul className="grid sm:grid-cols-2 sm:gap-x-8">
                {chapters.map((chapter, index) => (
                  <li
                    key={chapter}
                    className="group flex items-center justify-between gap-4 border-b border-ink/12 py-4"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[0.62rem] font-bold tracking-[0.12em] text-crimson">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[1.4rem] leading-none tracking-[-0.03em] text-ink transition-transform duration-300 group-hover:translate-x-1">
                        {chapter}
                      </span>
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-ink/20 transition-colors group-hover:bg-marigold" aria-hidden="true" />
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm italic text-muted">
                From Aberdeen to Plymouth — and everywhere in between.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
