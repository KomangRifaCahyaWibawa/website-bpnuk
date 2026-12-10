const nodes = [
  { x: 92, y: 86 },
  { x: 264, y: 48 },
  { x: 430, y: 108 },
  { x: 454, y: 246 },
  { x: 326, y: 306 },
  { x: 172, y: 282 },
  { x: 62, y: 208 },
]

export default function ChapterNetwork({ className = '', activeIndex = null }) {
  const hub = { x: 262, y: 180 }
  const hasActive = Number.isInteger(activeIndex)
  return (
    <svg
      viewBox="0 0 520 360"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <pattern id="chapter-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="1" fill="#0B1033" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="520" height="360" fill="url(#chapter-dots)" rx="20" />
      <circle cx={hub.x} cy={hub.y} r="104" stroke="#B4182D" strokeWidth="1.2" strokeDasharray="4 8" opacity="0.35" />
      <circle cx={hub.x} cy={hub.y} r="138" stroke="#0B1033" strokeWidth="1" opacity="0.12" />
      <g stroke="#0B1033" strokeWidth="1.3" strokeDasharray="5 7" opacity="0.4">
        {nodes.map((node) => (
          <path key={`${node.x}-${node.y}`} d={`M${node.x} ${node.y}Q${(node.x + hub.x) / 2} ${(node.y + hub.y) / 2 - 20} ${hub.x} ${hub.y}`} />
        ))}
        <path d="M92 86 264 48M430 108 454 246M326 306 172 282M62 208 92 86" />
      </g>
      <g>
        <circle cx={hub.x} cy={hub.y} r="42" fill="#F5C400" />
        <circle cx={hub.x} cy={hub.y} r="52" stroke="#0B1033" strokeWidth="1.2" opacity="0.3" />
        <path d="M262 154 284 180 274 202 262 210 250 202 240 180Z" fill="#0B1033" />
        <path d="M262 166 272 180 268 192 262 197 256 192 252 180Z" fill="#F5C400" />
        <circle cx="262" cy="180" r="2.4" fill="#B4182D" />
      </g>
      {nodes.map((node, index) => {
        const active = index === activeIndex
        return (
          <g
            key={`${node.x}-${node.y}`}
            opacity={hasActive && !active ? 0.45 : 1}
            style={{ transition: 'opacity 300ms ease' }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={active ? 24 : 21}
              fill={active ? '#F5C400' : '#F6F1E6'}
              stroke="#0B1033"
              strokeWidth={active ? 2.4 : 1.8}
            />
            <text
              x={node.x}
              y={node.y + 3.6}
              textAnchor="middle"
              fill="#0B1033"
              fontFamily="Manrope, sans-serif"
              fontSize="9"
              fontWeight="800"
              letterSpacing="0.5"
            >
              0{index + 1}
            </text>
            <circle
              cx={node.x}
              cy={node.y}
              r={active ? 31 : 27}
              stroke={active ? '#B4182D' : '#0B1033'}
              strokeWidth={active ? 1.6 : 1}
              strokeDasharray={active ? '4 5' : undefined}
              opacity={active ? 0.8 : 0.15}
            />
          </g>
        )
      })}
      <g fill="#B4182D">
        <circle cx="202" cy="126" r="2.4" />
        <circle cx="348" cy="144" r="2.4" />
        <circle cx="392" cy="222" r="2.4" />
      </g>
    </svg>
  )
}
