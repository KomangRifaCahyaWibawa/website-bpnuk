export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  meta,
  tone = 'dark',
  className = '',
  titleClassName = '',
}) {
  const isLight = tone === 'light'
  const rule = isLight
    ? 'border-paper/20'
    : 'border-ink/15'
  const muted = isLight ? 'text-paper/65' : 'text-muted'
  const accent = isLight ? 'text-marigold' : 'text-crimson'
  const strong = isLight ? 'text-paper' : 'text-ink'

  return (
    <div className={className}>
      <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 border-t ${rule} pt-3`}>
        {index ? <span className={`eyebrow ${accent}`}>{index}</span> : null}
        {eyebrow ? <span className={`eyebrow ${strong}`}>{eyebrow}</span> : null}
        <span className={`hidden h-px flex-1 sm:block ${isLight ? 'bg-paper/15' : 'bg-ink/10'}`} />
        {meta ? <span className={`eyebrow ${muted}`}>{meta}</span> : null}
      </div>
      <div className="mt-7 grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 className={`display-lg text-balance lg:col-span-8 ${strong} ${titleClassName}`}>
          {title}
        </h2>
        {description ? (
          <p className={`max-w-xl text-pretty text-[0.98rem] leading-relaxed lg:col-span-4 ${muted}`}>
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}
