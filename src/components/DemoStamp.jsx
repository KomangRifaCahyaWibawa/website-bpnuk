import { useId } from 'react'

export default function DemoStamp({ className = '', size = 132 }) {
  const uid = useId().replace(/:/g, '')
  const topId = `stamp-top-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      className={className}
      role="img"
      aria-label="Demo content — fictional organisation"
    >
      <defs>
        <path id={topId} d="M16 80a64 64 0 0 1 128 0" fill="none" />
      </defs>
      <circle cx="80" cy="80" r="76" fill="#F6F1E6" />
      <circle cx="80" cy="80" r="76" fill="none" stroke="#0B1033" strokeWidth="3" />
      <circle cx="80" cy="80" r="68" fill="none" stroke="#B4182D" strokeWidth="1.4" strokeDasharray="3 4" />
      <text
        fill="#0B1033"
        fontFamily="Manrope, sans-serif"
        fontSize="9"
        fontWeight="800"
        letterSpacing="1.3"
      >
        <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
          DEMO CONTENT · FICTIONAL ORG
        </textPath>
      </text>
      <text
        x="80"
        y="76"
        textAnchor="middle"
        fill="#B4182D"
        fontFamily="Fraunces, serif"
        fontSize="30"
        fontWeight="600"
        letterSpacing="-1"
      >
        Demo
      </text>
      <text
        x="80"
        y="94"
        textAnchor="middle"
        fill="#0B1033"
        fontFamily="Manrope, sans-serif"
        fontSize="7.5"
        fontWeight="800"
        letterSpacing="1.6"
      >
        NOT A REAL ORG
      </text>
      <path d="M56 106h48" stroke="#B4182D" strokeWidth="1.4" />
    </svg>
  )
}
