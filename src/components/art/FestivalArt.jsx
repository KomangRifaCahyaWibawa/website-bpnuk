export default function FestivalArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 700"
      className={className}
      role="img"
      aria-labelledby="festival-art-title festival-art-desc"
      preserveAspectRatio="xMidYMid slice"
    >
      <title id="festival-art-title">Festival Rantau at dusk</title>
      <desc id="festival-art-desc">
        An illustrated summer evening at a fictional London park festival: food stalls,
        string lights, a glowing stage, wau kites and a crowd sharing food.
      </desc>
      <defs>
        <linearGradient id="festival-sky" x1="600" y1="0" x2="600" y2="470" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0B1033" />
          <stop offset="0.48" stopColor="#2C1B49" />
          <stop offset="0.78" stopColor="#7D2037" />
          <stop offset="1" stopColor="#F5C400" />
        </linearGradient>
        <linearGradient id="festival-field" x1="600" y1="420" x2="600" y2="700" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1A2148" />
          <stop offset="1" stopColor="#0B1033" />
        </linearGradient>
        <radialGradient id="festival-glow" cx="50%" cy="50%" r="50%">
          <stop stopColor="#FFD84D" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFD84D" stopOpacity="0" />
        </radialGradient>
        <pattern id="festival-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="1.1" fill="#F6F1E6" opacity="0.1" />
        </pattern>
        <pattern id="festival-stripe" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="11" height="22" fill="#B4182D" opacity="0.9" />
          <rect x="11" width="11" height="22" fill="#F6F1E6" opacity="0.9" />
        </pattern>
      </defs>

      <rect width="1200" height="700" fill="url(#festival-sky)" />
      <rect width="1200" height="700" fill="url(#festival-dots)" />
      <circle cx="936" cy="438" r="190" fill="url(#festival-glow)" />
      <circle cx="936" cy="438" r="86" fill="#F5C400" />
      <circle cx="936" cy="438" r="108" fill="none" stroke="#F6F1E6" strokeWidth="1.2" opacity="0.3" strokeDasharray="4 10" />

      <g opacity="0.55" stroke="#F6F1E6" fill="none" strokeWidth="1.1">
        <path d="M-20 138c118 50 220 48 330 8 120-44 226-38 348 2 106 34 212 36 342-2" />
        {[36, 98, 160, 222, 284, 346, 408, 470, 532, 594, 656, 718, 780, 842, 904, 966, 1028, 1090, 1152].map(
          (x) => (
            <g key={x}>
              <circle cx={x} cy={156 + Math.abs(600 - x) * 0.045} r="8" fill="#F5C400" opacity="0.18" stroke="none" />
              <circle cx={x} cy={156 + Math.abs(600 - x) * 0.045} r="3" fill="#FFD84D" stroke="none" />
            </g>
          ),
        )}
        <path d="M-10 236c126 34 240 24 356-8 122-34 242-28 362 8 118 35 236 36 382-4" opacity="0.65" />
        {[64, 150, 236, 322, 408, 494, 580, 666, 752, 838, 924, 1010, 1096].map((x) => (
          <g key={x}>
            <circle cx={x} cy={248 + Math.abs(600 - x) * 0.035} r="3" fill="#F6F1E6" stroke="none" />
          </g>
        ))}
      </g>

      <g opacity="0.55">
        <path d="M0 458c100-30 180-24 260 6 92 34 184 28 282-4 118-38 224-34 338 2 110 35 206 32 320-4v242H0Z" fill="#11163A" />
        <g fill="#0B1033">
          <circle cx="68" cy="444" r="54" />
          <circle cx="122" cy="456" r="44" />
          <circle cx="1100" cy="438" r="58" />
          <circle cx="1048" cy="452" r="42" />
          <circle cx="530" cy="448" r="34" />
          <circle cx="580" cy="456" r="28" />
        </g>
      </g>

      <rect x="0" y="500" width="1200" height="200" fill="url(#festival-field)" />
      <path d="M0 506c220-22 360-16 520 4 190 24 372 18 680-8v198H0Z" fill="#141A45" />
      <path d="M0 560c240 18 420 12 620-10 190-20 380-16 580 8" fill="none" stroke="#F6F1E6" strokeWidth="1.2" opacity="0.12" />
      <path d="M0 620c260 16 440 10 640-10 180-18 360-14 560 6" fill="none" stroke="#F6F1E6" strokeWidth="1" opacity="0.08" />

      <g transform="translate(228 188) rotate(-7)" opacity="0.95">
        <path d="M0-104C34-62 76-32 96 0 78 48 42 86 0 120-42 86-78 48-96 0-76-32-34-62 0-104Z" fill="#F5C400" stroke="#F6F1E6" strokeWidth="3" />
        <path d="M0-70C22-42 52-22 66 0 52 32 28 58 0 80-28 58-52 32-66 0-52-22-22-42 0-70Z" fill="#B4182D" stroke="#F6F1E6" strokeWidth="1.5" />
        <path d="M0-38 24 0 0 40-24 0Z" fill="#F6F1E6" />
        <path d="M0-20 10 0 0 20-10 0Z" fill="#0B1033" />
        <path d="M0 120c16 28-8 50 8 80" fill="none" stroke="#F6F1E6" strokeWidth="2.5" opacity="0.8" />
      </g>
      <g transform="translate(1060 120) rotate(9)" opacity="0.7">
        <path d="M0-48C15-29 34-15 44 0 35 22 19 39 0 54-19 39-35 22-44 0-34-15-15-29 0-48Z" fill="none" stroke="#F5C400" strokeWidth="2" />
        <path d="M0-22 12 0 0 24-12 0Z" fill="none" stroke="#F5C400" strokeWidth="1.5" />
      </g>

      <g>
        <path d="M430 360h340v170H430Z" fill="#101642" />
        <path d="M430 360h340l-44-58H474Z" fill="#B4182D" />
        <path d="M474 302h252l-26-36H500Z" fill="#F6F1E6" />
        <path d="M500 266h200" stroke="#0B1033" strokeWidth="4" opacity="0.5" />
        <path d="M448 360h304M468 338h264" stroke="#F5C400" strokeWidth="2.2" opacity="0.8" />
        <rect x="470" y="388" width="260" height="112" fill="#0B1033" />
        <rect x="486" y="408" width="70" height="92" fill="#141A45" />
        <rect x="566" y="408" width="68" height="92" fill="#141A45" />
        <rect x="644" y="408" width="70" height="92" fill="#141A45" />
        <g fill="#F5C400">
          <circle cx="446" cy="338" r="5" />
          <circle cx="482" cy="338" r="5" />
          <circle cx="518" cy="338" r="5" />
          <circle cx="554" cy="338" r="5" />
          <circle cx="590" cy="338" r="5" />
          <circle cx="626" cy="338" r="5" />
          <circle cx="662" cy="338" r="5" />
          <circle cx="698" cy="338" r="5" />
          <circle cx="734" cy="338" r="5" />
          <circle cx="752" cy="338" r="5" />
        </g>
        <g opacity="0.18" fill="#F5C400">
          <path d="M500 340 400 130h80Z" />
          <path d="M700 340 800 130h-80Z" />
          <path d="M440 340 340 180h58Z" />
          <path d="M760 340 860 180h-58Z" />
        </g>
        <g fill="#0B1033">
          <circle cx="540" cy="478" r="15" />
          <path d="M522 500c5-14 10-20 18-20s13 6 18 20Z" />
          <circle cx="590" cy="470" r="16" />
          <path d="M570 500c5-18 12-24 20-24s15 6 20 24Z" />
          <circle cx="642" cy="480" r="14" />
          <path d="M626 500c4-14 9-20 16-20s12 6 16 20Z" />
        </g>
        <g stroke="#F5C400" strokeWidth="3" strokeLinecap="round" opacity="0.7">
          <path d="M540 474v-26M590 466v-24M642 476v-22" />
        </g>
      </g>

      <g>
        <path d="M76 414h186v148H76Z" fill="#101642" />
        <path d="M62 414h214l-26-58H88Z" fill="url(#festival-stripe)" />
        <path d="M88 356h162" stroke="#0B1033" strokeWidth="3" opacity="0.4" />
        <path d="M76 426h186" stroke="#F5C400" strokeWidth="3" opacity="0.7" />
        <rect x="98" y="442" width="66" height="92" fill="#1A2148" />
        <rect x="176" y="442" width="66" height="92" fill="#1A2148" />
        <g fill="#F5C400">
          <circle cx="108" cy="432" r="4" />
          <circle cx="140" cy="432" r="4" />
          <circle cx="172" cy="432" r="4" />
          <circle cx="204" cy="432" r="4" />
          <circle cx="236" cy="432" r="4" />
        </g>
        <g fill="#F6F1E6" opacity="0.85">
          <ellipse cx="132" cy="506" rx="24" ry="6" />
          <path d="M108 506c2-10 11-16 24-16s22 6 24 16Z" fill="#B4182D" />
          <ellipse cx="208" cy="506" rx="22" ry="5" />
          <path d="M186 506c2-9 10-14 22-14s20 5 22 14Z" fill="#F5C400" />
        </g>
        <g stroke="#F6F1E6" strokeWidth="1.2" opacity="0.35" fill="none">
          <path d="M118 474h-24m30 12-20 8m62-20h24m-30 12 20 8" />
        </g>
        <g stroke="#F6F1E6" strokeWidth="3" opacity="0.45" fill="none" strokeLinecap="round">
          <path d="M142 458c-8-20-18-30-28-34M142 458c6-22 16-34 28-38M142 458c0-24 2-38 4-46" />
        </g>
        <g fill="#0B1033">
          <circle cx="122" cy="470" r="11" />
          <path d="M110 500c4-18 8-26 14-26s10 8 14 26Z" fill="#B4182D" />
          <circle cx="226" cy="480" r="10" />
          <path d="M216 504c3-16 7-22 12-22s9 6 12 22Z" fill="#F6F1E6" />
        </g>
      </g>

      <g>
        <path d="M936 400h190v162H936Z" fill="#101642" />
        <path d="M922 400h218l-24-56H946Z" fill="#B4182D" />
        <path d="M946 344h162" stroke="#F6F1E6" strokeWidth="3" opacity="0.6" />
        <path d="M936 412h190" stroke="#F5C400" strokeWidth="3" opacity="0.7" />
        <rect x="956" y="430" width="66" height="104" fill="#1A2148" />
        <rect x="1038" y="430" width="66" height="104" fill="#1A2148" />
        <g fill="#F5C400">
          <circle cx="970" cy="420" r="4" />
          <circle cx="1000" cy="420" r="4" />
          <circle cx="1030" cy="420" r="4" />
          <circle cx="1060" cy="420" r="4" />
          <circle cx="1090" cy="420" r="4" />
        </g>
        <g fill="#F6F1E6" opacity="0.9">
          <circle cx="1080" cy="362" r="12" />
          <path d="M1068 374h24v4h-24Z" fill="#F5C400" />
          <circle cx="1108" cy="384" r="10" />
          <path d="M1098 394h20v4h-20Z" fill="#F5C400" />
        </g>
        <g fill="#0B1033">
          <circle cx="1000" cy="478" r="11" />
          <path d="M988 504c4-16 8-22 14-22s10 6 14 22Z" fill="#F5C400" />
          <circle cx="1070" cy="472" r="10" />
          <path d="M1060 504c3-18 7-24 12-24s9 6 12 24Z" fill="#F6F1E6" />
        </g>
        <g stroke="#F6F1E6" strokeWidth="3" opacity="0.4" fill="none" strokeLinecap="round">
          <path d="M1008 432c-7-18-15-26-24-30M1008 432c5-20 14-30 24-34" />
        </g>
      </g>

      <g>
        <path d="M0 590c120-26 224-22 330 4 114 28 224 26 346-2 112-26 216-24 324 6" fill="none" stroke="#F5C400" strokeWidth="1.5" opacity="0.25" />
        <g fill="#0B1033">
          {[
            [44, 602, 13],
            [72, 610, 11],
            [104, 600, 14],
            [150, 612, 12],
            [182, 602, 15],
            [218, 614, 11],
            [252, 604, 14],
            [300, 616, 12],
            [332, 604, 16],
            [374, 618, 13],
            [412, 606, 15],
            [448, 620, 12],
            [488, 610, 16],
            [526, 622, 13],
            [566, 612, 15],
            [604, 620, 12],
            [644, 610, 16],
            [684, 622, 13],
            [722, 612, 15],
            [762, 622, 12],
            [802, 612, 16],
            [842, 622, 13],
            [880, 610, 15],
            [920, 620, 12],
            [960, 612, 16],
            [1000, 622, 13],
            [1040, 610, 15],
            [1080, 620, 12],
            [1120, 612, 16],
            [1160, 622, 13],
          ].map(([x, y, r]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y - r * 1.8} r={r * 0.55} />
              <path
                d={`M${x - r} ${y + r * 1.3}c0-${r * 1.3} ${r * 0.5}-${r * 1.9} ${r}-${r * 1.9}s${r} ${r * 0.6} ${r} ${r * 1.9}Z`}
              />
            </g>
          ))}
        </g>
        <g fill="#F5C400" opacity="0.8">
          <circle cx="164" cy="596" r="2" />
          <circle cx="310" cy="590" r="2" />
          <circle cx="700" cy="594" r="2" />
          <circle cx="906" cy="588" r="2" />
          <circle cx="1088" cy="596" r="2" />
        </g>
      </g>

      <g>
        <path d="M250 630c0-18 12-30 30-30s30 12 30 30Z" fill="#F6F1E6" opacity="0.15" />
        <ellipse cx="280" cy="638" rx="56" ry="10" fill="#F5C400" opacity="0.15" />
        <ellipse cx="700" cy="650" rx="80" ry="12" fill="#F5C400" opacity="0.12" />
        <g fill="#F5C400" opacity="0.5">
          <circle cx="258" cy="626" r="3" />
          <circle cx="300" cy="634" r="2" />
          <circle cx="682" cy="646" r="3" />
          <circle cx="716" cy="650" r="2" />
        </g>
      </g>

      <rect x="14" y="14" width="1172" height="672" rx="24" fill="none" stroke="#F6F1E6" strokeWidth="1.5" opacity="0.3" />
    </svg>
  )
}
