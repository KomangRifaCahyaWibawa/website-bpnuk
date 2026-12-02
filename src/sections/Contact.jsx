import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { contact, socials } from '../data/site'

const contactRows = [
  {
    icon: 'mail',
    label: 'General enquiries',
    value: contact.emails[0],
    note: 'Sample email address',
  },
  {
    icon: 'mail',
    label: 'Festival enquiries',
    value: contact.emails[1],
    note: 'Sample email address',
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
    note: 'Sample address',
  },
]

export default function Contact() {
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
          meta="All details fictional"
          description="Questions about the network, the festival or a new chapter? All contact details below are invented sample data — there is no inbox, phone line or office behind them."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-[1.5rem] border border-ink/12 bg-paper-bright p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-4">
                  <p className="eyebrow text-crimson">Contact sheet</p>
                  <span className="rounded-full border border-crimson/30 bg-crimson/5 px-2.5 py-1 text-[0.55rem] font-extrabold uppercase tracking-[0.13em] text-crimson">
                    Demo data only
                  </span>
                </div>

                <ul className="divide-y divide-ink/10">
                  {contactRows.map((row) => (
                    <li
                      key={row.label}
                      className="grid grid-cols-[auto_1fr] items-start gap-x-4 py-4 first:pt-5 last:pb-1"
                    >
                      <span className="row-span-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marigold/25 text-navy">
                        <Icon name={row.icon} size={18} strokeWidth={1.8} />
                      </span>
                      <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.13em] text-muted">
                        {row.label}
                      </p>
                      <p className="mt-1 break-words text-[0.92rem] font-semibold leading-snug text-ink">
                        {row.value}
                      </p>
                      <p className="mt-0.5 text-[0.68rem] text-muted">{row.note}</p>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 flex items-start gap-2 border-t border-ink/10 pt-4 text-[0.68rem] leading-relaxed text-muted">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"
                    aria-hidden="true"
                  />
                  {contact.note}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-6 rounded-[1.35rem] border border-ink/12 bg-paper p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-marigold">
                    <Icon name="heartHand" size={17} strokeWidth={1.8} />
                  </span>
                  <p className="text-[0.82rem] leading-relaxed text-muted">
                    <span className="font-bold text-ink">In a hurry?</span> The wellbeing helpline
                    is a fictional service for this demo. If you need real support in the UK,
                    please contact a real organisation or emergency service.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-[1.5rem] bg-navy p-6 text-paper sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-paper/12 pb-4">
                <div>
                  <p className="eyebrow text-marigold">Social</p>
                  <p className="mt-1 font-display text-[1.5rem] leading-none tracking-[-0.03em]">
                    Find us elsewhere
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-marigold">
                  <Icon name="arrowUpRight" size={17} strokeWidth={1.9} />
                </span>
              </div>

              <ul className="divide-y divide-paper/10">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href="#"
                      onClick={(event) => event.preventDefault()}
                      className="group flex items-center justify-between gap-4 py-3.5"
                      aria-label={`${social.label} demo link (no real account)`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-[0.82rem] font-semibold text-paper/80 transition-colors group-hover:text-marigold">
                          {social.label}
                        </span>
                        <span className="text-[0.72rem] text-paper/55">{social.handle}</span>
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-paper/15 text-paper/60 transition-[border-color,color,transform] group-hover:-translate-y-0.5 group-hover:border-marigold/50 group-hover:text-marigold">
                        <Icon name="arrowUpRight" size={13} strokeWidth={2} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-paper/12 pt-4 text-[0.7rem] leading-relaxed text-paper/55">
                All social links are demo placeholders and use <code className="text-marigold">#</code>.
                They do not lead to real accounts.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-[1.15rem] border border-dashed border-ink/25 bg-paper/60 px-4 py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-crimson/10 text-crimson">
                <Icon name="kite" size={16} strokeWidth={1.8} />
              </span>
              <p className="text-[0.66rem] leading-relaxed text-muted">
                Rantau UK is a fictional organisation. Nothing on this page is a real contact
                route.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
