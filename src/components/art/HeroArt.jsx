export default function HeroArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 720 900"
      className={className}
      role="img"
      aria-labelledby="hero-art-title hero-art-desc"
      preserveAspectRatio="xMidYMid slice"
    >
      <title id="hero-art-title">Rantau UK community illustration</title>
      <desc id="hero-art-desc">
        A wau kite flies above a stylised London skyline, string lights and a row of
        friends gathered around a shared table of Malaysian food.
      </desc>

      <defs>
        <pattern id="hero-dots" width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="1.15" fill="#F6F1E6" opacity="0.12" />
        </pattern>
        <pattern id="hero-batik" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M0 17 17 0l17 17-17 17Z" fill="none" stroke="#0B1033" strokeWidth="1" opacity="0.18" />
          <circle cx="17" cy="17" r="2" fill="#B4182D" opacity="0.28" />
        </pattern>
        <linearGradient id="hero-ground" x1="360" y1="700" x2="360" y2="900" gradientUnits="userSpaceOnUse">
          <stop stopColor="#141A45" />
          <stop offset="1" stopColor="#0B1033" />
        </linearGradient>
        <radialGradient id="hero-sun" cx="50%" cy="50%" r="50%">
          <stop stopColor="#FFD84D" />
          <stop offset="1" stopColor="#F5C400" />
        </radialGradient>
      </defs>

      <rect width="720" height="900" fill="#101642" />
      <rect width="720" height="900" fill="url(#hero-dots)" />
      <rect width="720" height="900" fill="url(#hero-batik)" opacity="0.55" />

      <g className="moon-drift" aria-hidden="true">
        <circle cx="585" cy="215" r="178" fill="url(#hero-sun)" />
        <circle
          cx="585"
          cy="215"
          r="204"
          fill="none"
          stroke="#B4182D"
          strokeWidth="1.5"
          strokeDasharray="5 13"
          opacity="0.65"
        />
        <circle cx="585" cy="215" r="128" fill="none" stroke="#F6F1E6" strokeWidth="1" opacity="0.22" />
      </g>

      <g className="wind-sway" aria-hidden="true" opacity="0.52">
        <path
          d="M-20 82C90 136 184 140 292 101c96-35 169-30 254 12 71 36 132 38 206 6"
          fill="none"
          stroke="#F6F1E6"
          strokeWidth="1.4"
        />
        {[
          [28, 101],
          [92, 124],
          [158, 130],
          [226, 118],
          [296, 100],
          [368, 92],
          [440, 98],
          [510, 113],
          [584, 119],
          [656, 112],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="9" fill="#F5C400" opacity="0.16" />
            <circle cx={x} cy={y} r="3.1" fill="#FFD84D" />
          </g>
        ))}
      </g>

      <g transform="translate(335 355)">
        <g className="kite-float">
        <path
          d="M0 -250C58 -172 148 -92 184 0 150 97 82 178 0 252-82 178-150 97-184 0-148 -92-58 -172 0 -250Z"
          fill="#F5C400"
          stroke="#F6F1E6"
          strokeWidth="4"
        />
        <path
          d="M0 -250C58 -172 148 -92 184 0 150 97 82 178 0 252Z"
          fill="#E7A900"
          opacity="0.55"
        />
        <path
          d="M0 -196C43 -126 108 -64 134 0 104 72 53 134 0 194-53 134-104 72-134 0-108 -64-43 -126 0 -196Z"
          fill="#B4182D"
          stroke="#F6F1E6"
          strokeWidth="2.5"
        />
        <path
          d="M0 -132C30 -83 68 -38 84 0 65 47 34 88 0 127-34 88-65 47-84 0-68 -38-30 -83 0 -132Z"
          fill="#0B1033"
        />
        <path
          d="M0 -95 57 0 0 95-57 0Z"
          fill="#F6F1E6"
          stroke="#0B1033"
          strokeWidth="3"
        />
        <path
          d="M0 -58 28 0 0 58-28 0Z"
          fill="#F5C400"
          stroke="#B4182D"
          strokeWidth="2.5"
        />
        <circle cx="0" cy="0" r="8" fill="#B4182D" stroke="#F6F1E6" strokeWidth="2" />
        <circle cx="0" cy="0" r="2.6" fill="#F6F1E6" />

        <g fill="none" stroke="#F6F1E6" strokeWidth="1.4" opacity="0.55">
          <path d="M0 -232C36 -158 88 -84 116 0" />
          <path d="M0 -232C-36 -158-88 -84-116 0" />
          <path d="M0 232C36 158 88 84 116 0" opacity="0.3" />
          <path d="M0 232C-36 158-88 84-116 0" opacity="0.3" />
        </g>

        <g fill="#F5C400" stroke="#F6F1E6" strokeWidth="1" opacity="0.92">
          <circle cx="0" cy="-214" r="3" />
          <circle cx="0" cy="-176" r="3" />
          <circle cx="-20" cy="-122" r="2.4" />
          <circle cx="20" cy="-122" r="2.4" />
          <circle cx="-52" cy="-58" r="2.4" />
          <circle cx="52" cy="-58" r="2.4" />
          <circle cx="-72" cy="10" r="2.4" />
          <circle cx="72" cy="10" r="2.4" />
        </g>

        <g stroke="#F6F1E6" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M0 252C28 304-14 354 18 402c25 38-9 70 13 104" opacity="0.9" />
          <path d="M18 402c22 15 36 9 50 2M31 504c18 13 33 10 48 3" opacity="0.55" />
        </g>
        <g fill="#F5C400">
          <path d="M51 403l18 5-12 12Z" opacity="0.9" />
          <path d="M62 506l17 4-11 12Z" opacity="0.7" />
        </g>
        </g>
      </g>

      <g aria-hidden="true">
        <circle cx="95" cy="190" r="44" fill="#B4182D" opacity="0.18" />
        <circle cx="95" cy="190" r="30" fill="none" stroke="#F6F1E6" strokeWidth="1" strokeDasharray="3 7" opacity="0.5" />
        <path d="M92 165l20 15-13 20-20-14Z" fill="none" stroke="#F6F1E6" strokeWidth="1.4" opacity="0.7" />
      </g>

      <g transform="translate(608 116) rotate(-8)" aria-hidden="true" opacity="0.9">
        <g className="moon-drift">
          <path d="M-4 10 58-10 31 12l7 30-16-22-14 18 3-24Z" fill="#F6F1E6" opacity="0.85" />
          <path d="M58-10 31 12" stroke="#F5C400" strokeWidth="2" />
        </g>
      </g>

      <g aria-hidden="true">
        <path d="M0 760c80-38 158-42 236-18 70 21 136 22 216 0 98-27 180-18 268 20v138H0Z" fill="url(#hero-ground)" />
        <g fill="#070A24">
          <path d="M0 725h56v72H0Z" />
          <path d="M44 738h34v59H44Z" opacity="0.9" />
          <path d="M305 700h24v97h-24Z" />
          <path d="M317 676l25 24h-50Z" />
          <path d="M347 718h42v79h-42Z" />
          <path d="M381 731h30v66h-30Z" opacity="0.9" />
          <path d="M630 712h54v85h-54Z" />
          <path d="M668 730h34v67h-34Z" opacity="0.9" />
          <path d="M690 694h20v103h-20Z" opacity="0.75" />
        </g>
        <g fill="#F5C400" opacity="0.7">
          <rect x="11" y="741" width="5" height="7" rx="1" />
          <rect x="23" y="741" width="5" height="7" rx="1" />
          <rect x="11" y="756" width="5" height="7" rx="1" />
          <rect x="354" y="730" width="5" height="7" rx="1" />
          <rect x="366" y="730" width="5" height="7" rx="1" />
          <rect x="354" y="746" width="5" height="7" rx="1" />
          <rect x="642" y="724" width="5" height="7" rx="1" />
          <rect x="654" y="724" width="5" height="7" rx="1" />
          <rect x="642" y="740" width="5" height="7" rx="1" />
        </g>
        <g fill="none" stroke="#F6F1E6" opacity="0.55">
          <circle cx="148" cy="702" r="37" strokeWidth="3" />
          <circle cx="148" cy="702" r="11" strokeWidth="2" />
          <path d="M148 665v74M111 702h74M122 676l52 52M174 676l-52 52" strokeWidth="1.2" />
          <path d="M510 724v-36m-28 36v-24m56 24v-20" strokeWidth="2" />
          <path d="M482 688l28-18 28 18" strokeWidth="1.4" />
        </g>
        <g fill="#0B1033">
          <path d="M74 708c0-38 18-58 42-58s42 20 42 58v38H74Z" />
          <path d="M522 724c0-32 16-49 37-49s37 17 37 49v29h-74Z" />
          <path d="M476 744c0-20 10-31 23-31s23 11 23 31v18h-46Z" />
        </g>
      </g>

      <g aria-hidden="true">
        <path d="M20 838h680v22H20Z" fill="#F6F1E6" />
        <path d="M20 860h680v17H20Z" fill="#D9C9A3" />
        <path d="M38 877h12v23H38Zm632 0h12v23h-12Z" fill="#E8DDC7" />
        <path d="M20 838h680v4H20Z" fill="#B4182D" opacity="0.85" />

        <g transform="translate(0 0)">
          <g>
            <circle cx="83" cy="798" r="23" fill="#C98C5A" />
            <path d="M60 793c0-25 10-40 24-40 16 0 26 16 26 40 0 8-5 14-11 17-2-18-8-30-15-30s-13 12-15 30c-6-3-9-9-9-17Z" fill="#F5C400" />
            <path d="M55 821c17-11 40-11 57 0l5 18H50Z" fill="#1C2B5A" />
            <circle cx="76" cy="798" r="1.6" fill="#1A1714" />
            <circle cx="90" cy="798" r="1.6" fill="#1A1714" />
            <path d="M79 806c2 2 5 2 7 0" stroke="#7A3B2A" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          </g>

          <g>
            <circle cx="180" cy="792" r="24" fill="#E7BC93" />
            <path d="M156 790c-2-23 10-37 24-37 16 0 27 14 25 37-7-12-16-18-25-18s-18 6-24 18Z" fill="#201B18" />
            <path d="M154 820c16-12 39-12 55 0l6 19h-68Z" fill="#7E1424" />
            <g stroke="#10142E" strokeWidth="1.4" fill="none">
              <rect x="166" y="787" width="12" height="8" rx="3" />
              <rect x="182" y="787" width="12" height="8" rx="3" />
              <path d="M178 791h4" />
            </g>
            <path d="M175 804c3 2 6 2 9 0" stroke="#8A4A32" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          </g>

          <g>
            <circle cx="276" cy="800" r="22" fill="#B5744D" />
            <path d="M254 799c-2-21 9-34 23-34 13 0 24 13 22 34-2-10-8-16-15-18-6 8-18 12-30 18Z" fill="#181414" />
            <circle cx="299" cy="789" r="8" fill="#181414" />
            <path d="M251 823c15-10 35-10 50 0l5 17h-60Z" fill="#F6F1E6" />
            <path d="M263 823h26v17h-26Z" fill="#E8DDC7" opacity="0.8" />
            <circle cx="270" cy="800" r="1.5" fill="#1A1714" />
            <circle cx="283" cy="800" r="1.5" fill="#1A1714" />
            <path d="M272 808c2 2 5 2 7 0" stroke="#6F3524" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <circle cx="254" cy="807" r="2" fill="#F5C400" />
            <circle cx="298" cy="807" r="2" fill="#F5C400" />
          </g>

          <g>
            <circle cx="366" cy="790" r="24" fill="#A86743" />
            <path d="M342 790c-1-24 10-38 25-38 16 0 26 15 25 38-6-10-14-16-25-16-10 0-19 6-25 16Z" fill="#17110F" />
            <path d="M339 822c18-12 40-12 57 0l5 18h-67Z" fill="#141A45" />
            <path d="M354 810c3 6 8 9 13 9s10-3 13-9" fill="#17110F" />
            <circle cx="358" cy="790" r="1.7" fill="#12100E" />
            <circle cx="374" cy="790" r="1.7" fill="#12100E" />
            <path d="M361 800c4 2 7 2 11 0" stroke="#6B3924" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            <path d="M341 820l-12 18h16l9-14Z" fill="#F6F1E6" />
          </g>

          <g>
            <circle cx="459" cy="808" r="18" fill="#EFC39A" />
            <path d="M441 808c-1-18 8-29 18-29s19 11 18 29c-4-9-10-14-18-14s-14 5-18 14Z" fill="#2A1D18" />
            <path d="M439 827c12-8 28-8 40 0l4 13h-48Z" fill="#F5C400" />
            <circle cx="453" cy="808" r="1.3" fill="#1A1714" />
            <circle cx="465" cy="808" r="1.3" fill="#1A1714" />
            <path d="M455 815c2 1 4 1 6 0" stroke="#8A4A32" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          </g>

          <g>
            <circle cx="553" cy="793" r="23" fill="#D39A68" />
            <path d="M530 791c-1-22 9-36 23-36 15 0 25 14 24 36-5-9-13-15-24-15s-19 6-23 15Z" fill="#201B18" />
            <path d="M531 810c4 7 10 11 22 11s18-4 22-11c2 9 1 16-4 18h-36c-5-2-6-9-4-18Z" fill="#201B18" opacity="0.9" />
            <path d="M528 822c15-9 35-9 50 0l5 18h-60Z" fill="#F6F1E6" />
            <circle cx="545" cy="793" r="1.6" fill="#12100E" />
            <circle cx="561" cy="793" r="1.6" fill="#12100E" />
            <path d="M548 803c3 2 6 2 9 0" stroke="#7A3B2A" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          </g>

          <g>
            <circle cx="642" cy="800" r="22" fill="#B97A51" />
            <path d="M620 799c-1-21 9-34 22-34 14 0 24 13 22 34-3-10-9-16-16-18-4 10-14 15-28 18Z" fill="#221814" />
            <path d="M640 774c8-8 18-9 25-3" stroke="#221814" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M618 823c14-10 33-10 48 0l5 17h-58Z" fill="#8E1A2B" />
            <circle cx="635" cy="800" r="1.5" fill="#1A1714" />
            <circle cx="649" cy="800" r="1.5" fill="#1A1714" />
            <path d="M637 808c2 2 5 2 7 0" stroke="#6F3524" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <circle cx="620" cy="808" r="2" fill="#F5C400" />
            <circle cx="664" cy="808" r="2" fill="#F5C400" />
          </g>
        </g>

        <g>
          <ellipse cx="132" cy="839" rx="24" ry="6" fill="#F5C400" stroke="#0B1033" strokeWidth="1" />
          <path d="M108 839c2-10 10-16 24-16s22 6 24 16Z" fill="#F6F1E6" />
          <path d="M116 830c7 3 25 3 32 0" stroke="#B4182D" strokeWidth="1.4" fill="none" />
          <path d="M128 818c-8-8 8-8 0-16m8 16c-8-8 8-8 0-16" stroke="#F6F1E6" strokeWidth="1.2" opacity="0.45" fill="none" />
        </g>
        <g>
          <ellipse cx="250" cy="840" rx="30" ry="7" fill="#B4182D" opacity="0.9" />
          <path d="M223 840c2-11 11-18 27-18s25 7 27 18Z" fill="#F6F1E6" />
          <path d="M234 830c8 4 24 4 32 0" stroke="#F5C400" strokeWidth="1.6" fill="none" />
          <g stroke="#0B1033" strokeWidth="1.4">
            <path d="M236 840h-22m28 4-22 4m46-8h22m-28 4 22 4" />
            <circle cx="214" cy="840" r="2" fill="#B4182D" stroke="none" />
            <circle cx="258" cy="844" r="2" fill="#B4182D" stroke="none" />
          </g>
        </g>
        <g>
          <ellipse cx="362" cy="841" rx="24" ry="6" fill="#F5C400" />
          <path d="M338 841c2-9 10-15 24-15s22 6 24 15Z" fill="#F6F1E6" />
          <path d="M348 833c6 3 20 3 26 0" stroke="#B4182D" strokeWidth="1.4" fill="none" />
        </g>
        <g>
          <ellipse cx="470" cy="839" rx="20" ry="5" fill="#F5C400" />
          <path d="M450 839c2-8 9-13 20-13s18 5 20 13Z" fill="#F6F1E6" />
        </g>
        <g>
          <ellipse cx="570" cy="840" rx="25" ry="6" fill="#B4182D" />
          <path d="M545 840c2-9 10-15 25-15s23 6 25 15Z" fill="#F6F1E6" />
          <path d="M554 832c7 3 22 3 29 0" stroke="#F5C400" strokeWidth="1.4" fill="none" />
        </g>
        <g>
          <circle cx="640" cy="828" r="12" fill="#F6F1E6" />
          <path d="M630 824h20v8h-20Z" fill="#B4182D" opacity="0.8" />
          <path d="M654 830c7 0 7 9 0 9" fill="none" stroke="#F6F1E6" strokeWidth="2" />
        </g>
        <path d="M492 832c4-10 12-15 20-15s16 5 20 15" fill="#E8DDC7" />
      </g>

      <rect x="12" y="12" width="696" height="876" rx="26" fill="none" stroke="#F6F1E6" strokeWidth="1.5" opacity="0.32" />
    </svg>
  )
}
