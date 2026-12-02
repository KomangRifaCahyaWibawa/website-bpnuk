import { useState } from 'react'
import Button from '../components/Button'
import Counter from '../components/Counter'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import FestivalArt from '../components/art/FestivalArt'
import VenuePlan from '../components/art/VenuePlan'
import {
  festival,
  festivalHighlights,
  festivalStats,
  programme,
  tickets,
} from '../data/festival'

const dayKeys = ['saturday', 'sunday']

function Programme() {
  const [day, setDay] = useState('saturday')

  const moveTab = (nextDay) => {
    setDay(nextDay)
    requestAnimationFrame(() => document.getElementById(`tab-${nextDay}`)?.focus())
  }

  const handleKeyDown = (event) => {
    const index = dayKeys.indexOf(day)
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      moveTab(dayKeys[(index + 1) % dayKeys.length])
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      moveTab(dayKeys[(index - 1 + dayKeys.length) % dayKeys.length])
    } else if (event.key === 'Home') {
      event.preventDefault()
      moveTab(dayKeys[0])
    } else if (event.key === 'End') {
      event.preventDefault()
      moveTab(dayKeys[dayKeys.length - 1])
    }
  }

  return (
    <div className="overflow-hidden rounded-[1.5rem] bg-paper text-ink">
      <div
        role="tablist"
        aria-label="Festival Rantau programme"
        className="flex gap-1 border-b border-ink/12 bg-sand/70 p-2"
      >
        {dayKeys.map((key) => {
          const selected = day === key
          return (
            <button
              key={key}
              type="button"
              role="tab"
              id={`tab-${key}`}
              aria-selected={selected}
              aria-controls={`panel-${key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setDay(key)}
              onKeyDown={handleKeyDown}
              className={`flex-1 rounded-full px-4 py-2.5 text-[0.72rem] font-extrabold uppercase tracking-[0.12em] transition-colors ${
                selected
                  ? 'bg-navy text-paper shadow-sm'
                  : 'text-ink/55 hover:bg-paper hover:text-ink'
              }`}
            >
              {programme[key].short}
              <span className="ml-1.5 hidden font-medium normal-case tracking-normal opacity-60 sm:inline">
                12{key === 'sunday' ? '–13' : ''} June
              </span>
            </button>
          )
        })}
      </div>

      {dayKeys.map((key) => (
        <div
          key={key}
          role="tabpanel"
          id={`panel-${key}`}
          aria-labelledby={`tab-${key}`}
          tabIndex={0}
          hidden={day !== key}
          className="p-5 focus-visible:outline-offset-[-3px] sm:p-7"
        >
          <p className="eyebrow text-crimson">{programme[key].label}</p>
          <ol className="mt-4">
            {programme[key].items.map((item) => (
              <li
                key={`${item.time}-${item.title}`}
                className="grid grid-cols-[3.25rem_1fr] items-baseline gap-3 border-b border-ink/10 py-3 last:border-b-0 sm:grid-cols-[4rem_1fr] sm:gap-4"
              >
                <span className="font-mono text-[0.72rem] font-bold tracking-[0.04em] text-crimson">
                  {item.time}
                </span>
                <span className="text-[0.92rem] leading-snug text-ink/85">{item.title}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  )
}

function TicketWindow() {
  const [selectedId, setSelectedId] = useState('early')
  const [quantity, setQuantity] = useState(1)
  const [reserved, setReserved] = useState(false)

  const selected = tickets.find((ticket) => ticket.id === selectedId) ?? tickets[0]
  const unitPrice = Number(selected.price.replace(/[^0-9]/g, '')) || 0
  const total = unitPrice * quantity
  const totalLabel = total === 0 ? 'Free' : `£${total}`
  const reference = `DEMO-2027-${selected.id.toUpperCase()}-${String(quantity).padStart(2, '0')}`

  const chooseTicket = (id) => {
    setSelectedId(id)
    setReserved(false)
  }

  const changeQuantity = (delta) => {
    setQuantity((current) => Math.min(8, Math.max(1, current + delta)))
    setReserved(false)
  }

  return (
    <div className="rounded-[1.5rem] bg-paper p-5 text-ink sm:p-6">
      {reserved ? (
        <div role="status" aria-live="polite">
          <div className="relative overflow-hidden rounded-[1.25rem] bg-navy p-5 text-paper sm:p-6">
            <div
              className="pointer-events-none absolute inset-y-0 left-[-0.55rem] flex flex-col justify-around"
              aria-hidden="true"
            >
              {[0, 1, 2, 3].map((dot) => (
                <span key={dot} className="h-2.5 w-2.5 rounded-full bg-paper" />
              ))}
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-dashed border-paper/25 pb-4">
              <div>
                <p className="eyebrow text-marigold">Demo ticket</p>
                <p className="mt-2 font-display text-[1.75rem] leading-none tracking-[-0.04em]">
                  Festival Rantau 2027
                </p>
              </div>
              <span className="rounded-full border border-crimson/60 bg-crimson/15 px-2.5 py-1 text-[0.54rem] font-extrabold uppercase tracking-[0.14em] text-marigold">
                Not valid
              </span>
            </div>

            <p className="mt-4 text-[0.8rem] leading-relaxed text-paper/65">
              Sat 12 – Sun 13 June · 11:00–21:00 · Riverside Fields, London (fictional venue)
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-paper/15 pt-4 sm:grid-cols-4">
              <div>
                <dt className="eyebrow text-paper/60">Pass</dt>
                <dd className="mt-1 text-[0.82rem] font-semibold">{selected.name}</dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/60">Quantity</dt>
                <dd className="mt-1 text-[0.82rem] font-semibold">{quantity}</dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/60">Total</dt>
                <dd className="mt-1 text-[0.82rem] font-semibold">{totalLabel}</dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/60">Reference</dt>
                <dd className="mt-1 break-all font-mono text-[0.68rem] font-semibold">{reference}</dd>
              </div>
            </dl>

            <p className="mt-5 border-t border-paper/15 pt-4 text-[0.68rem] leading-relaxed text-paper/60">
              A visual mock-up only. No payment was taken, no booking exists, and no data was sent
              or stored. This ticket cannot be used for entry.
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.72rem] leading-relaxed text-muted">
              Demo complete — nothing was reserved.
            </p>
            <Button
              variant="outlineDark"
              icon="arrowRight"
              onClick={() => setReserved(false)}
              className="shrink-0"
            >
              Change selection
            </Button>
          </div>
        </div>
      ) : (
        <>
          <fieldset>
            <legend className="eyebrow text-crimson">Choose a pass</legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {tickets.map((ticket) => {
                const checked = selectedId === ticket.id
                return (
                  <label
                    key={ticket.id}
                    className={`relative flex cursor-pointer flex-col rounded-xl border p-4 transition-[border-color,background-color,box-shadow] ${
                      checked
                        ? 'border-navy bg-paper-bright shadow-[0_0_0_1px_rgba(11,16,51,0.9)]'
                        : 'border-ink/15 bg-paper hover:border-ink/35'
                    }`}
                  >
                    <input
                      type="radio"
                      name="festival-ticket"
                      value={ticket.id}
                      checked={checked}
                      onChange={() => chooseTicket(ticket.id)}
                      className="absolute right-3.5 top-3.5 h-4 w-4 accent-[#B4182D]"
                    />
                    <span className="pr-6 text-[0.58rem] font-extrabold uppercase tracking-[0.13em] text-ink/55">
                      {ticket.name}
                    </span>
                    <span className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-[2rem] leading-none tracking-[-0.04em] text-ink">
                        {ticket.price}
                      </span>
                      <span className="text-[0.62rem] font-semibold text-muted">{ticket.note}</span>
                    </span>
                    <span className="mt-2 text-[0.72rem] leading-snug text-muted">
                      {ticket.detail}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-ink/12 bg-paper-bright p-3">
            <div>
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.13em] text-ink">
                Quantity
              </p>
              <p className="mt-0.5 text-[0.66rem] text-muted">Demo orders are limited to 8.</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => changeQuantity(-1)}
                disabled={quantity <= 1}
                className="icon-button h-11 min-h-11 w-11 min-w-11 border border-ink/15 text-ink hover:bg-ink/5 disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Decrease ticket quantity"
              >
                <Icon name="minus" size={16} strokeWidth={2.2} />
              </button>
              <span
                className="w-9 text-center font-display text-xl leading-none text-ink"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => changeQuantity(1)}
                disabled={quantity >= 8}
                className="icon-button h-11 min-h-11 w-11 min-w-11 border border-ink/15 text-ink hover:bg-ink/5 disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Increase ticket quantity"
              >
                <Icon name="plus" size={16} strokeWidth={2.2} />
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between border-t border-ink/12 pt-4">
            <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.13em] text-muted">
              Demo total
            </span>
            <span className="font-display text-[1.85rem] leading-none tracking-[-0.04em] text-ink">
              {totalLabel}
            </span>
          </div>

          <Button
            icon="ticket"
            className="mt-4 w-full"
            onClick={() => setReserved(true)}
          >
            Reserve demo tickets
          </Button>

          <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-muted">
            No payment, no real ticketing and no data collection. This is a front-end demo for the
            WEB &apos;26 hackathon.
          </p>
        </>
      )}
    </div>
  )
}

export default function Festival({ onIntent = () => {} }) {
  return (
    <section
      id="festival"
      className="grain grain-light section-pad relative scroll-mt-24 overflow-hidden bg-navy text-paper"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full border border-marigold/10" />
        <div className="absolute -left-32 bottom-40 h-[26rem] w-[26rem] rounded-full border border-crimson/20" />
      </div>

      <div className="container-editorial relative z-10">
        <SectionHeading
          index="05"
          eyebrow="Flagship event"
          tone="light"
          meta={festival.edition}
          title={
            <>
              Festival Rantau <span className="italic text-marigold">2027</span>
              <span className="text-crimson">.</span>
            </>
          }
          description={festival.tagline}
        />

        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-paper/15 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)]">
            <FestivalArt className="aspect-[16/10] w-full sm:aspect-[21/9]" />
            <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-marigold px-3 py-1.5 text-[0.56rem] font-extrabold uppercase tracking-[0.14em] text-navy">
                {festival.edition}
              </span>
              <span className="rounded-full border border-paper/30 bg-navy/60 px-3 py-1.5 text-[0.56rem] font-extrabold uppercase tracking-[0.14em] text-paper backdrop-blur-sm">
                Fictional festival
              </span>
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy/85 to-transparent"
              aria-hidden="true"
            />
            <p className="absolute bottom-4 left-4 max-w-sm text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-paper/70">
              An original illustration — no real event photography
            </p>
          </div>
        </Reveal>

        <div className="relative z-10 mx-2 -mt-6 rounded-[1.35rem] border border-paper/15 bg-navy-soft/95 p-4 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md sm:mx-6 sm:p-5">
          <ul className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            <li className="grid grid-cols-[auto_1fr] items-start gap-x-3">
              <span className="row-span-2 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-marigold text-navy">
                <Icon name="calendar" size={17} strokeWidth={1.9} />
              </span>
              <p className="eyebrow text-paper/60">Dates</p>
              <p className="mt-1 text-[0.9rem] font-semibold leading-snug">
                Sat 12 – Sun 13 June 2027
              </p>
            </li>
            <li className="grid grid-cols-[auto_1fr] items-start gap-x-3">
              <span className="row-span-2 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-marigold text-navy">
                <Icon name="clock" size={17} strokeWidth={1.9} />
              </span>
              <p className="eyebrow text-paper/60">Hours</p>
              <p className="mt-1 text-[0.9rem] font-semibold leading-snug">
                11:00–21:00 both days
                <span className="mt-0.5 block text-[0.68rem] font-medium text-paper/60">
                  Europe/London
                </span>
              </p>
            </li>
            <li className="grid grid-cols-[auto_1fr] items-start gap-x-3">
              <span className="row-span-2 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-marigold text-navy">
                <Icon name="map" size={17} strokeWidth={1.9} />
              </span>
              <p className="eyebrow text-paper/60">Venue</p>
              <p className="mt-1 text-[0.9rem] font-semibold leading-snug">
                Riverside Fields, London
                <span className="mt-0.5 block text-[0.68rem] font-medium text-marigold">
                  (fictional venue)
                </span>
              </p>
            </li>
          </ul>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="text-pretty text-[1rem] leading-relaxed text-paper/68">
              {festival.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                'All 13 states',
                'Family friendly',
                'Everyone welcome',
                'Halal options',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-paper/20 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-paper/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-[1.35rem] border border-paper/15 bg-paper/[0.05] p-5">
              <p className="eyebrow text-marigold">Plan your weekend</p>
              <div className="mt-4 flex flex-col gap-2.5">
                <Button href="#tickets" icon="ticket">
                  Get early-bird tickets
                </Button>
                <Button
                  href="#join"
                  variant="outlineLight"
                  icon="heartHand"
                  onClick={() => onIntent('volunteer')}
                >
                  Volunteer at the festival
                </Button>
                <Button
                  href="#join"
                  variant="outlineLight"
                  icon="soup"
                  onClick={() => onIntent('stalls')}
                >
                  Apply for a stall
                </Button>
              </div>
              <p className="mt-4 text-[0.66rem] leading-relaxed text-paper/60">
                Ticket, volunteer and stall interactions are demos. No payments, bookings or data
                collection.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 border-y border-paper/15">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {festivalStats.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={index * 0.05}
                className={`px-2 py-6 sm:px-6 ${
                  index % 2 === 1 ? 'border-l border-paper/12' : ''
                } ${index > 1 ? 'border-t border-paper/12 lg:border-t-0' : ''} ${
                  index > 0 ? 'lg:border-l lg:border-paper/12' : ''
                }`}
              >
                <dd className="font-display text-[clamp(2.5rem,4.4vw,3.8rem)] leading-[0.88] tracking-[-0.05em] text-paper">
                  <Counter value={stat.value} separator={stat.separator} />
                </dd>
                <dt className="mt-3 max-w-[9rem] text-[0.66rem] font-bold uppercase leading-snug tracking-[0.13em] text-paper/60">
                  {stat.label}
                </dt>
              </Reveal>
            ))}
          </dl>
        </div>
        <p className="mt-3 text-right text-[0.6rem] uppercase tracking-[0.12em] text-paper/55">
          2026 figures · fictional demo data
        </p>

        <div className="mt-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-paper/15 pt-3">
              <span className="eyebrow text-marigold">Highlights</span>
              <span className="hidden h-px flex-1 bg-paper/15 sm:block" aria-hidden="true" />
              <span className="eyebrow text-paper/60">Five worlds in one field</span>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-3 md:grid-cols-6">
            {festivalHighlights.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.04}
                className={index < 2 ? 'md:col-span-3' : 'md:col-span-2'}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-paper/12 bg-paper/[0.04] p-5 transition-colors duration-300 hover:border-paper/30 hover:bg-paper/[0.07]">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-marigold text-navy">
                      <Icon name={item.icon} size={18} strokeWidth={1.8} />
                    </span>
                    <span className="font-display text-[1.8rem] leading-none text-paper/15">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[1.35rem] leading-[1.05] tracking-[-0.03em] text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-paper/60">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-marigold">Programme</p>
            <h3 className="display-md mt-3 text-balance text-paper">Two days, one field.</h3>
            <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-paper/55">
              Saturday belongs to the food, the talks and the headline concert. Sunday slows down
              for families, a live cooking battle and a lantern walk to close.
            </p>
            <p className="mt-5 flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-paper/55">
              <span className="h-1 w-1 rounded-full bg-crimson" aria-hidden="true" />
              All times Europe/London
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <Programme />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-marigold">Venue</p>
            <h3 className="display-md mt-3 text-balance text-paper">
              Riverside Fields<span className="text-crimson">,</span> London
            </h3>
            <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-crimson/40 bg-crimson/10 px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-marigold">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
              Fictional venue
            </p>
            <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-paper/55">
              A made-up London field, illustrated for this demo. There is no real venue, no real
              address and no map to follow — because Riverside Fields does not exist.
            </p>
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-paper/12 bg-paper/[0.04] px-4 py-3">
              <Icon name="map" size={18} className="shrink-0 text-marigold" />
              <p className="text-[0.72rem] leading-relaxed text-paper/55">
                Riverside Fields, London
                <span className="block text-paper/55">(fictional venue · not a real place)</span>
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="rounded-[1.5rem] bg-paper p-4 sm:p-5">
              <VenuePlan />
            </div>
          </Reveal>
        </div>

        <div id="tickets" className="mt-16 scroll-mt-28">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-paper/15 pt-3">
              <span className="eyebrow text-marigold">Tickets</span>
              <span className="hidden h-px flex-1 bg-paper/15 sm:block" aria-hidden="true" />
              <span className="eyebrow text-paper/60">Demo only · no payment</span>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <Reveal className="lg:col-span-5">
              <h3 className="display-md text-balance text-paper">
                Passes for the 27th edition.
              </h3>
              <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-paper/55">
                Early-bird pricing runs until 31 March 2027. Try the demo ticket window to see how a
                booking would work — nothing is charged, stored or reserved.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'All performances and talks included',
                  'Under-12s go free with a paying adult',
                  'Family pass covers 2 adults and 3 children',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.86rem] text-paper/60">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-marigold/15 text-marigold">
                      <Icon name="check" size={12} strokeWidth={2.4} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl border border-paper/12 bg-paper/[0.04] p-4 text-[0.7rem] leading-relaxed text-paper/60">
                Prices are fictional demo content. This site does not connect to any ticketing
                service, payment provider or booking system.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <TicketWindow />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
