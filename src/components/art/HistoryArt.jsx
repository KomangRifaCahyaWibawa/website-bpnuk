import { createContext, useContext, useId } from 'react'

const palettes = {
  kitchen: { bg: '#E8DDC7', ink: '#0B1033', paper: '#F6F1E6', accent: '#B4182D', pop: '#F5C400' },
  hall: { bg: '#F5C400', ink: '#0B1033', paper: '#F6F1E6', accent: '#B4182D', pop: '#F6F1E6' },
  network: { bg: '#0B1033', ink: '#F6F1E6', paper: '#141A45', accent: '#F5C400', pop: '#B4182D' },
  welfare: { bg: '#F6F1E6', ink: '#0B1033', paper: '#E8DDC7', accent: '#B4182D', pop: '#F5C400' },
  station: { bg: '#D9C9A3', ink: '#0B1033', paper: '#F6F1E6', accent: '#B4182D', pop: '#F5C400' },
  laptop: { bg: '#0B1033', ink: '#F6F1E6', paper: '#141A45', accent: '#F5C400', pop: '#B4182D' },
  field: { bg: '#0B1033', ink: '#F6F1E6', paper: '#141A45', accent: '#F5C400', pop: '#B4182D' },
  together: { bg: '#F6F1E6', ink: '#0B1033', paper: '#E8DDC7', accent: '#B4182D', pop: '#F5C400' },
}

const ArtFrameContext = createContext({
  idPrefix: 'history-art',
  viewBox: '0 0 600 450',
})

function Frame({ variant, alt, children, palette }) {
  const p = palette ?? palettes[variant]
  const { idPrefix, viewBox } = useContext(ArtFrameContext)
  const dotId = `${idPrefix}-dots`
  const titleId = `${idPrefix}-title`
  return (
    <svg
      viewBox={viewBox}
      className="h-full w-full"
      role="img"
      aria-labelledby={titleId}
      preserveAspectRatio="xMidYMid slice"
    >
      <title id={titleId}>{alt}</title>
      <defs>
        <pattern id={dotId} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1.3" cy="1.3" r="1" fill={p.ink} opacity="0.13" />
        </pattern>
      </defs>
      <rect width="600" height="450" fill={p.bg} />
      <rect width="600" height="450" fill={`url(#${dotId})`} />
      {children}
      <rect
        x="12"
        y="12"
        width="576"
        height="426"
        rx="18"
        fill="none"
        stroke={p.ink}
        strokeWidth="1.2"
        opacity="0.3"
      />
      <g opacity="0.75">
        <circle cx="552" cy="48" r="19" fill="none" stroke={p.ink} strokeWidth="1" opacity="0.35" />
        <path d="M552 34 564 48 558 60 552 64 546 60 540 48Z" fill="none" stroke={p.accent} strokeWidth="1.4" />
        <circle cx="552" cy="48" r="2" fill={p.accent} />
      </g>
    </svg>
  )
}

