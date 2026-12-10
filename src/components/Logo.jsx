export function WauMark({ className = 'h-9 w-8', decorative = false }) {
  return (
    <svg
      viewBox="0 0 40 44"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'Rantau UK wau kite symbol'}
      aria-hidden={decorative ? 'true' : undefined}
      focusable="false"
    >
      <path d="M20 2 38 20 30 38 20 43 10 38 2 20Z" fill="#F5C400" />
      <path d="M20 2 38 20 30 38 20 43Z" fill="#B4182D" />
      <path d="M20 10 31 22 26 33 20 37 14 33 9 22Z" fill="#0B1033" />
      <path d="M20 17 25 24 20 31 15 24Z" fill="#F6F1E6" />
      <circle cx="20" cy="24" r="2.1" fill="#B4182D" />
    </svg>
  )
}

export default function Logo({
  tone = 'dark',
  compact = false,
  href = '#top',
  className = '',
  label = 'Rantau UK — back to top',
  onClick,
}) {
  const textColor = tone === 'light' ? 'text-paper' : 'text-navy'
  return (
    <a
      href={href}
      aria-label={label}
      onClick={onClick}
      className={`group inline-flex items-center gap-2.5 ${textColor} ${className}`}
    >
      <WauMark
        className={`shrink-0 transition-transform duration-300 ease-out group-hover:-rotate-3 ${
          compact ? 'h-8 w-7' : 'h-9 w-8'
        }`}
      />
      <span className="flex items-baseline gap-1.5">
        <span
          className={`font-display font-semibold tracking-[-0.045em] ${
            compact ? 'text-[1.35rem]' : 'text-[1.55rem]'
          }`}
        >
          Rantau
        </span>
        <span className="rounded-[0.25rem] bg-marigold px-1.5 py-0.5 text-[0.75rem] font-extrabold uppercase tracking-[0.12em] text-navy">
          UK
        </span>
      </span>
    </a>
  )
}
