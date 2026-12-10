import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { formIntents, involvementOptions } from '../data/festival'
import { faqs, testimonials } from '../data/site'

function FaqItem({ faq }) {
  return (
    <details className="group border-b border-ink/12">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="font-display text-[1.2rem] leading-snug tracking-[-0.02em] text-ink sm:text-[1.35rem]">
          {faq.question}
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/65 transition-[transform,border-color,color] duration-300 group-open:rotate-45 group-open:border-crimson group-open:text-crimson">
          <Icon name="plus" size={15} strokeWidth={2} />
        </span>
      </summary>
      <p className="max-w-xl pb-5 pr-10 text-[0.9rem] leading-relaxed text-muted">
        {faq.answer}
      </p>
    </details>
  )
}

export default function GetInvolved({ intent = 'join', onIntent = () => {} }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const successRef = useRef(null)
  const active = formIntents[intent] ?? formIntents.join
  const firstName = form.name.trim().split(/\s+/)[0]

  useEffect(() => {
    if (!submitted) return undefined
    const frame = requestAnimationFrame(() => successRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [submitted])

  const selectIntent = (nextIntent) => {
    onIntent(nextIntent)
    setSubmitted(false)

    if (window.matchMedia('(min-width: 1024px)').matches) return

    const formCard = document.getElementById('join-form')
    if (!formCard) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    formCard.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const resetForm = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="get-involved" className="section-pad relative overflow-hidden bg-paper">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-paper-bright to-transparent"
        aria-hidden="true"
      />
      <div className="container-editorial relative z-10">
        <SectionHeading
          index="06"
          eyebrow="Get involved"
          title={
            <>
              Get involved<span className="text-crimson">.</span>
            </>
          }
          meta="Free · volunteer-run"
          description="Whether you have just landed, have been here for years, or run a society of your own — there is a place for you in the network."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-6 xl:col-span-5">
            <Reveal>
              <p className="eyebrow border-t border-ink/15 pt-3 text-crimson">Choose a path</p>
            </Reveal>

            <div className="mt-4 grid gap-2.5">
              {involvementOptions.map((option, index) => {
                const selected = intent === option.intent
                return (
                  <Reveal key={option.intent} delay={index * 0.04} y={18}>
                    <button
                      type="button"
                      onClick={() => selectIntent(option.intent)}
                      aria-pressed={selected}
                      className={`group flex w-full items-start gap-4 rounded-[1.15rem] border p-4 text-left transition-[border-color,background-color,box-shadow,transform] duration-300 sm:p-5 ${
                        selected
                          ? 'border-navy bg-paper-bright shadow-[0_18px_40px_-32px_rgba(11,16,51,0.5)]'
                          : 'border-ink/12 bg-paper hover:-translate-y-0.5 hover:border-ink/30 hover:bg-paper-bright/60'
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                          selected
                            ? 'bg-navy text-marigold'
                            : 'bg-marigold/25 text-navy group-hover:bg-marigold'
                        }`}
                      >
                        <Icon name={option.icon} size={19} strokeWidth={1.8} />
                      </span>
                      <span className="flex-1">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <span className="font-display text-[1.3rem] leading-tight tracking-[-0.03em] text-ink">
                            {option.title}
                          </span>
                          <span className="font-mono text-[0.75rem] font-bold tracking-[0.12em] text-muted">
                            0{index + 1}
                          </span>
                        </span>
                        <span className="mt-1.5 block text-[0.88rem] leading-relaxed text-muted">
                          {option.description}
                        </span>
                        <span
                          className={`mt-3 inline-flex items-center gap-1.5 text-[0.75rem] font-extrabold uppercase tracking-[0.1em] ${
                            selected ? 'text-crimson' : 'text-ink/65 group-hover:text-crimson'
                          }`}
                        >
                          {selected ? 'Selected — tell us more' : option.cta}
                          <Icon name="arrowRight" size={12} strokeWidth={2.2} />
                        </span>
                      </span>
                    </button>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-4 flex items-start gap-2 text-[0.8rem] leading-relaxed text-muted">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"
                  aria-hidden="true"
                />
                Every option is free. There is no membership fee, no commitment and no real data
                collection.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-6 xl:col-span-7">
            <div
              id="join-form"
              className="rounded-[1.5rem] border border-ink/12 bg-paper-bright p-5 shadow-[0_30px_70px_-55px_rgba(11,16,51,0.55)] sm:p-7 lg:sticky lg:top-28"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/12 pb-4">
                <div>
                  <h3 className="font-display text-[1.65rem] leading-tight tracking-[-0.035em] text-ink">
                    {active.label}
                  </h3>
                  <p className="mt-1.5 max-w-md text-[0.84rem] leading-relaxed text-muted">
                    {active.description}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marigold text-navy">
                  <Icon name="send" size={17} strokeWidth={1.9} />
                </span>
              </div>

              {submitted ? (
                <div className="py-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-marigold text-navy">
                    <Icon name="check" size={22} strokeWidth={2.4} />
                  </span>
                  <h4
                    ref={successRef}
                    tabIndex={-1}
                    className="mt-4 font-display text-[1.65rem] leading-tight tracking-[-0.03em] text-ink focus:outline-none"
                  >
                    {firstName ? `Thanks, ${firstName}.` : 'Thanks — preview ready.'}
                  </h4>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                    This is a front-end preview. Nothing was sent, stored or shared — here is what
                    a real request would look like.
                  </p>

                  <dl className="mt-4 grid gap-2 rounded-xl border border-ink/12 bg-paper p-4 text-[0.85rem]">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">Path</dt>
                      <dd className="text-right font-semibold text-ink">{active.label}</dd>
                    </div>
                    {form.name.trim() ? (
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-muted">Name</dt>
                        <dd className="text-right font-semibold text-ink">{form.name.trim()}</dd>
                      </div>
                    ) : null}
                    {form.email.trim() ? (
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="shrink-0 text-muted">Email</dt>
                        <dd className="min-w-0 break-all text-right font-semibold text-ink">
                          {form.email.trim()}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Button variant="dark" icon="arrowRight" onClick={resetForm}>
                      Start again
                    </Button>
                    <Button href="#contact" variant="outlineDark" icon="mail">
                      Contact details
                    </Button>
                  </div>
                </div>
              ) : (
                <form className="mt-5 grid gap-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="join-name"
                        className="text-[0.75rem] font-extrabold uppercase tracking-[0.12em] text-ink"
                      >
                        Name <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="join-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="off"
                        value={form.name}
                        onChange={updateField}
                        placeholder="Fictional name is fine"
                        className="field mt-1.5"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="join-email"
                        className="text-[0.75rem] font-extrabold uppercase tracking-[0.12em] text-ink"
                      >
                        Email <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="join-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="off"
                        value={form.email}
                        onChange={updateField}
                        placeholder="you@example.com"
                        className="field mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="join-message"
                      className="text-[0.75rem] font-extrabold uppercase tracking-[0.12em] text-ink"
                    >
                      {active.messageLabel}
                    </label>
                    <textarea
                      id="join-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={updateField}
                      placeholder={active.messagePlaceholder}
                      className="field mt-1.5 resize-y"
                    />
                  </div>

                  <div className="rounded-xl border border-marigold/40 bg-marigold/15 p-3">
                    <p className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-ink/75">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"
                        aria-hidden="true"
                      />
                      Use fictional details only. This preview never sends or stores anything.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="max-w-[15rem] text-[0.75rem] leading-relaxed text-muted">
                      Nothing leaves your browser.
                    </p>
                    <Button type="submit" icon="send" className="shrink-0">
                      Preview message
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/15 pt-3">
              <span className="eyebrow text-crimson">Questions</span>
              <span className="hidden h-px flex-1 bg-ink/10 sm:block" aria-hidden="true" />
              <span className="eyebrow text-muted">Before you ask</span>
            </div>
          </Reveal>

          <div className="mt-4 grid gap-x-10 lg:grid-cols-2 lg:items-start">
            <div>
              {faqs.slice(0, 3).map((faq, index) => (
                <Reveal key={faq.question} delay={index * 0.03}>
                  <FaqItem faq={faq} />
                </Reveal>
              ))}
            </div>
            <div>
              {faqs.slice(3).map((faq, index) => (
                <Reveal key={faq.question} delay={(index + 1) * 0.03}>
                  <FaqItem faq={faq} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/15 pt-3">
              <span className="eyebrow text-crimson">Voices</span>
              <span className="hidden h-px flex-1 bg-ink/10 sm:block" aria-hidden="true" />
              <span className="eyebrow text-muted">Two members, two reasons</span>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.06}>
                <figure
                  className={`flex h-full flex-col rounded-[1.35rem] p-6 sm:p-7 ${
                    index === 0 ? 'bg-marigold text-navy' : 'bg-navy text-paper'
                  }`}
                >
                  <Icon
                    name="quote"
                    size={22}
                    strokeWidth={1.8}
                    className={index === 0 ? 'text-crimson' : 'text-marigold'}
                  />
                  <blockquote className="mt-4 flex-1">
                    <p className="font-display text-[1.35rem] leading-[1.28] tracking-[-0.025em] sm:text-[1.5rem]">
                      “{testimonial.quote}”
                    </p>
                  </blockquote>
                  <figcaption
                    className={`mt-6 flex items-center gap-3 border-t pt-4 ${
                      index === 0 ? 'border-navy/15' : 'border-paper/15'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-sm ${
                        index === 0 ? 'bg-navy text-marigold' : 'bg-marigold text-navy'
                      }`}
                      aria-hidden="true"
                    >
                      {testimonial.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-[0.85rem] font-bold">{testimonial.name}</span>
                      <span
                        className={`block text-[0.75rem] ${
                          index === 0 ? 'text-navy/80' : 'text-paper/70'
                        }`}
                      >
                        {testimonial.detail}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[0.75rem] leading-relaxed text-muted">
          Voices and stories are fictional, written for the WEB &apos;26 demo.
        </p>
      </div>
    </section>
  )
}
