import { useId } from 'react'

function Motif({ type, color, opacity = 0.55 }) {
  const common = {
    fill: 'none',
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    opacity,
  }

  if (type === 'wau') {
    return (
      <g {...common}>
        <path d="M0-30C10-18 20-9 24 0 19 14 11 23 0 32-11 23-19 14-24 0-20-9-10-18 0-30Z" />
        <path d="M0-14 8 0 0 14-8 0Z" />
        <path d="M0 32c5 10-2 16 3 24" />
      </g>
    )
  }
  if (type === 'flower') {
    return (
      <g {...common}>
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse key={angle} cx="0" cy="-15" rx="7" ry="14" transform={`rotate(${angle})`} />
        ))}
        <circle cx="0" cy="0" r="4" fill={color} stroke="none" />
      </g>
    )
  }
  if (type === 'dots') {
    return (
      <g fill={color} opacity={opacity}>
        {[-14, 0, 14].map((x) =>
          [-14, 0, 14].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.2" />),
        )}
      </g>
    )
  }
  if (type === 'grid') {
    return (
      <g {...common} opacity={opacity}>
        <path d="M-22-11h44M-22 0h44M-22 11h44M-11-22v44M0-22v44M11-22v44" />
      </g>
    )
  }
  if (type === 'star') {
    return (
      <g {...common}>
        <path d="M0-26 7-7 26 0 7 7 0 26-7 7-26 0-7-7Z" />
        <circle cx="0" cy="0" r="4" fill={color} stroke="none" />
      </g>
    )
  }
  if (type === 'wave') {
    return (
      <g {...common}>
        <path d="M-26-10c8-7 14-7 22 0s14 7 22 0M-26 2c8-7 14-7 22 0s14 7 22 0M-26 14c8-7 14-7 22 0s14 7 22 0" />
      </g>
    )
  }
  if (type === 'lantern') {
    return (
      <g {...common}>
        <path d="M0-30v8M-13-22h26l-4 34H-9Z" />
        <path d="M-9 12h18M0 12v10" />
      </g>
    )
  }
  return (
    <g {...common}>
      <path d="M0 30V-24" />
      <path d="M0-8c-10-13-22-16-30-10 3 12 15 18 30 10Zm0 0c10-13 22-16 30-10-3 12-15 18-30 10ZM0 13c-8-10-17-12-24-8 3 10 12 15 24 8Z" />
    </g>
  )
}

function HairBack({ style, color }) {
  if (style === 'short') return null
  if (style === 'shoulder') {
    return (
      <path
        d="M130 238c-12-82 24-116 70-116s82 34 70 116l8 92c-10 22-22 26-30 12l-4-78c-8-32-22-45-44-45s-36 13-44 45l-4 78c-8 14-20 10-30-12Z"
        fill={color}
      />
    )
  }
  if (style === 'long') {
    return (
      <path
        d="M126 238c-14-86 26-122 74-122s88 36 74 122l10 132c-14 26-30 30-40 10l-2-104c-10-34-24-48-42-48s-32 14-42 48l-2 104c-10 20-26 16-40-10Z"
        fill={color}
      />
    )
  }
  if (style === 'wavy') {
    return (
      <path
        d="M128 238c-10-82 24-118 72-118s82 36 72 118c8 20 2 38-8 50 8 20 2 38-10 48-10 8-18-2-20-18l-6-66c-8-30-18-42-28-42s-20 12-28 42l-6 66c-2 16-10 26-20 18-12-10-18-28-10-48-10-12-16-30-8-50Z"
        fill={color}
      />
    )
  }
  return null
}

