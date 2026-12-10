import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { contact, socials } from '../data/site'

const contactRows = [
  {
    icon: 'mail',
    label: 'General enquiries',
    value: contact.emails[0],
    note: 'Anything and everything',
  },
  {
    icon: 'mail',
    label: 'Festival enquiries',
    value: contact.emails[1],
    note: 'Stalls, volunteering and tickets',
  },
  {
    icon: 'phone',
    label: 'Phone',
    value: contact.phone,
    note: contact.phoneNote,
  },
  {
    icon: 'map',
    label: 'Post',
    value: contact.address,
    note: 'Our fictional front door',
  },
]

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return true
    } catch {
      // Fall through to the legacy path when permission or focus is unavailable.
    }
  }

  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-1000px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  textarea.remove()
  return copied
}

function CopyControl({ label, value, copied, onCopy, dark = false }) {
  const isCopied = copied === label

  return (
    <button
      type="button"
      onClick={() => onCopy(label, value)}
      aria-label={isCopied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[0.75rem] font-bold uppercase tracking-[0.08em] transition-colors ${
        dark
          ? 'border-paper/25 text-paper/70 hover:border-marigold hover:text-marigold'
          : 'border-ink/20 text-ink/65 hover:border-crimson hover:text-crimson'
      }`}
    >
      <Icon name={isCopied ? 'check' : 'copy'} size={13} strokeWidth={2} />
      {isCopied ? 'Copied' : 'Copy'}
    </button>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState('')
  const [feedback, setFeedback] = useState('')
  const timerRef = useRef(null)

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    },
    [],
  )

  const handleCopy = async (label, value) => {
    const success = await copyText(value)
    if (success) {
      setCopied(label)
      setFeedback(`${label} copied to the clipboard.`)
    } else {
      setFeedback('Could not copy automatically — please select the text instead.')
    }

    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setCopied('')
      setFeedback('')
    }, 4000)
  }

  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-sand/55">
      <div
        className="pointer-events-none absolute -right-24 top-10 font-display text-[16rem] leading-none tracking-[-0.08em] text-ink/[0.035] sm:text-[24rem]"
        aria-hidden="true"
      >
        hello
      </div>

      <div className="container-editorial relative z-10">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title={
            <>
              Say hello<span className="text-crimson">.</span>
            </>
          }
          meta="Volunteer-run · UK-wide"
          description="Whether you landed last week or twenty years ago, the door is open. Ask a question, offer a hand, or just tell us where you are."
        />

        <p className="sr-only" role="status" aria-live="polite">
          {feedback}
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-[1.5rem] border border-ink/12 bg-paper-bright p-5 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-ink/12 pb-4">
                  <p className="eyebrow text-crimson">Contact sheet</p>
                  <p className="text-[0.8rem] text-muted">Copy any detail with one tap.</p>
                </div>

                <ul className="divide-y divide-ink/10">
                  {contactRows.map((row) => (
                    <li
                      key={row.label}
                      className="grid grid-cols-[auto_1fr_auto] items-start gap-x-3 py-4 first:pt-5 last:pb-1 sm:gap-x-4"
                    >
                      <span className="row-span-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marigold/25 text-navy">
                        <Icon name={row.icon} size={18} strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.75rem] font-extrabold uppercase tracking-[0.12em] text-muted">
                          {row.label}
                        </p>
                        <p className="mt-1 break-words text-[0.95rem] font-semibold leading-snug text-ink">
                          {row.value}
                        </p>
                        <p className="mt-0.5 text-[0.8rem] text-muted">{row.note}</p>
                      </div>
                      <CopyControl
                        label={row.label}
                        value={row.value}
                        copied={copied}
                        onCopy={handleCopy}
                      />
                    </li>
                  ))}
                </ul>

                <p className="mt-4 flex items-start gap-2 border-t border-ink/10 pt-4 text-[0.8rem] leading-relaxed text-muted">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"
                    aria-hidden="true"
                  />
                  {contact.note} These details are sample data, so nothing is monitored.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-6 rounded-[1.35rem] border border-ink/12 bg-paper p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-marigold">
                    <Icon name="heartHand" size={18} strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="font-display text-[1.2rem] leading-tight tracking-[-0.02em] text-ink">
                      Need support tonight?
                    </p>
                    <p className="mt-1.5 text-[0.88rem] leading-relaxed text-muted">
                      Rantau UK is a demo, not a crisis service. For real help, contact your
                      university welfare team, call NHS 111, or call Samaritans free on{' '}
                      <a href="tel:116123" className="link-underline font-semibold text-crimson">
                        116 123
                      </a>
                      , any hour of the day.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-[1.5rem] bg-navy p-6 text-paper sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-paper/12 pb-4">
                <div>
                  <p className="eyebrow text-marigold">Elsewhere</p>
                  <p className="mt-1 font-display text-[1.5rem] leading-tight tracking-[-0.03em]">
                    Follow the network
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/20 text-marigold">
                  <Icon name="share" size={17} strokeWidth={1.9} />
                </span>
              </div>

              <ul className="divide-y divide-paper/10">
                {socials.map((social) => (
                  <li key={social.label} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-[0.85rem] font-semibold text-paper/85">{social.label}</p>
                      <p className="mt-0.5 truncate font-mono text-[0.8rem] text-paper/60">
                        {social.handle}
                      </p>
                    </div>
                    <CopyControl
                      dark
                      label={`${social.label} handle`}
                      value={social.handle}
                      copied={copied}
                      onCopy={handleCopy}
                    />
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-paper/12 pt-4 text-[0.8rem] leading-relaxed text-paper/65">
                Sample handles for the demo. Copy one to keep the network close.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-10 overflow-hidden rounded-[1.5rem] bg-navy px-6 py-8 text-paper sm:px-9 sm:py-10 lg:mt-14">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow text-marigold">One last thing</p>
                <p className="mt-3 text-balance font-display text-[clamp(1.8rem,3.4vw,2.75rem)] leading-[1.02] tracking-[-0.04em]">
                  You do not have to arrive alone.
                </p>
                <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-paper/70">
                  Join the network, come to the festival, or volunteer for a few hours. Every route
                  starts with a hello.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row lg:shrink-0">
                <Button href="#get-involved" icon="arrowRight" className="w-full sm:w-auto">
                  Join Rantau UK
                </Button>
                <Button
                  href="#festival"
                  variant="outlineLight"
                  icon="ticket"
                  className="w-full sm:w-auto"
                >
                  Festival 2027
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
