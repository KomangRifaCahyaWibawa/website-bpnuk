import Icon from '../components/Icon'
import Logo from '../components/Logo'
import { contact, navLinks, site, socials } from '../data/site'

const footerColumns = [
  {
    title: 'Explore',
    links: navLinks.slice(0, 4),
  },
  {
    title: 'Festival',
    links: [
      { label: 'Festival 2027', href: '#festival' },
      { label: 'Tickets', href: '#tickets' },
      { label: 'Programme', href: '#festival' },
    ],
  },
  {
    title: 'Join in',
    links: [
      { label: 'Get involved', href: '#join' },
      { label: 'Volunteer', href: '#join' },
      { label: 'Apply for a stall', href: '#join' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="grain grain-light relative overflow-hidden bg-navy text-paper">
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-[30rem] w-[30rem] rounded-full border border-marigold/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-[22rem] w-[22rem] rounded-full border border-crimson/20"
        aria-hidden="true"
      />

      <div className="container-editorial relative z-10 pb-20 pt-14 sm:pb-24 sm:pt-16">
        <div className="grid gap-10 border-b border-paper/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Logo tone="light" />
            <p className="mt-6 max-w-md font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.98] tracking-[-0.04em]">
              Far from home, <span className="italic text-marigold">close at heart.</span>
            </p>
            <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-paper/55">
              A fictional Malaysian diaspora network in the UK. Community, culture and a place to
              belong — invented for the {site.hackathon} hackathon.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#join" className="btn btn-primary">
                Get involved
                <Icon name="arrowUpRight" size={15} strokeWidth={2.1} />
              </a>
              <a href="#festival" className="btn btn-outline-light">
                Festival 2027
                <Icon name="arrowUpRight" size={15} strokeWidth={2.1} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="eyebrow text-marigold/80">{column.title}</p>
                <ul className="mt-3.5 grid gap-2">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <a
                        href={link.href}
                        className="inline-flex min-h-6 items-center text-[0.82rem] font-medium text-paper/65 transition-colors hover:text-marigold"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-b border-paper/12 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-start gap-3 rounded-[1.15rem] border border-marigold/25 bg-marigold/[0.07] p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-marigold text-navy">
                <Icon name="spark" size={17} strokeWidth={1.9} />
              </span>
              <div>
                <p className="text-[0.7rem] font-extrabold tracking-[0.01em] text-marigold">
                  {site.demoNotice}
                </p>
                <p className="mt-1.5 max-w-xl text-[0.74rem] leading-relaxed text-paper/60">
                  Rantau UK, its people, history, statistics, venues and events are entirely
                  invented. This site is a front-end prototype with no backend, no database and no
                  real bookings.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow text-paper/60">Demo social accounts</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    className="group flex min-h-8 items-center justify-between gap-2 border-b border-paper/10 py-1.5"
                    aria-label={`${social.label} demo link (no real account)`}
                  >
                    <span className="text-[0.72rem] font-semibold text-paper/60 transition-colors group-hover:text-marigold">
                      {social.label}
                    </span>
                    <Icon
                      name="arrowUpRight"
                      size={11}
                      strokeWidth={2.1}
                      className="text-paper/50 transition-colors group-hover:text-marigold"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.66rem] leading-relaxed text-paper/55">
              All links use # and point nowhere. The handles are fictional.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 text-[0.72rem] leading-relaxed text-paper/55 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-2xl">
            © 2027 Rantau UK — a fictional organisation created for the WEB &apos;26 hackathon.
            Demo content only.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2">
            <span>{contact.phone} (sample)</span>
            <a
              href="#top"
              className="inline-flex min-h-6 items-center gap-1.5 font-bold text-paper/55 transition-colors hover:text-marigold"
            >
              Back to top
              <Icon name="arrowUp" size={12} strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