function Kitchen({ alt }) {
  const p = palettes.kitchen
  return (
    <Frame variant="kitchen" alt={alt} palette={p}>
      <rect x="36" y="46" width="196" height="160" rx="8" fill={p.ink} opacity="0.08" />
      <rect x="36" y="46" width="196" height="160" rx="8" fill="none" stroke={p.ink} strokeWidth="2" />
      <path d="M134 46v160M36 126h196" stroke={p.ink} strokeWidth="2" />
      <circle cx="98" cy="92" r="21" fill={p.pop} />
      <circle cx="107" cy="85" r="19" fill={p.ink} opacity="0.08" />
      {[70, 100, 130, 160, 190].map((x) => (
        <path
          key={x}
          d={`M${x} 64l-7 28m14-28-7 28`}
          stroke={p.ink}
          strokeWidth="1.2"
          opacity="0.3"
        />
      ))}
      <path d="M292 0v40" stroke={p.ink} strokeWidth="2" />
      <path d="M266 66c0-16 12-28 26-28s26 12 26 28Z" fill={p.accent} />
      <circle cx="292" cy="80" r="22" fill={p.pop} opacity="0.22" />
      <circle cx="292" cy="76" r="5" fill={p.pop} />
      <path d="M420 118h146M438 118v-44m110 44v-44" stroke={p.ink} strokeWidth="2" opacity="0.55" />
      <g stroke={p.ink} strokeWidth="2" fill={p.paper}>
        <rect x="440" y="72" width="12" height="46" />
        <rect x="456" y="62" width="14" height="56" />
        <rect x="474" y="80" width="10" height="38" />
      </g>
      <g fill="none" stroke={p.accent} strokeWidth="2">
        <path d="M498 92c0-18 12-30 26-30s26 12 26 30-12 30-26 30-26-12-26-30Z" />
        <path d="M524 148v28" />
      </g>
      <path d="M56 190h72v34H56Z" fill={p.paper} stroke={p.ink} strokeWidth="1.5" />
      <path d="M68 202h48M68 210h34" stroke={p.accent} strokeWidth="1.5" opacity="0.6" />

      <path d="M88 308h424v18H88Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
      <path d="M88 326h424v12H88Z" fill={p.ink} opacity="0.12" />
      <path d="M112 338h12v62h-12Zm368 0h12v62h-12Z" fill={p.ink} opacity="0.8" />

      <g>
        <rect x="210" y="220" width="150" height="88" rx="8" fill={p.paper} stroke={p.ink} strokeWidth="2.5" />
        <rect x="224" y="234" width="122" height="54" rx="4" fill={p.ink} />
        <path d="M236 250h96m-96 12h70m-70 12h84" stroke={p.pop} strokeWidth="2" opacity="0.65" />
        <path d="M258 308h56v10h-56Z" fill={p.ink} opacity="0.65" />
        <path d="M240 318h90" stroke={p.ink} strokeWidth="3" />
      </g>
      <g fill={p.paper} stroke={p.ink} strokeWidth="1.8">
        <rect x="378" y="286" width="58" height="22" rx="4" transform="rotate(-4 378 286)" />
        <path d="M390 294h32m-32 7h20" stroke={p.accent} strokeWidth="1.2" />
      </g>
      <g>
        <path d="M128 286c0-10 7-17 17-17s17 7 17 17v10h-34Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M162 290c9 0 9 12 0 12" fill="none" stroke={p.ink} strokeWidth="2" />
        <path d="M136 258c-6-8 7-8 1-16m14 16c-6-8 7-8 1-16" stroke={p.ink} strokeWidth="1.2" opacity="0.35" fill="none" />
      </g>
      <g>
        <path d="M466 278c0-12 8-21 20-21s20 9 20 21v14h-40Z" fill={p.accent} opacity="0.85" />
        <path d="M506 284c10 0 10 14 0 14" fill="none" stroke={p.ink} strokeWidth="2" />
      </g>
      <g fill={p.ink}>
        <circle cx="168" cy="270" r="24" fill="#C98C5A" />
        <path d="M145 269c-1-22 9-35 23-35 15 0 25 13 24 35-6-9-14-14-24-14s-18 5-23 14Z" />
        <path d="M142 296c16-10 36-10 52 0l5 13h-62Z" fill={p.accent} />
        <circle cx="160" cy="270" r="1.6" fill={p.ink} />
        <circle cx="176" cy="270" r="1.6" fill={p.ink} />
      </g>
      <g fill={p.ink}>
        <circle cx="300" cy="258" r="24" fill="#E7BC93" />
        <path d="M277 257c-1-22 9-35 23-35 15 0 25 13 24 35-6-9-14-14-24-14s-18 5-23 14Z" />
        <path d="M274 288c16-10 36-10 52 0l5 21h-62Z" fill={p.paper} stroke={p.ink} strokeWidth="1.5" />
        <circle cx="292" cy="258" r="1.6" fill={p.ink} />
        <circle cx="308" cy="258" r="1.6" fill={p.ink} />
        <path d="M294 266c3 2 6 2 9 0" stroke={p.ink} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="432" cy="262" r="23" fill="#B5744D" />
        <path d="M409 261c-1-21 9-34 23-34 13 0 23 13 22 34-3-9-9-14-15-17-6 9-17 14-30 17Z" fill={p.ink} />
        <path d="M405 296c16-11 38-11 54 0l4 13h-62Z" fill={p.ink} opacity="0.85" />
        <circle cx="424" cy="262" r="1.6" fill={p.ink} />
        <circle cx="440" cy="262" r="1.6" fill={p.ink} />
      </g>
      <path d="M62 352h478" stroke={p.ink} strokeWidth="1.4" opacity="0.2" />
    </Frame>
  )
}

