import Icon from '../components/Icon'
import Logo from '../components/Logo'
import { navLinks, site, socials } from '../data/site'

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
      { label: 'Programme', href: '#programme' },
    ],
  },
  {
    title: 'Join in',
    links: [
      { label: 'Get involved', href: '#get-involved' },
      { label: 'Volunteer', href: '#get-involved' },
      { label: 'Apply for a stall', href: '#get-involved' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="grain grain-light relative overflow-hidden bg-navy text-paper">
      <div className="container-editorial relative z-10 pb-20 pt-14 sm:pb-24 sm:pt-16">
        <div className="grid gap-12 border-b border-paper/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-md font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.98] tracking-[-0.04em]">
              Far from home, <span className="italic text-marigold">close at heart.</span>
            </p>
            <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-paper/60">
              A volunteer-run Malaysian diaspora network in the UK — community, culture and a place
              to belong.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-[0.8rem] font-bold text-marigold">{column.title}</p>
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

        <div className="mt-8 flex flex-col gap-6 border-b border-paper/12 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="group inline-flex min-h-8 items-center gap-1.5 text-[0.8rem] font-medium text-paper/65 transition-colors hover:text-marigold"
                  aria-label={`${social.label} — sample profile`}
                >
                  {social.label}
                  <Icon
                    name="arrowUpRight"
                    size={11}
                    strokeWidth={2.1}
                    className="text-paper/55 transition-colors group-hover:text-marigold"
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#top"
            className="inline-flex min-h-6 items-center gap-1.5 text-[0.78rem] font-semibold text-paper/60 transition-colors hover:text-marigold"
          >
            Back to top
            <Icon name="arrowUp" size={12} strokeWidth={2.2} />
          </a>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-[0.68rem] leading-relaxed text-paper/60">
          <p className="max-w-4xl">
            <span className="font-semibold text-paper/80">{site.demoNotice}.</span> Rantau UK, its
            people, venues and events are invented for the {site.hackathon} hackathon. No real
            bookings, accounts or contact details.
          </p>
          <p>© 2027 Rantau UK</p>
        </div>
      </div>
    </footer>
  )
}
