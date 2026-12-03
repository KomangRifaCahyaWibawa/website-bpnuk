import { useId } from 'react'

export default function AirplaneIcon({ className = '' }) {
  const rawId = useId()
  const shadowId = `rantau-plane-shadow-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <filter
          id={shadowId}
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
          colorInterpolationFilters="sRGB"
        >
          <feDropShadow dx="0" dy="2.2" stdDeviation="1.7" floodColor="#050817" floodOpacity="0.55" />
        </filter>
      </defs>

      <g filter={`url(#${shadowId})`}>
        <path d="M28 21.6 16.4 4.4h-4l5.1 17.2Z" fill="#F3EFE6" />
        <path d="M28 26.4 16.4 43.6h-4l5.1-17.2Z" fill="#F3EFE6" />

        <path d="M9.7 21.2 4.1 14.2l-2.3.4 2.5 6.9Z" fill="#B91C1C" />
        <path d="M9.7 26.8 4.1 33.8l-2.3-.4 2.5-6.9Z" fill="#B91C1C" />

        <path
          d="M4.5 24c0-2.9 4.5-5.2 10.2-5.2h18.1c5 0 9.2 2.3 11.2 5.2-2 2.9-6.2 5.2-11.2 5.2H14.7C9 29.2 4.5 26.9 4.5 24Z"
          fill="#EAB308"
        />
        <path
          d="M6.8 25.9c2.4 1.8 6 2.7 9.9 2.7h16.1c2.1 0 4-.4 5.6-1.2-2.2 2-5.8 3.2-9.7 3.2H14.7c-3.5 0-6.5-.9-7.9-2.3Z"
          fill="#F3EFE6"
          opacity="0.9"
        />

        <path d="M32 19.9c3 0 5.7 1.8 6.7 4.1-1 2.3-3.7 4.1-6.7 4.1Z" fill="#B91C1C" />
        <circle cx="34.9" cy="24" r="1.15" fill="#F3EFE6" opacity="0.92" />

        <path
          d="M5.2 21.8h5.2M5.2 26.2h5.2"
          stroke="#F3EFE6"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.5"
        />
      </g>
    </svg>
  )
}