function HairFront({ style, color }) {
  if (style === 'short') {
    return (
      <g fill={color}>
        <path d="M136 232c-4-72 24-102 64-102s68 30 64 102c-10-38-30-54-64-54s-54 16-64 54Z" />
        <path d="M136 226c-4-14 0-24 8-28l2 34Zm128 0c4-14 0-24-8-28l-2 34Z" />
      </g>
    )
  }
  if (style === 'shoulder') {
    return (
      <g fill={color}>
        <path d="M138 230c-2-66 24-98 62-98s64 32 62 98c-10-30-26-46-40-48-10 18-32 30-62 38-8 2-15 6-22 10Z" />
        <path d="M138 230c-4 22-2 42 2 58l10-4c-8-18-8-36-12-54Zm124 0c4 22 2 42-2 58l-10-4c8-18 8-36 12-54Z" opacity="0.9" />
      </g>
    )
  }
  if (style === 'long') {
    return (
      <g fill={color}>
        <path d="M136 232c-2-70 26-102 64-102s66 32 64 102c-8-34-24-52-40-55-8 18-26 30-52 38-14 4-26 9-36 17Z" />
        <path d="M136 232c-6 26-4 48 0 68l12-4c-8-20-8-42-12-64Zm128 0c6 26 4 48 0 68l-12-4c8-20 8-42 12-64Z" opacity="0.9" />
      </g>
    )
  }
  if (style === 'wavy') {
    return (
      <g fill={color}>
        <path d="M134 232c-2-70 26-104 66-104s68 34 66 104c-8-34-24-52-42-55-12 16-30 26-56 34-14 4-24 10-34 21Z" />
        <path d="M134 232c-4 20-2 40 2 58l10-5c-7-18-7-35-12-53Zm132 0c4 20 2 40-2 58l-10-5c7-18 7-35 12-53Z" opacity="0.9" />
      </g>
    )
  }
  return null
}

function Hijab({ color }) {
  return (
    <g fill={color}>
      <path d="M124 244c-2-80 30-124 76-124s78 44 76 124c-4-34-16-60-34-74-10 12-24 18-42 18s-32-6-42-18c-18 14-30 40-34 74Z" />
      <path d="M124 244c-8 38-8 78-30 110 22 22 50 24 70 8 8-34 4-56 4-82l-8-30c-6 28-14 48-24 60-6-22-8-46-12-66Z" />
      <path d="M276 244c8 38 8 78 30 110-22 22-50 24-70 8-8-34-4-56-4-82l8-30c6 28 14 48 24 60 6-22 8-46 12-66Z" />
      <path d="M160 342c22 14 58 14 80 0l16 58c-34 18-78 18-112 0Z" />
    </g>
  )
}

