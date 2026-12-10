import Icon from './Icon'

const tones = {
  paper: {
    shell: 'bg-paper text-ink',
    line: 'border-ink/15',
    muted: 'text-ink/65',
    accent: 'text-crimson',
  },
  marigold: {
    shell: 'bg-marigold text-navy',
    line: 'border-navy/20',
    muted: 'text-navy/70',
    accent: 'text-crimson',
  },
  navy: {
    shell: 'bg-navy text-paper',
    line: 'border-paper/20',
    muted: 'text-paper/70',
    accent: 'text-marigold',
  },
  crimson: {
    shell: 'bg-crimson text-paper',
    line: 'border-paper/25',
    muted: 'text-paper/80',
    accent: 'text-marigold',
  },
}

function ArtifactBody({ slide, tone }) {
  if (slide.variant === 'email') {
    return (
      <div>
        <p className="font-display text-[clamp(1.15rem,2.4vw,1.55rem)] leading-tight tracking-[-0.02em]">
          {slide.title}
        </p>
        <dl className="mt-3 grid gap-1 font-mono text-[0.75rem] leading-relaxed">
          {slide.rows.map((row) => (
            <div key={row.label} className="flex gap-2">
              <dt className={`w-14 shrink-0 ${tone.muted}`}>{row.label}</dt>
              <dd className="truncate">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-3 border-t pt-3 text-[0.82rem] leading-relaxed ${tone.line}`}>
          {slide.body}
        </p>
      </div>
    )
  }

  if (slide.variant === 'ticket') {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="font-display text-[clamp(2rem,5vw,3rem)] leading-[0.9] tracking-[-0.05em]">
          {slide.title}
        </p>
        <p className="mt-2 text-[0.78rem] font-bold uppercase tracking-[0.12em]">
          {slide.subtitle}
        </p>
        <div className={`mt-4 w-full border-t border-dashed pt-3 ${tone.line}`}>
          <dl className="grid grid-cols-3 gap-2 text-left">
            {slide.details.map((detail) => (
              <div key={detail.label}>
                <dt className={`text-[0.75rem] font-bold uppercase tracking-[0.1em] ${tone.muted}`}>
                  {detail.label}
                </dt>
                <dd className="mt-0.5 text-[0.78rem] font-bold leading-snug">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <span className="mt-4 inline-block -rotate-6 border-2 border-current px-3 py-1 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] opacity-80">
          Admit one
        </span>
      </div>
    )
  }

  if (slide.variant === 'letter') {
    return (
      <div>
        <p className="font-display text-[clamp(1.3rem,2.8vw,1.8rem)] leading-tight tracking-[-0.03em]">
          {slide.title}
        </p>
        <p className="mt-3 text-[0.82rem] leading-relaxed">{slide.body}</p>
        <div className="mt-4 flex items-end justify-between gap-4">
          <p className="font-display text-[1rem] italic">{slide.signature}</p>
          <span className="flex h-14 w-14 shrink-0 -rotate-6 items-center justify-center rounded-full border-2 border-current text-[0.75rem] font-extrabold tracking-[0.08em] opacity-70">
            {slide.stamp}
          </span>
        </div>
      </div>
    )
  }

  if (slide.variant === 'log') {
    return (
      <div>
        <p className="font-display text-[clamp(1.3rem,2.8vw,1.8rem)] leading-tight tracking-[-0.03em]">
          {slide.title}
        </p>
        <ol className="mt-3 grid gap-2">
          {slide.entries.map((entry) => (
            <li key={entry.time} className={`border-b pb-2 last:border-b-0 last:pb-0 ${tone.line}`}>
              <span className={`font-mono text-[0.75rem] font-bold ${tone.accent}`}>
                {entry.time}
              </span>
              <p className="mt-0.5 text-[0.8rem] leading-relaxed">{entry.text}</p>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  if (slide.variant === 'checklist') {
    return (
      <div>
        <p className="font-display text-[clamp(1.2rem,2.6vw,1.65rem)] leading-tight tracking-[-0.03em]">
          {slide.title}
        </p>
        <ul className="mt-3 grid gap-2">
          {slide.items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[0.8rem] leading-snug">
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${tone.line}`}>
                <Icon name="check" size={11} strokeWidth={2.8} className={tone.accent} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (slide.variant === 'poster') {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <span className={`rounded-full px-3 py-1 text-[0.75rem] font-extrabold uppercase tracking-[0.16em] ${slide.tone === 'navy' ? 'bg-marigold text-navy' : 'bg-navy text-marigold'}`}>
          {slide.badge}
        </span>
        <p className="mt-4 font-display text-[clamp(2.2rem,6vw,3.6rem)] italic leading-[0.86] tracking-[-0.05em]">
          {slide.title}
        </p>
        <p className="mt-3 text-[0.78rem] font-bold uppercase tracking-[0.12em] opacity-80">
          {slide.subtitle}
        </p>
        <p className={`mt-5 border-t pt-3 text-[0.75rem] ${tone.line} ${tone.muted}`}>
          {slide.footer}
        </p>
      </div>
    )
  }

  if (slide.variant === 'card') {
    return (
      <div>
        <p className="font-display text-[clamp(1.35rem,3vw,1.9rem)] leading-tight tracking-[-0.03em]">
          {slide.title}
        </p>
        <p className="mt-2 text-[0.82rem] leading-relaxed">{slide.body}</p>
        <dl className={`mt-4 grid grid-cols-3 gap-2 border-t pt-3 ${tone.line}`}>
          {slide.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className={`order-2 mt-1 text-[0.75rem] font-bold uppercase tracking-[0.08em] ${tone.muted}`}>
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-[1.35rem] leading-none tracking-[-0.04em]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    )
  }

  return null
}

export default function HistoryArtifact({ slide }) {
  const tone = tones[slide.tone] ?? tones.paper

  return (
    <div className={`flex h-full w-full flex-col overflow-hidden p-5 sm:p-6 ${tone.shell}`}>
      <div className={`flex items-center justify-between gap-3 border-b pb-2 ${tone.line}`}>
        <p className="eyebrow">{slide.kicker}</p>
        <span className={`font-mono text-[0.75rem] font-bold tracking-[0.12em] ${tone.muted}`}>
          {slide.mark ?? 'RANTAU'}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center py-3">
        <ArtifactBody slide={slide} tone={tone} />
      </div>

      <p className={`border-t pt-2 text-[0.75rem] leading-relaxed ${tone.line} ${tone.muted}`}>
        {slide.footnote}
      </p>
    </div>
  )
}

export function HistoryQuote({ slide }) {
  const tone = tones[slide.tone] ?? tones.crimson

  return (
    <figure className={`flex h-full w-full flex-col justify-between overflow-hidden p-5 sm:p-7 ${tone.shell}`}>
      <div className={`flex items-center justify-between gap-3 border-b pb-2 ${tone.line}`}>
        <p className="eyebrow">In their words</p>
        <Icon name="quote" size={20} strokeWidth={1.8} className={tone.accent} />
      </div>

      <blockquote className="py-4">
        <p className="font-display text-[clamp(1.2rem,2.7vw,1.9rem)] italic leading-[1.18] tracking-[-0.025em]">
          “{slide.quote}”
        </p>
      </blockquote>

      <figcaption className={`border-t pt-3 ${tone.line}`}>
        <span className="block text-[0.85rem] font-bold">{slide.name}</span>
        <span className={`mt-0.5 block text-[0.75rem] ${tone.muted}`}>{slide.detail}</span>
      </figcaption>
    </figure>
  )
}