function Hall({ alt }) {
  const p = palettes.hall
  return (
    <Frame variant="hall" alt={alt} palette={p}>
      <rect x="0" y="0" width="600" height="328" fill={p.paper} />
      <rect x="0" y="328" width="600" height="122" fill={p.ink} />
      <rect x="40" y="345" width="520" height="16" fill={p.accent} opacity="0.8" />
      <path d="M0 104h600" stroke={p.ink} strokeWidth="1.2" opacity="0.18" />
      <path d="M26 78c88 42 176 42 274 6 96-35 192-31 274 10" fill="none" stroke={p.ink} strokeWidth="1.6" />
      {[58, 118, 178, 238, 298, 358, 418, 478, 538].map((x, i) => (
        <path
          key={x}
          d={`M${x} ${84 + Math.abs(300 - x) * 0.06}l16 4-8 20Z`}
          fill={i % 3 === 0 ? p.accent : i % 3 === 1 ? p.ink : p.pop}
        />
      ))}
      <g transform="translate(494 180) rotate(6)">
        <path d="M0-58C18-36 38-18 46 0 36 26 20 45 0 62-20 45-36 26-46 0-38-18-18-36 0-58Z" fill={p.accent} stroke={p.ink} strokeWidth="2" />
        <path d="M0-34C10-20 22-10 27 0 21 14 12 26 0 36-12 26-21 14-27 0-22-10-10-20 0-34Z" fill={p.pop} stroke={p.ink} strokeWidth="1.6" />
        <path d="M0-16 12 0 0 18-12 0Z" fill={p.ink} />
      </g>
      <g>
        <rect x="48" y="190" width="86" height="58" rx="8" fill={p.ink} />
        <rect x="58" y="200" width="66" height="38" rx="4" fill={p.pop} opacity="0.8" />
        <path d="M72 214h38m-38 9h26" stroke={p.ink} strokeWidth="2" opacity="0.55" />
        <path d="M72 248v34m40-34v34" stroke={p.ink} strokeWidth="3" />
        <path d="M130 220c20-8 31 3 38 18" fill="none" stroke={p.accent} strokeWidth="2" />
        <path d="M168 238c-6 8-13 11-20 9" fill="none" stroke={p.ink} strokeWidth="3" strokeLinecap="round" />
        <circle cx="151" cy="242" r="4" fill={p.ink} />
      </g>
      <g>
        <path d="M88 306h424v20H88Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M88 326h424v14H88Z" fill={p.accent} opacity="0.7" />
        <path d="M104 340v52m392-52v52" stroke={p.ink} strokeWidth="4" />
      </g>
      <g>
        <ellipse cx="158" cy="304" rx="26" ry="7" fill={p.pop} />
        <path d="M132 304c2-11 12-17 26-17s24 6 26 17Z" fill={p.ink} opacity="0.86" />
        <path d="M146 294c7 3 18 3 25 0" stroke={p.accent} strokeWidth="1.4" />
        <ellipse cx="244" cy="304" rx="26" ry="7" fill={p.pop} />
        <path d="M218 304c2-11 12-17 26-17s24 6 26 17Z" fill={p.ink} opacity="0.86" />
        <ellipse cx="354" cy="304" rx="26" ry="7" fill={p.pop} />
        <path d="M328 304c2-11 12-17 26-17s24 6 26 17Z" fill={p.ink} opacity="0.86" />
        <ellipse cx="454" cy="304" rx="24" ry="6" fill={p.pop} />
        <path d="M430 304c2-10 11-16 24-16s22 6 24 16Z" fill={p.ink} opacity="0.86" />
      </g>
      <g>
        <circle cx="166" cy="234" r="21" fill="#C98C5A" />
        <path d="M145 233c-1-20 8-32 21-32 14 0 22 12 21 32-4-8-12-13-21-13s-17 5-21 13Z" fill={p.ink} />
        <path d="M141 289c17-11 37-11 52 0l4 17h-60Z" fill={p.accent} />
        <path d="M162 258c3 2 6 2 9 0" stroke={p.ink} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="278" cy="226" r="23" fill="#B5744D" />
        <path d="M255 225c-1-21 9-33 23-33 13 0 24 12 22 33-3-8-9-14-15-17-6 9-17 14-30 17Z" fill={p.ink} />
        <path d="M252 289c17-12 39-12 55 0l4 17h-63Z" fill={p.paper} stroke={p.ink} strokeWidth="1.5" />
        <path d="M268 249c3 2 6 2 9 0" stroke={p.ink} strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="254" cy="238" r="2" fill={p.pop} />
        <circle cx="302" cy="238" r="2" fill={p.pop} />
      </g>
      <g>
        <circle cx="386" cy="232" r="22" fill="#E7BC93" />
        <path d="M364 231c-1-20 9-33 22-33 14 0 23 13 22 33-5-9-13-14-22-14s-17 5-22 14Z" fill={p.ink} />
        <path d="M361 289c16-10 35-10 50 0l5 17h-60Z" fill={p.ink} opacity="0.82" />
        <path d="M376 254c3 2 6 2 9 0" stroke={p.ink} strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M360 264c14 10 38 10 52 0" fill="none" stroke={p.accent} strokeWidth="2" />
      </g>
      <g>
        <circle cx="454" cy="240" r="19" fill="#A86743" />
        <path d="M436 239c-1-17 7-28 19-28 11 0 19 11 18 28-3-7-9-12-18-12s-15 5-18 12Z" fill={p.ink} />
        <path d="M433 289c14-9 30-9 44 0l4 17h-52Z" fill={p.paper} stroke={p.ink} strokeWidth="1.5" />
        <path d="M447 256c2 2 5 2 7 0" stroke={p.ink} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </g>
      <g stroke={p.ink} strokeWidth="2" fill="none" opacity="0.6">
        <path d="M64 148h24m-24 9h16" />
        <path d="M520 280h30m-30 8h20" />
      </g>
      <g fill={p.accent}>
        <circle cx="106" cy="96" r="3" />
        <circle cx="322" cy="72" r="2.5" />
        <circle cx="580" cy="122" r="3" />
      </g>
    </Frame>
  )
}

