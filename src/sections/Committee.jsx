import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Portrait from '../components/art/Portrait'
import { committee, committeeIntro, committeeTerm } from '../data/committee'

function MemberCard({ member, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(member.id)}
      className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-ink/12 bg-paper text-left transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_24px_46px_-32px_rgba(11,16,51,0.55)]"
      aria-label={`Read profile: ${member.name}, ${member.role}`}
    >
      <span className="relative block aspect-[5/4] w-full overflow-hidden bg-sand">
        <Portrait
          person={member}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <span
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy/35 to-transparent"
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-1 flex-col p-4">
        <span className="text-[0.57rem] font-extrabold uppercase leading-snug tracking-[0.13em] text-crimson">
          {member.role}
        </span>
        <span className="mt-1.5 font-display text-[1.3rem] leading-[1.05] tracking-[-0.03em] text-ink">
          {member.name}
        </span>
        <span className="mt-1.5 text-[0.7rem] leading-relaxed text-muted">
          {member.from} → {member.based}
        </span>
        <span className="mt-auto flex items-center gap-1.5 pt-4 text-[0.58rem] font-extrabold uppercase tracking-[0.13em] text-ink/65 transition-colors group-hover:text-crimson">
          Read profile
          <Icon name="arrowUpRight" size={12} strokeWidth={2.2} />
        </span>
      </span>
    </button>
  )
}

export default function Committee() {
  const [activeId, setActiveId] = useState(null)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const active = committee.find((member) => member.id === activeId)
  const featured = committee.find((member) => member.featured) ?? committee[0]
  const members = committee.filter((member) => member.id !== featured.id)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (active && !dialog.open) {
      dialog.showModal()
      closeButtonRef.current?.focus()
    } else if (!active && dialog.open) {
      dialog.close()
    }
  }, [active])

  useEffect(() => {
    if (!activeId) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [activeId])

  const closeDialog = () => {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    setActiveId(null)
  }

  const handleBackdrop = (event) => {
    if (event.target === event.currentTarget) closeDialog()
  }

  return (
    <section id="committee" className="section-pad relative overflow-hidden bg-paper">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-paper-bright to-transparent"
        aria-hidden="true"
      />

      <div className="container-editorial relative z-10">
        <SectionHeading
          index="04"
          eyebrow="Committee"
          title={
            <>
              The {committeeTerm} committee<span className="text-crimson">.</span>
            </>
          }
          meta={`Term ${committeeTerm}`}
          description={committeeIntro}
        />

        <Reveal className="mt-12">
          <div className="grid overflow-hidden rounded-[1.75rem] border border-ink/12 bg-paper-bright shadow-[0_30px_70px_-50px_rgba(11,16,51,0.45)] sm:grid-cols-12">
            <div className="relative min-h-[20rem] overflow-hidden sm:col-span-5 sm:min-h-[26rem] lg:min-h-[30rem]">
              <Portrait person={featured} className="absolute inset-0 h-full w-full" />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-marigold px-3 py-1.5 text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-navy">
                <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
                Featured · {featured.role}
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-xl bg-navy/85 px-4 py-3 text-paper backdrop-blur-sm">
                <p className="text-[0.56rem] font-extrabold uppercase tracking-[0.16em] text-marigold">
                  Every one of us was new here once
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <p className="eyebrow text-crimson">{featured.role}</p>
                  <span className="h-px w-8 bg-ink/15" aria-hidden="true" />
                  <p className="eyebrow text-muted">
                    {featured.from} → {featured.based}
                  </p>
                </div>
                <h3 className="display-lg mt-4 text-balance text-ink">{featured.name}</h3>
                <p className="mt-4 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-muted">
                  {featured.bio}
                </p>
                <blockquote className="mt-6 border-l-2 border-marigold pl-4">
                  <p className="font-display text-[1.35rem] italic leading-snug tracking-[-0.02em] text-ink">
                    “{featured.quote}”
                  </p>
                </blockquote>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  variant="dark"
                  icon="arrowUpRight"
                  onClick={() => setActiveId(featured.id)}
                >
                  Read full profile
                </Button>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
                  Fictional member · original portrait
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member, index) => (
            <Reveal key={member.id} delay={(index % 4) * 0.04} className="h-full">
              <MemberCard member={member} onOpen={setActiveId} />
            </Reveal>
          ))}

          <Reveal delay={0.12} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[1.25rem] bg-navy p-5 text-paper">
              <div>
                <p className="eyebrow text-marigold">Next term</p>
                <p className="mt-3 font-display text-[1.65rem] leading-[1.05] tracking-[-0.03em]">
                  Could this be you?
                </p>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-paper/60">
                  Every role is elected by member associations and every role is unpaid. The next
                  term begins in 2027.
                </p>
              </div>
              <a href="#get-involved" className="link-underline mt-6 text-sm text-marigold">
                Get involved
                <Icon name="arrowUpRight" size={14} strokeWidth={2.2} />
              </a>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 flex items-start gap-2 text-[0.68rem] leading-relaxed text-muted">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
          All committee members are fictional. Portraits are original illustrations created for
          this fictional committee — no real people are depicted.
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="modal-dialog"
        aria-labelledby="committee-dialog-title"
        onClick={handleBackdrop}
        onClose={() => setActiveId(null)}
      >
        {active ? (
          <div className="modal-shell max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[1.5rem] bg-paper-bright">
            <div className="grid sm:grid-cols-[0.85fr_1.15fr]">
              <div className="relative min-h-[15rem] overflow-hidden bg-sand sm:min-h-[30rem]">
                <Portrait person={active} className="absolute inset-0 h-full w-full" />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <p className="eyebrow text-crimson">Committee {committeeTerm}</p>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeDialog}
                    className="icon-button -mr-1 -mt-1 border border-ink/15 text-ink hover:bg-ink/5"
                    aria-label="Close profile"
                  >
                    <Icon name="close" size={19} strokeWidth={1.8} />
                  </button>
                </div>

                <h3
                  id="committee-dialog-title"
                  className="display-md mt-5 text-balance text-ink"
                >
                  {active.name}
                </h3>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.12em] text-crimson">
                  {active.role}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-ink/12 py-4">
                  <div>
                    <dt className="eyebrow text-muted">From</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{active.from}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-muted">Based in</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{active.based}</dd>
                  </div>
                </dl>

                <p className="mt-5 text-[0.94rem] leading-relaxed text-muted">{active.bio}</p>

                <blockquote className="mt-6 rounded-xl bg-marigold/25 p-4">
                  <Icon name="quote" size={18} className="text-crimson" strokeWidth={1.8} />
                  <p className="mt-2 font-display text-[1.2rem] italic leading-snug text-ink">
                    “{active.quote}”
                  </p>
                </blockquote>

                <p className="mt-5 text-[0.65rem] leading-relaxed text-muted">
                  Fictional committee member created for the WEB &apos;26 hackathon. This portrait
                  is an original illustration.
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  )
}
