import { useState } from 'react'
import Counter from '../components/Counter'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ChapterNetwork from '../components/art/ChapterNetwork'
import { committee } from '../data/committee'
import { aboutStats, chapters, site } from '../data/site'

export default function About() {
  const [activeChapter, setActiveChapter] = useState(0)
  const selectedChapter = chapters[activeChapter] ?? chapters[0]
  const chapterMembers = committee.filter((member) =>
    selectedChapter.committeeIds.includes(member.id),
  )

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
                      className="rounded-full border border-ink/15 bg-paper-bright px-3 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-ink/75"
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
                    <dd className="mt-1 font-semibold">{site.founded}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-paper/60">Based in</dt>
                    <dd className="mt-1 leading-snug">{site.based}</dd>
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
                  <span className="text-[0.75rem] font-extrabold uppercase tracking-[0.13em]">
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
                }`}
              >
                <dt className="order-2 mt-3 max-w-[9rem] text-[0.75rem] font-bold uppercase leading-snug tracking-[0.12em] text-muted">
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
        <p className="mt-3 text-right text-[0.75rem] uppercase tracking-[0.12em] text-muted">
          Figures from the 2026 network census
        </p>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-crimson">Chapters</p>
              <h3 className="display-md mt-3 text-balance">Seven places we call home.</h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
                Campus societies and regional associations, linked into one UK-wide network.
                Choose a chapter to see who is based there — the diagram is a network, not a map.
              </p>
              <ChapterNetwork
                activeIndex={activeChapter}
                className="mt-6 w-full max-w-[27rem]"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <ul className="grid sm:grid-cols-2 sm:gap-x-8">
                {chapters.map((chapter, index) => {
                  const selected = activeChapter === index
                  return (
                    <li key={chapter.name}>
                      <button
                        type="button"
                        onClick={() => setActiveChapter(index)}
                        aria-pressed={selected}
                        className={`group flex min-h-14 w-full items-center justify-between gap-4 border-b border-ink/12 px-2 py-3 text-left transition-colors ${
                          selected ? 'bg-marigold/15' : 'hover:bg-ink/[0.03]'
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[0.75rem] font-bold tracking-[0.12em] text-crimson">
                            0{index + 1}
                          </span>
                          <span
                            className={`font-display text-[1.35rem] leading-none tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1 ${
                              selected ? 'text-crimson' : 'text-ink'
                            }`}
                          >
                            {chapter.name}
                          </span>
                        </span>
                        <span className="shrink-0 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-muted">
                          {chapter.city}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div
                aria-live="polite"
                className="mt-5 rounded-[1.1rem] border border-ink/12 bg-paper-bright p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="eyebrow text-crimson">Based in {selectedChapter.city}</p>
                  <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-muted">
                    {selectedChapter.name}
                  </p>
                </div>
                <ul className="mt-3 grid gap-2">
                  {chapterMembers.map((member) => (
                    <li key={member.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-display text-[1.15rem] leading-tight tracking-[-0.02em] text-ink">
                        {member.name}
                      </span>
                      <span className="text-[0.8rem] text-muted">{member.role}</span>
                    </li>
                  ))}
                </ul>
                <a href="#committee" className="link-underline mt-4 text-[0.8rem] text-crimson">
                  Meet the full committee
                </a>
              </div>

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