function Network({ alt }) {
  const p = palettes.network
  const nodes = [
    { x: 118, y: 118, r: 27, icon: 'building' },
    { x: 286, y: 82, r: 24, icon: 'cap' },
    { x: 454, y: 126, r: 26, icon: 'house' },
    { x: 512, y: 270, r: 24, icon: 'globe' },
    { x: 394, y: 360, r: 27, icon: 'people' },
    { x: 224, y: 344, r: 24, icon: 'heart' },
    { x: 96, y: 260, r: 25, icon: 'leaf' },
  ]
  return (
    <Frame variant="network" alt={alt} palette={p}>
      <g fill="none" stroke={p.ink} strokeWidth="1.4" strokeDasharray="5 7" opacity="0.55">
        <path d="M118 118 286 82 454 126 512 270 394 360 224 344 96 260Z" />
        <path d="M118 118 300 216 454 126M96 260 300 216 512 270M224 344 300 216 394 360" />
      </g>
      <g>
        <circle cx="300" cy="216" r="48" fill={p.accent} />
        <circle cx="300" cy="216" r="58" fill="none" stroke={p.accent} strokeWidth="1.4" opacity="0.4" strokeDasharray="4 8" />
        <path d="M300 186 326 216 312 244 300 254 288 244 274 216Z" fill={p.bg} />
        <path d="M300 200 312 216 306 232 300 238 294 232 288 216Z" fill={p.accent} />
        <circle cx="300" cy="216" r="3" fill={p.ink} />
      </g>
      {nodes.map((node) => (
        <g key={`${node.x}-${node.y}`}>
          <circle cx={node.x} cy={node.y} r={node.r + 7} fill={p.ink} opacity="0.08" />
          <circle cx={node.x} cy={node.y} r={node.r} fill={p.paper} stroke={p.ink} strokeWidth="1.8" />
          <g transform={`translate(${node.x} ${node.y})`} stroke={p.ink} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {node.icon === 'building' && <path d="M-9 8v-16h11v16M2 8v-9h7v9M-12 8h24M-6-2h5m-5 5h5M5 4h1" />}
            {node.icon === 'cap' && <path d="M-12-2 0-8l12 6-12 6ZM-7 2v7c4 3 10 3 14 0V2" />}
            {node.icon === 'house' && <path d="M-11 0 0-10 11 0M-8 0v10h16V0M-2 10V3h4v7" />}
            {node.icon === 'globe' && <path d="M-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0ZM0-9c-3 5-3 13 0 18M0-9c3 5 3 13 0 18M-9 0h18" />}
            {node.icon === 'people' && <path d="M-10 8c0-5 4-8 7-8s7 3 7 8M-3-4a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 8c0-4 3-6 6-6s6 2 6 6M10-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />}
            {node.icon === 'heart' && <path d="M0 9C-8 3-11-1-11-5c0-4 5-6 8-3l3 3 3-3c3-3 8-1 8 3 0 4-3 8-11 14Z" />}
            {node.icon === 'leaf' && <path d="M-8 8C-8-4 2-10 10-10c0 8-6 18-18 18M-8 8 4-4" />}
          </g>
        </g>
      ))}
      <g fill={p.accent}>
        <circle cx="188" cy="168" r="2.5" />
        <circle cx="400" cy="190" r="2" />
        <circle cx="356" cy="282" r="2.5" />
        <circle cx="164" cy="304" r="2" />
      </g>
      <g stroke={p.ink} strokeWidth="1" opacity="0.15">
        <path d="M70 70h460M70 90h460M70 110h460M70 130h460M70 150h460M70 170h460M70 190h460M70 210h460M70 230h460M70 250h460M70 270h460M70 290h460M70 310h460M70 330h460M70 350h460M70 370h460M70 390h460" />
      </g>
      <g transform="translate(470 60) rotate(8)" opacity="0.7">
        <path d="M0-30C10-18 20-9 24 0 19 14 11 23 0 32-11 23-19 14-24 0-20-9-10-18 0-30Z" fill="none" stroke={p.accent} strokeWidth="1.5" />
        <path d="M0-14 8 0 0 14-8 0Z" fill="none" stroke={p.accent} strokeWidth="1.2" />
      </g>
    </Frame>
  )
}

function Welfare({ alt }) {
  const p = palettes.welfare
  return (
    <Frame variant="welfare" alt={alt} palette={p}>
      <rect x="350" y="42" width="208" height="170" rx="8" fill={p.pop} opacity="0.28" />
      <rect x="350" y="42" width="208" height="170" rx="8" fill="none" stroke={p.ink} strokeWidth="2" />
      <path d="M454 42v170M350 127h208" stroke={p.ink} strokeWidth="2" opacity="0.5" />
      <circle cx="512" cy="84" r="24" fill={p.pop} opacity="0.8" />
      <path d="M370 190c20-30 38-38 56-40-6 20-22 38-56 40Z" fill={p.ink} opacity="0.15" />
      <path d="M330 120 260 190h140Z" fill={p.pop} opacity="0.16" />
      <g>
        <circle cx="128" cy="86" r="30" fill={p.accent} opacity="0.12" />
        <path d="M128 103c-10-7-14-12-14-18 0-5 6-8 10-4l4 4 4-4c4-4 10-1 10 4 0 6-4 11-14 18Z" fill={p.accent} />
      </g>
      <g>
        <path d="M64 312h472v18H64Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M64 330h472v12H64Z" fill={p.ink} opacity="0.12" />
        <path d="M90 342h12v68H90Zm410 0h12v68h-12Z" fill={p.ink} opacity="0.8" />
      </g>
      <g>
        <path d="M244 266c0-22 15-37 35-37s35 15 35 37v46h-70Z" fill={p.accent} />
        <circle cx="279" cy="238" r="29" fill="#C98C5A" />
        <path d="M251 236c0-26 12-41 28-41s29 16 28 41c-7-13-17-20-28-20s-21 7-28 20Z" fill={p.ink} />
        <path d="M265 246c3 2 7 2 10 0m10 0c3 2 7 2 10 0" stroke={p.ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M271 256c5 3 11 3 16 0" stroke={p.ink} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M246 260c-12 12-18 24-18 38" fill="none" stroke={p.ink} strokeWidth="8" strokeLinecap="round" opacity="0.7" />
        <path d="M312 260c18 6 30 18 32 34" fill="none" stroke={p.ink} strokeWidth="8" strokeLinecap="round" opacity="0.7" />
        <path d="M329 288c9 0 15 6 15 14s-7 13-16 13" fill="none" stroke={p.ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M238 246c-8-4-14-12-14-22" fill="none" stroke={p.ink} strokeWidth="5" strokeLinecap="round" />
        <circle cx="222" cy="222" r="7" fill={p.ink} />
      </g>
      <g>
        <path d="M214 288c0-8 6-14 14-14h20v30h-28Z" fill={p.ink} />
        <path d="M218 278h22l-2 18h-18Z" fill={p.pop} opacity="0.8" />
        <path d="M257 296c0-8 5-13 13-13s13 5 13 13v6h-26Z" fill={p.paper} stroke={p.ink} strokeWidth="1.5" />
        <path d="M283 300c7 0 7 9 0 9" fill="none" stroke={p.ink} strokeWidth="1.5" />
        <path d="M269 283c-5-7 6-7 1-14" stroke={p.ink} strokeWidth="1.1" opacity="0.35" fill="none" />
      </g>
      <g>
        <rect x="336" y="294" width="70" height="22" rx="3" fill={p.paper} stroke={p.ink} strokeWidth="1.6" transform="rotate(-3 336 294)" />
        <path d="M348 301h44m-44 6h30" stroke={p.accent} strokeWidth="1.2" />
      </g>
      <g transform="translate(430 278)">
        <path d="M-10 22c-8-22 5-38 20-38s24 16 20 38Z" fill={p.ink} opacity="0.85" />
        <path d="M10-16v-14" stroke={p.ink} strokeWidth="2" />
        <path d="M-4-30c0-8 5-13 12-13s12 5 12 13-5 13-12 13S-4-22-4-30Z" fill={p.paper} stroke={p.ink} strokeWidth="1.4" />
      </g>
      <g stroke={p.ink} strokeWidth="1.2" opacity="0.3" fill="none">
        <path d="M64 372h472M64 386h472M64 400h472" />
      </g>
    </Frame>
  )
}

function Station({ alt }) {
  const p = palettes.station
  return (
    <Frame variant="station" alt={alt} palette={p}>
      <rect x="0" y="42" width="196" height="272" rx="8" fill={p.ink} />
      <rect x="18" y="62" width="160" height="104" rx="5" fill={p.paper} opacity="0.85" />
      <rect x="18" y="62" width="160" height="104" rx="5" fill="none" stroke={p.ink} strokeWidth="2" />
      <path d="M98 62v104M18 114h160" stroke={p.ink} strokeWidth="2" opacity="0.5" />
      <circle cx="58" cy="90" r="13" fill={p.pop} opacity="0.7" />
      <path d="M18 194h160v70H18Z" fill={p.accent} opacity="0.85" />
      <path d="M58 194v70m60-70v70" stroke={p.paper} strokeWidth="4" opacity="0.8" />
      <circle cx="126" cy="230" r="4" fill={p.paper} />
      <path d="M0 330h600" stroke={p.ink} strokeWidth="3" />
      <path d="M0 346h600" stroke={p.pop} strokeWidth="8" />
      <path d="M0 360h600" stroke={p.ink} strokeWidth="2" opacity="0.4" />
      <path d="M228 172c0-62 34-102 84-102s84 40 84 102" fill="none" stroke={p.ink} strokeWidth="5" />
      <path d="M240 172h144" stroke={p.ink} strokeWidth="4" />
      <path d="M248 172v-2m128 2v-2" stroke={p.ink} strokeWidth="3" />
      <g transform="translate(314 106)">
        <circle cx="0" cy="0" r="30" fill={p.paper} stroke={p.ink} strokeWidth="3" />
        <path d="M0 0V-17M0 0l12 8" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="0" r="3" fill={p.ink} />
      </g>
      <path d="M228 174v150M372 174v150" stroke={p.ink} strokeWidth="4" opacity="0.65" />
      <g>
        <circle cx="296" cy="236" r="27" fill="#C98C5A" />
        <path d="M269 234c0-24 12-38 27-38s27 14 27 38c-6-12-16-19-27-19s-21 7-27 19Z" fill={p.ink} />
        <path d="M258 330c6-43 20-64 38-64s32 21 38 64Z" fill={p.accent} />
        <path d="M272 300c10 6 30 6 40 0" stroke={p.paper} strokeWidth="4" />
        <path d="M280 244c3 2 6 2 9 0m14 0c3 2 6 2 9 0" stroke={p.ink} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M291 254c4 2 8 2 12 0" stroke={p.ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="440" cy="238" r="27" fill="#E7BC93" />
        <path d="M413 237c0-24 12-39 27-39s27 15 27 39c-6-12-16-19-27-19s-21 7-27 19Z" fill={p.ink} />
        <path d="M405 330c6-43 18-64 35-64s29 21 35 64Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M418 300c13 7 31 7 44 0" stroke={p.accent} strokeWidth="5" />
        <path d="M425 246c3 2 6 2 9 0m14 0c3 2 6 2 9 0" stroke={p.ink} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M436 256c4 2 8 2 12 0" stroke={p.ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M466 296c15 2 22 14 22 28" fill="none" stroke={p.ink} strokeWidth="7" strokeLinecap="round" opacity="0.7" />
      </g>
      <g>
        <rect x="350" y="300" width="58" height="36" rx="5" fill={p.ink} />
        <path d="M364 300v-14h30v14" fill="none" stroke={p.ink} strokeWidth="4" />
        <path d="M380 336v8m-8 0h16" stroke={p.ink} strokeWidth="3" />
        <circle cx="362" cy="336" r="3" fill={p.paper} />
      </g>
      <g>
        <path d="M520 186v144" stroke={p.ink} strokeWidth="4" />
        <path d="M520 186c-18 0-28 10-28 26s10 26 28 26" fill={p.pop} stroke={p.ink} strokeWidth="2" />
        <path d="M526 206h20m-20 9h13" stroke={p.ink} strokeWidth="2" opacity="0.55" />
      </g>
      <g fill={p.accent}>
        <path d="M206 96c8-6 18-4 22 4-8 4-17 3-22-4Z" />
        <path d="M522 74c8-6 18-4 22 4-8 4-17 3-22-4Z" />
        <path d="M548 132c6-4 13-3 16 3-6 3-12 2-16-3Z" />
      </g>
      <g fill={p.pop}>
        <path d="M228 132c5-4 11-3 14 2-5 3-11 2-14-2Z" />
        <path d="M180 214c6-5 13-4 16 3-6 3-12 2-16-3Z" />
        <path d="M492 98c6-5 13-4 16 3-6 3-12 2-16-3Z" />
      </g>
    </Frame>
  )
}

function Laptop({ alt }) {
  const p = palettes.laptop
  return (
    <Frame variant="laptop" alt={alt} palette={p}>
      <rect x="42" y="46" width="186" height="132" rx="8" fill={p.paper} stroke={p.ink} strokeWidth="2" />
      <path d="M135 46v132M42 112h186" stroke={p.ink} strokeWidth="1.6" opacity="0.4" />
      <circle cx="182" cy="78" r="17" fill={p.accent} />
      <path d="M108 152c18-24 34-30 52-32-7 18-22 32-52 32Z" fill={p.ink} opacity="0.45" />
      <path d="M42 36c20 34 20 60 0 94M228 36c-20 34-20 60 0 94" fill="none" stroke={p.accent} strokeWidth="1.2" opacity="0.35" />
      <path d="M420 60c0-12 8-20 20-20s20 8 20 20v40h-40Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
      <path d="M440 40v-10m-22 18-10-8m54 8 10-8" stroke={p.ink} strokeWidth="1.4" opacity="0.6" />
      <path d="M452 100v22" stroke={p.ink} strokeWidth="2" opacity="0.5" />
      <g transform="translate(510 86)">
        <path d="M-18 88c-10-46 6-76 18-76s28 30 18 76Z" fill={p.paper} stroke={p.ink} strokeWidth="1.5" opacity="0.9" />
        <path d="M0 12v-30" stroke={p.ink} strokeWidth="2" />
        <path d="M0-30c-14-12-24-12-32-4 6 12 18 16 32 4Zm0 0c14-12 24-12 32-4-6 12-18 16-32 4Z" fill={p.accent} opacity="0.8" />
      </g>
      <g>
        <rect x="96" y="336" width="408" height="46" rx="16" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M96 356h408" stroke={p.ink} strokeWidth="1" opacity="0.2" />
        <path d="M112 382v18m376-18v18" stroke={p.ink} strokeWidth="5" opacity="0.7" />
        <path d="M126 336c0-42 18-70 40-70h268c22 0 40 28 40 70" fill={p.paper} stroke={p.ink} strokeWidth="2" opacity="0.85" />
        <path d="M140 322c0-34 14-56 32-56h256c18 0 32 22 32 56" fill={p.accent} opacity="0.25" />
      </g>
      <g>
        <circle cx="300" cy="246" r="31" fill="#C98C5A" />
        <path d="M269 244c0-27 14-43 31-43s31 16 31 43c-7-15-18-23-31-23s-24 8-31 23Z" fill={p.ink} />
        <path d="M256 336c6-44 22-64 44-64s38 20 44 64Z" fill={p.accent} />
        <path d="M272 310c18 10 38 10 56 0" stroke={p.paper} strokeWidth="4" />
        <path d="M285 254c3 2 7 2 10 0m10 0c3 2 7 2 10 0" stroke={p.ink} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M293 264c4 3 10 3 14 0" stroke={p.ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(300 296) rotate(-3)">
        <rect x="-72" y="-52" width="144" height="88" rx="7" fill={p.ink} stroke={p.paper} strokeWidth="2" />
        <rect x="-62" y="-42" width="124" height="64" rx="3" fill={p.paper} opacity="0.92" />
        <g fill={p.accent} opacity="0.8">
          <rect x="-55" y="-35" width="30" height="18" rx="3" />
          <rect x="-18" y="-35" width="30" height="18" rx="3" fill={p.pop} />
          <rect x="19" y="-35" width="38" height="18" rx="3" />
          <rect x="-55" y="-11" width="30" height="18" rx="3" fill={p.pop} />
          <rect x="-18" y="-11" width="30" height="18" rx="3" />
          <rect x="19" y="-11" width="38" height="18" rx="3" fill={p.accent} />
        </g>
        <path d="M-34 78h68" stroke={p.paper} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
      <g>
        <ellipse cx="500" cy="318" rx="22" ry="6" fill={p.paper} opacity="0.7" />
        <path d="M478 318c2-8 10-13 22-13s20 5 22 13Z" fill={p.paper} />
        <path d="M488 310c6 3 18 3 24 0" stroke={p.accent} strokeWidth="1.4" />
      </g>
      <g fill={p.accent}>
        <circle cx="82" cy="210" r="2.5" />
        <circle cx="106" cy="214" r="2" />
        <circle cx="530" cy="220" r="2.5" />
      </g>
    </Frame>
  )
}

function Field({ alt }) {
  const p = palettes.field
  return (
    <Frame variant="field" alt={alt} palette={p}>
      <circle cx="474" cy="138" r="66" fill={p.accent} opacity="0.92" />
      <circle cx="474" cy="138" r="82" fill="none" stroke={p.accent} strokeWidth="1.2" opacity="0.35" strokeDasharray="4 9" />
      <path d="M0 318c96-22 198-26 300-8 108 20 206 18 300 0v140H0Z" fill={p.paper} opacity="0.1" />
      <path d="M0 318c96-22 198-26 300-8 108 20 206 18 300 0" fill="none" stroke={p.ink} strokeWidth="1.5" opacity="0.4" />
      <g opacity="0.55" stroke={p.ink} strokeWidth="1.2" fill="none">
        <path d="M-10 66c86 46 174 46 268 10 96-37 188-31 282 8" />
        {[46, 106, 166, 226, 286, 346, 406, 466, 526, 586].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={78 + Math.abs(300 - x) * 0.05} r="3" fill={p.accent} stroke="none" />
            <circle cx={x} cy={78 + Math.abs(300 - x) * 0.05} r="8" fill={p.accent} stroke="none" opacity="0.18" />
          </g>
        ))}
      </g>
      <g>
        <rect x="382" y="210" width="170" height="112" rx="6" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M382 210h170l-24-36H406Z" fill={p.accent} />
        <path d="M402 246h130" stroke={p.ink} strokeWidth="2" opacity="0.3" />
        <rect x="416" y="266" width="44" height="56" fill={p.ink} opacity="0.6" />
        <rect x="474" y="266" width="44" height="56" fill={p.ink} opacity="0.4" />
        <g fill={p.accent}>
          <circle cx="394" cy="184" r="5" />
          <circle cx="426" cy="184" r="5" />
          <circle cx="458" cy="184" r="5" />
          <circle cx="490" cy="184" r="5" />
          <circle cx="522" cy="184" r="5" />
        </g>
      </g>
      <g>
        <path d="M46 288h90v82H46Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M38 288h106l-16-42H54Z" fill={p.accent} />
        <path d="M54 246h74M68 246l7-30h38l7 30" fill="none" stroke={p.ink} strokeWidth="2" opacity="0.6" />
        <path d="M52 300h78" stroke={p.ink} strokeWidth="1.2" opacity="0.3" />
        <path d="M58 310h26v22H58Z" fill={p.accent} opacity="0.8" />
        <path d="M58 310h26m-26 8h26" stroke={p.paper} strokeWidth="2" opacity="0.7" />
      </g>
      <g>
        <path d="M176 298h88v72h-88Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M168 298h104l-15-38h-74Z" fill={p.accent} opacity="0.9" />
        <path d="M190 260h60" stroke={p.ink} strokeWidth="2" opacity="0.6" />
        <path d="M188 312h64M188 322h46" stroke={p.ink} strokeWidth="1.2" opacity="0.35" />
        <path d="M194 330h22v28h-22Z" fill={p.ink} opacity="0.35" />
      </g>
      <g>
        <path d="M286 306h80v64h-80Z" fill={p.paper} stroke={p.ink} strokeWidth="2" />
        <path d="M278 306h96l-14-34h-68Z" fill={p.accent} opacity="0.75" />
        <path d="M296 320h58M296 330h40" stroke={p.ink} strokeWidth="1.2" opacity="0.35" />
      </g>
      <g fill={p.ink}>
        {[
          [100, 336, 12],
          [154, 340, 14],
          [214, 334, 13],
          [256, 344, 15],
          [330, 348, 13],
          [370, 338, 15],
          [440, 346, 16],
          [478, 340, 13],
          [516, 350, 15],
          [550, 340, 12],
          [590, 346, 14],
        ].map(([x, y, r]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y - r * 1.6} r={r * 0.55} />
            <path d={`M${x - r} ${y + r * 1.5}c0-${r * 1.2} ${r * 0.5}-${r * 1.8} ${r}-${r * 1.8}s${r} ${r * 0.6} ${r} ${r * 1.8}Z`} />
          </g>
        ))}
      </g>
      <g transform="translate(84 100) rotate(-8)" opacity="0.9">
        <path d="M0-48C16-30 34-14 42 0 32 22 18 38 0 52-18 38-32 22-42 0-34-14-16-30 0-48Z" fill={p.accent} stroke={p.ink} strokeWidth="2" />
        <path d="M0-28C9-16 18-8 23 0 18 12 10 22 0 30-10 22-18 12-23 0-18-8-9-16 0-28Z" fill={p.paper} />
        <path d="M0-14 8 0 0 14-8 0Z" fill={p.ink} />
        <path d="M0 52c8 18-4 28 4 46" fill="none" stroke={p.ink} strokeWidth="1.6" opacity="0.7" />
      </g>
    </Frame>
  )
}

