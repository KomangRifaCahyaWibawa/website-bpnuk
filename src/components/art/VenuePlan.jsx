import { venueZones } from '../../data/festival'

const toneStyles = {
  yellow: 'bg-marigold text-navy',
  red: 'bg-crimson text-paper',
  cream: 'bg-paper text-navy',
}

export default function VenuePlan() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
      <div className="relative overflow-hidden rounded-[1.5rem] border border-ink/15 bg-sand">
        <svg
          viewBox="0 0 600 420"
          className="h-auto w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <pattern id="venue-dots" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="1.3" cy="1.3" r="1" fill="#0B1033" opacity="0.1" />
            </pattern>
          </defs>
          <rect width="600" height="420" fill="#E8DDC7" />
          <rect width="600" height="420" fill="url(#venue-dots)" />
          <path d="M0 0h600v54c-86 20-176 18-270-2C220 32 110 30 0 54Z" fill="#0B1033" />
          <g stroke="#F6F1E6" strokeWidth="1.4" opacity="0.35" fill="none">
            <path d="M20 22c30 10 50 10 76 2M130 26c34 10 60 10 92 0M250 24c30 8 54 8 82 0M360 26c34 10 62 10 98 0M490 24c28 8 52 8 80 0" />
          </g>
          <path
            d="M72 98c88-18 172-14 250 8 84 24 150 22 206-2v236c-84 24-168 28-256 6-78-20-144-18-200 6Z"
            fill="#F6F1E6"
            stroke="#0B1033"
            strokeWidth="1.6"
            opacity="0.9"
          />
          <path
            d="M72 98c88-18 172-14 250 8 84 24 150 22 206-2v236c-84 24-168 28-256 6-78-20-144-18-200 6Z"
            fill="none"
            stroke="#B4182D"
            strokeWidth="1.2"
            strokeDasharray="6 8"
            opacity="0.45"
          />

          <path d="M106 322c58-30 92-64 126-112 30-42 70-64 124-72 56-8 104-2 152 18" fill="none" stroke="#D9C9A3" strokeWidth="26" strokeLinecap="round" />
          <path d="M106 322c58-30 92-64 126-112 30-42 70-64 124-72 56-8 104-2 152 18" fill="none" stroke="#F6F1E6" strokeWidth="18" strokeLinecap="round" />
          <path d="M106 322c58-30 92-64 126-112 30-42 70-64 124-72 56-8 104-2 152 18" fill="none" stroke="#0B1033" strokeWidth="1.2" strokeDasharray="3 10" strokeLinecap="round" opacity="0.3" />

          <g fill="#0B1033" opacity="0.5">
            <circle cx="86" cy="140" r="12" />
            <circle cx="78" cy="166" r="8" />
            <circle cx="508" cy="300" r="13" />
            <circle cx="526" cy="322" r="9" />
            <circle cx="454" cy="116" r="10" />
            <circle cx="480" cy="104" r="7" />
            <circle cx="110" cy="374" r="10" />
            <circle cx="142" cy="384" r="7" />
          </g>

          <g>
            <rect x="56" y="318" width="78" height="56" rx="10" fill="#F5C400" stroke="#0B1033" strokeWidth="1.6" />
            <path d="M56 330h78" stroke="#0B1033" strokeWidth="1.2" opacity="0.4" />
            <path d="M76 374v12m40-12v12" stroke="#0B1033" strokeWidth="3" />
            <path d="M68 344h54M68 354h30" stroke="#0B1033" strokeWidth="1.5" opacity="0.5" />
          </g>

          <g>
            <rect x="168" y="250" width="106" height="56" rx="8" fill="#B4182D" stroke="#0B1033" strokeWidth="1.4" />
            <path d="M168 262h106" stroke="#F6F1E6" strokeWidth="1.2" opacity="0.5" />
            <path d="M180 306v10m80-10v10" stroke="#0B1033" strokeWidth="3" />
            <g fill="#F6F1E6" opacity="0.8">
              <circle cx="190" cy="284" r="5" />
              <circle cx="210" cy="284" r="5" />
              <circle cx="230" cy="284" r="5" />
              <circle cx="250" cy="284" r="5" />
            </g>
          </g>

          <g>
            <rect x="342" y="210" width="150" height="74" rx="8" fill="#0B1033" />
            <path d="M342 210h150l-18-24H360Z" fill="#F5C400" />
            <path d="M358 186h118" stroke="#0B1033" strokeWidth="2" opacity="0.4" />
            <path d="M354 240h126" stroke="#F6F1E6" strokeWidth="1.2" opacity="0.4" />
            <g fill="#F5C400">
              <circle cx="368" cy="232" r="3" />
              <circle cx="392" cy="232" r="3" />
              <circle cx="416" cy="232" r="3" />
              <circle cx="440" cy="232" r="3" />
              <circle cx="464" cy="232" r="3" />
              <circle cx="488" cy="232" r="3" />
            </g>
            <g fill="#F6F1E6" opacity="0.75">
              <circle cx="386" cy="270" r="6" />
              <path d="M378 284c2-8 4-11 8-11s6 3 8 11Z" />
              <circle cx="432" cy="270" r="6" />
              <path d="M424 284c2-8 4-11 8-11s6 3 8 11Z" />
            </g>
          </g>

          <g>
            <path d="M154 140h70v52h-70Z" fill="#F6F1E6" stroke="#0B1033" strokeWidth="1.4" />
            <path d="M146 140h86l-12-20h-62Z" fill="#B4182D" />
            <path d="M164 156h50M164 166h32" stroke="#0B1033" strokeWidth="1.2" opacity="0.35" />
            <path d="M190 192v-16" stroke="#0B1033" strokeWidth="2" />
            <path d="M182 182c0-8 4-12 8-12s8 4 8 12-4 12-8 12-8-4-8-12Z" fill="#F5C400" />
          </g>

          <g>
            <path d="M272 112h90v46h-90Z" fill="#F6F1E6" stroke="#0B1033" strokeWidth="1.4" />
            <path d="M262 112h110l-14-18h-82Z" fill="#0B1033" />
            <path d="M286 126h62M286 136h44" stroke="#0B1033" strokeWidth="1.2" opacity="0.35" />
            <path d="M312 158v-14" stroke="#0B1033" strokeWidth="2" />
            <path d="M304 148c0-7 3-11 8-11s8 4 8 11-3 11-8 11-8-4-8-11Z" fill="#B4182D" />
          </g>

          <g>
            <path d="M430 340h80v40h-80Z" fill="#F6F1E6" stroke="#0B1033" strokeWidth="1.4" />
            <path d="M422 340h96l-12-18h-72Z" fill="#B4182D" />
            <path d="M442 354h56" stroke="#0B1033" strokeWidth="1.2" opacity="0.35" />
            <circle cx="470" cy="366" r="8" fill="#F5C400" />
            <path d="M470 358v16M462 366h16" stroke="#B4182D" strokeWidth="2" />
          </g>

          <g>
            <path d="M64 234h34M64 246h24M500 170h30M500 182h20" stroke="#0B1033" strokeWidth="1.4" opacity="0.35" />
            <circle cx="520" cy="250" r="14" fill="none" stroke="#0B1033" strokeWidth="1.2" opacity="0.35" />
            <path d="M520 236v28M506 250h28" stroke="#0B1033" strokeWidth="1" opacity="0.25" />
          </g>

          <g fill="#F5C400">
            <circle cx="126" cy="286" r="3" />
            <circle cx="302" cy="194" r="3" />
            <circle cx="400" cy="314" r="3" />
            <circle cx="520" cy="140" r="3" />
          </g>
          <rect x="14" y="14" width="572" height="392" rx="18" fill="none" stroke="#0B1033" strokeWidth="1.2" opacity="0.25" />
        </svg>

        {venueZones.map((zone, index) => (
          <span
            key={zone.id}
            aria-hidden="true"
            className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-navy/30 text-[0.65rem] font-extrabold shadow-sm ${toneStyles[zone.tone]}`}
            style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
          >
            {index + 1}
          </span>
        ))}
      </div>

      <div>
        <ol className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1">
          {venueZones.map((zone, index) => (
            <li key={zone.id} className="flex items-center gap-3 border-b border-ink/10 pb-2.5">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.6rem] font-extrabold ${toneStyles[zone.tone]}`}
              >
                {index + 1}
              </span>
              <span className="text-sm font-semibold text-ink">{zone.label}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Illustrative site plan, not to scale. Riverside Fields is a fictional venue.
        </p>
      </div>
    </div>
  )
}