export default function Portrait({ person, className = '' }) {
  const { portrait: p, name } = person
  const skin = p.skin
  const skinShadow = '#8f5738'
  const ink = '#10142E'
  const hair = p.hair
  const eyeWhite = '#fbf7ee'
  const uid = useId().replace(/:/g, '')
  const bgId = `portrait-title-${person.id}-${uid}`
  const dotsId = `portrait-dots-${person.id}-${uid}`

  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-labelledby={bgId}
      preserveAspectRatio="xMidYMid slice"
    >
      <title id={bgId}>{`Illustrated fictional portrait of ${name}`}</title>
      <defs>
        <pattern id={dotsId} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill={ink} opacity="0.1" />
        </pattern>
      </defs>

      <rect width="400" height="500" fill={p.bg} />
      <path
        d="M40 500V226C40 116 108 44 200 44s160 72 160 182v274Z"
        fill={p.accent}
        opacity="0.12"
      />
      <rect width="400" height="500" fill={`url(#${dotsId})`} />
      <circle cx="200" cy="220" r="118" fill={p.accent} opacity="0.14" />
      <circle cx="200" cy="220" r="139" fill="none" stroke={p.accent} strokeWidth="1.2" strokeDasharray="4 10" opacity="0.35" />

      <g transform="translate(326 98)">
        <Motif type={p.motif} color={p.accent} opacity={0.7} />
      </g>

      <HairBack style={p.hairStyle} color={hair} />

      <path
        d="M42 500c8-92 68-126 158-126s150 34 158 126Z"
        fill={p.shirt}
      />
      <path
        d="M124 398c18-18 44-28 76-28s58 10 76 28l10 26c-28-18-56-26-86-26s-58 8-86 26Z"
        fill={p.shirt}
        opacity="0.65"
      />

      <path d="M180 296h40v52c0 14-40 14-40 0Z" fill={skin} />
      <path d="M180 332c12 8 28 8 40 0v20c-12 8-28 8-40 0Z" fill={skinShadow} opacity="0.22" />

      <ellipse cx="139" cy="240" rx="11" ry="17" fill={skin} />
      <ellipse cx="261" cy="240" rx="11" ry="17" fill={skin} />
      <ellipse cx="139" cy="240" rx="4" ry="7" fill={skinShadow} opacity="0.28" />
      <ellipse cx="261" cy="240" rx="4" ry="7" fill={skinShadow} opacity="0.28" />

      <ellipse cx="200" cy="230" rx="62" ry="76" fill={skin} />
      <ellipse cx="174" cy="238" rx="40" ry="58" fill={skinShadow} opacity="0.07" />
      <ellipse cx="224" cy="214" rx="28" ry="44" fill="#fff7e8" opacity="0.12" />

      <HairFront style={p.hairStyle} color={hair} />
      {p.hairStyle === 'hijab' ? <Hijab color={p.hijab} /> : null}

      {p.beard ? (
        <path
          d="M141 236c0 66 24 94 59 94s59-28 59-94c-5 54-26 74-59 74s-54-20-59-74Z"
          fill={hair}
          opacity="0.92"
        />
      ) : null}

      <g>
        <path
          d="M166 219c7-5 16-5 23 0"
          fill="none"
          stroke={hair}
          strokeWidth={p.hairStyle === 'short' || p.beard ? 4 : 3.2}
          strokeLinecap="round"
        />
        <path
          d="M211 219c7-5 16-5 23 0"
          fill="none"
          stroke={hair}
          strokeWidth={p.hairStyle === 'short' || p.beard ? 4 : 3.2}
          strokeLinecap="round"
        />
      </g>

      <g>
        <path d="M167 235c7-6 17-6 24 0-7 7-17 7-24 0Z" fill={eyeWhite} />
        <path d="M209 235c7-6 17-6 24 0-7 7-17 7-24 0Z" fill={eyeWhite} />
        <circle cx="179" cy="235" r="4.2" fill={ink} />
        <circle cx="221" cy="235" r="4.2" fill={ink} />
        <circle cx="180.5" cy="233.5" r="1.3" fill={eyeWhite} />
        <circle cx="222.5" cy="233.5" r="1.3" fill={eyeWhite} />
        <path d="M166 232c7-4 17-4 25 0M209 232c8-4 18-4 25 0" fill="none" stroke={ink} strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
      </g>

      <path
        d="M200 238c-3 12-4 18 2 22"
        fill="none"
        stroke={skinShadow}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M188 271c7 5 17 5 24 0"
        fill="none"
        stroke="#8c3b35"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M193 278c5 2 10 2 15 0"
        fill="none"
        stroke={skinShadow}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.35"
      />

      <g opacity="0.28">
        <circle cx="166" cy="254" r="12" fill={p.accent} />
        <circle cx="234" cy="254" r="12" fill={p.accent} />
      </g>

      {p.glasses ? (
        <g fill="none" stroke={ink} strokeWidth="2.6">
          <rect x="160" y="224" width="35" height="25" rx="9" />
          <rect x="205" y="224" width="35" height="25" rx="9" />
          <path d="M195 233h10M160 232l-19-5M240 232l19-5" />
        </g>
      ) : null}

      {p.earrings ? (
        <g fill={p.accent === '#0B1033' ? '#F5C400' : '#F5C400'} stroke={ink} strokeWidth="0.8">
          <circle cx="139" cy="263" r="5" />
          <circle cx="261" cy="263" r="5" />
          <circle cx="139" cy="274" r="3" />
          <circle cx="261" cy="274" r="3" />
        </g>
      ) : null}

      {p.hairStyle !== 'hijab' ? (
        <g>
          <path d="M160 382c12 18 28 28 40 28s28-10 40-28l14 26c-16 24-36 34-54 34s-38-10-54-34Z" fill={p.collar} />
          <path d="M200 410v68" stroke={ink} strokeWidth="1.2" opacity="0.18" />
          <circle cx="200" cy="438" r="2.4" fill={ink} opacity="0.35" />
          <circle cx="200" cy="458" r="2.4" fill={ink} opacity="0.35" />
        </g>
      ) : (
        <path d="M150 382c15 20 32 30 50 30s35-10 50-30l8 20c-18 24-38 34-58 34s-40-10-58-34Z" fill={p.collar} opacity="0.55" />
      )}

      <path d="M120 430c24 16 52 24 80 24s56-8 80-24" fill="none" stroke={ink} strokeWidth="1.2" opacity="0.12" />
      <rect x="12" y="12" width="376" height="476" rx="20" fill="none" stroke={ink} strokeWidth="1.2" opacity="0.24" />
    </svg>
  )
}