function Together({ alt }) {
  const p = palettes.together
  return (
    <Frame variant="together" alt={alt} palette={p}>
      <circle cx="300" cy="198" r="154" fill={p.pop} opacity="0.55" />
      <circle cx="300" cy="198" r="174" fill="none" stroke={p.accent} strokeWidth="1.3" strokeDasharray="4 10" opacity="0.55" />
      <path d="M28 108c80-52 162-70 272-70s194 18 272 70" fill="none" stroke={p.ink} strokeWidth="1.2" opacity="0.25" />
      <g fill={p.accent}>
        {[74, 142, 214, 300, 386, 458, 526].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={58 + Math.abs(300 - x) * 0.07} r="4" />
            <circle cx={x} cy={58 + Math.abs(300 - x) * 0.07} r="10" opacity="0.18" />
          </g>
        ))}
      </g>
      <g transform="translate(492 112) rotate(7)">
        <path d="M0-38C13-24 27-11 32 0 26 18 14 30 0 40-14 30-26 18-32 0-27-11-13-24 0-38Z" fill={p.accent} stroke={p.ink} strokeWidth="1.5" />
        <path d="M0-20 10 0 0 20-10 0Z" fill={p.paper} />
      </g>
      <g>
        <path d="M60 390c26-44 54-66 86-66s60 22 86 66Z" fill={p.ink} opacity="0.1" />
        <circle cx="146" cy="298" r="30" fill="#C98C5A" />
        <path d="M116 296c0-27 13-43 30-43s30 16 30 43c-7-14-18-22-30-22s-23 8-30 22Z" fill={p.ink} />
        <path d="M120 390c5-48 16-70 26-70s21 22 26 70Z" fill={p.accent} />
        <path d="M129 342c11 6 23 6 34 0" stroke={p.paper} strokeWidth="3" />
        <circle cx="137" cy="300" r="1.8" fill={p.ink} />
        <circle cx="155" cy="300" r="1.8" fill={p.ink} />
        <path d="M139 310c4 3 8 3 12 0" stroke={p.ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="252" cy="286" r="32" fill="#E7BC93" />
        <path d="M220 284c0-28 14-45 32-45s32 17 32 45c-8-15-19-23-32-23s-24 8-32 23Z" fill={p.ink} />
        <path d="M216 390c6-50 18-74 36-74s30 24 36 74Z" fill={p.paper} stroke={p.ink} strokeWidth="1.5" />
        <path d="M230 338c14 8 30 8 44 0" stroke={p.pop} strokeWidth="4" />
        <circle cx="242" cy="288" r="1.8" fill={p.ink} />
        <circle cx="262" cy="288" r="1.8" fill={p.ink} />
        <path d="M245 298c4 3 9 3 14 0" stroke={p.ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="350" cy="272" r="33" fill="#A86743" />
        <path d="M317 270c0-29 15-46 33-46s33 17 33 46c-8-16-20-24-33-24s-25 8-33 24Z" fill={p.ink} />
        <path d="M312 390c6-54 19-80 38-80s32 26 38 80Z" fill={p.ink} />
        <path d="M330 330c13 8 27 8 40 0" stroke={p.pop} strokeWidth="4" />
        <path d="M337 286c4 3 8 3 12 0m14 0c4 3 8 3 12 0" stroke={p.ink} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M343 296c5 3 10 3 15 0" stroke={p.ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M326 330c-12 4-20 14-22 28" fill="none" stroke={p.ink} strokeWidth="6" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="446" cy="292" r="29" fill="#B5744D" />
        <path d="M417 290c0-26 13-42 29-42s29 16 29 42c-4-13-13-20-22-23-5 12-19 19-36 23Z" fill={p.ink} />
        <path d="M413 390c6-48 17-70 33-70s27 22 33 70Z" fill={p.accent} />
        <path d="M427 336c13 7 25 7 38 0" stroke={p.paper} strokeWidth="3" />
        <circle cx="436" cy="294" r="1.8" fill={p.ink} />
        <circle cx="456" cy="294" r="1.8" fill={p.ink} />
        <path d="M439 304c4 3 8 3 12 0" stroke={p.ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="416" cy="304" r="2.5" fill={p.pop} />
        <circle cx="476" cy="304" r="2.5" fill={p.pop} />
      </g>
      <g>
        <circle cx="530" cy="306" r="26" fill="#D39A68" />
        <path d="M504 304c0-23 11-37 26-37s26 14 26 37c-5-12-14-19-26-19s-21 7-26 19Z" fill={p.ink} />
        <path d="M500 390c5-42 14-62 30-62s25 20 30 62Z" fill={p.accent} />
        <path d="M514 342c11 6 21 6 32 0" stroke={p.paper} strokeWidth="3" />
        <circle cx="521" cy="308" r="1.6" fill={p.ink} />
        <circle cx="539" cy="308" r="1.6" fill={p.ink} />
        <path d="M524 317c4 2 8 2 12 0" stroke={p.ink} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="198" cy="340" r="20" fill="#EFC39A" />
        <path d="M178 339c0-18 9-29 20-29s20 11 20 29c-4-9-11-14-20-14s-16 5-20 14Z" fill={p.ink} />
        <path d="M177 390c4-26 10-38 21-38s17 12 21 38Z" fill={p.pop} />
        <circle cx="192" cy="341" r="1.3" fill={p.ink} />
        <circle cx="204" cy="341" r="1.3" fill={p.ink} />
      </g>
      <g>
        <circle cx="402" cy="348" r="18" fill="#C98C5A" />
        <path d="M384 347c0-16 8-26 18-26s18 10 18 26c-4-8-10-13-18-13s-14 5-18 13Z" fill={p.ink} />
        <path d="M382 390c4-24 10-34 20-34s16 10 20 34Z" fill={p.paper} stroke={p.ink} strokeWidth="1.4" />
        <circle cx="396" cy="349" r="1.2" fill={p.ink} />
        <circle cx="408" cy="349" r="1.2" fill={p.ink} />
      </g>
      <g fill={p.accent}>
        <circle cx="90" cy="90" r="3" />
        <circle cx="184" cy="54" r="2.5" />
        <circle cx="556" cy="208" r="3" />
        <circle cx="558" cy="78" r="2" />
      </g>
      <g fill={p.pop}>
        <circle cx="70" cy="230" r="2.5" />
        <circle cx="196" cy="110" r="2" />
        <circle cx="566" cy="330" r="2.5" />
      </g>
    </Frame>
  )
}

const scenes = {
  kitchen: Kitchen,
  hall: Hall,
  network: Network,
  welfare: Welfare,
  station: Station,
  laptop: Laptop,
  field: Field,
  together: Together,
}

// Cropped 4:3 views of the same illustration — used for the extra carousel
// slides until the committee swaps in real event photos.
const focusViewBoxes = {
  full: '0 0 600 450',
  left: '40 80 380 285',
  center: '110 60 380 285',
  right: '180 95 380 285',
}

export default function HistoryArt({ variant = 'kitchen', alt = '', focus = 'full' }) {
  const rawId = useId()
  const idPrefix = `history-${variant}-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const Scene = scenes[variant] ?? Kitchen
  return (
    <ArtFrameContext.Provider
      value={{ idPrefix, viewBox: focusViewBoxes[focus] ?? focusViewBoxes.full }}
    >
      <Scene alt={alt} />
    </ArtFrameContext.Provider>
  )
}
