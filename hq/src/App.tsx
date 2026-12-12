import { lazy, Suspense, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  MoveUpRight,
  RadioTower,
  Box,
} from 'lucide-react'

const Site3D = lazy(() => import('./Site3D'))

type Zone = {
  id: number
  title: string
  short: string
  description: string
  details: string[]
}

const zones: Zone[] = [
  {
    id: 1,
    title: 'Prototypshal / værksted',
    short: 'Værksted',
    description:
      'Husets primære volumen. En åben, fleksibel hal til at samle og afprøve habitatmoduler i fuld skala.',
    details: [
      'Ca. 5–6 m fri højde; overslag, ikke opmåling',
      'Rulleport dimensioneret til modulsektioner og lastbil',
      'Travers / overhead-hoist, arbejdsborde og materialereoler',
    ],
  },
  {
    id: 2,
    title: 'Kontor',
    short: 'Kontor',
    description:
      'Et lyst, roligt arbejdsområde med udsyn til gården og plads til et lille, tværfagligt hold.',
    details: [
      '4–8 fleksible arbejdspladser',
      'Store vinduer mod gård og nordlys',
      'Direkte forbindelse til værksted og møderum',
    ],
  },
  {
    id: 3,
    title: 'Møde / briefing',
    short: 'Møde',
    description:
      'Glaseret rum til projektbriefinger, designreviews og samtaler med samarbejdspartnere.',
    details: [
      'Visuel kontakt til prototypeshallen',
      'Whiteboard- og præsentationsflade',
      'Afskærmet akustik i et transparent rum',
    ],
  },
  {
    id: 4,
    title: 'Grok Bot / Mission Ops',
    short: 'Mission Ops',
    description:
      'Kontrol- og designområdet for Grok Bot: digital twin, AI-assisteret habitatdesign og driftsblik over værkstedet.',
    details: [
      'Digital twin-væg og telemetri-skærme',
      'AI-assisteret designstation til Grok Bot',
      'Direkte linje mellem koncept, simulation og værksted',
    ],
  },
  {
    id: 5,
    title: 'Teknik & elektronik',
    short: 'Teknik',
    description:
      'Et afgrænset område til instrumentering, mockhardware og elektriske delsystemer.',
    details: [
      'Værktøjsborde til elektronik og kabler',
      'Mockhardware til livsstøttesystemer',
      'Kontrolleret opbevaring af følsomt udstyr',
    ],
  },
  {
    id: 6,
    title: 'Lager / container yard',
    short: 'Yard',
    description:
      'Den udendørs arbejdsflade til modtagelse, opbevaring og test af dele tæt på hallens port.',
    details: [
      'ISO-containere som lager og teknikrum',
      'Udendørs testpad med enkel varebilsadgang',
      'Cykel- og leveringsadgang fra Engdraget',
    ],
  },
]

function Brand({ href = '#top' }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="Space Con — spacecon.dk">
      <img
        className="brand-logo"
        src="/brand/logo.webp"
        srcSet="/brand/logo.webp 1x, /brand/logo-2x.webp 2x"
        width={168}
        height={39}
        alt="Space Con"
      />
    </a>
  )
}

function HeroScene() {
  return (
    <svg
      viewBox="0 0 1440 620"
      role="img"
      aria-label="Konceptuel isometrisk visualisering af industribygning med kontorannex, parkering og jernbanespor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="groundGrid"
          width="42"
          height="42"
          patternTransform="skewY(-28)"
          patternUnits="userSpaceOnUse"
        >
          <path d="M42 0H0V42" fill="none" stroke="#697071" strokeWidth=".7" />
        </pattern>
        <linearGradient id="roof" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#687071" />
          <stop offset="1" stopColor="#3b4142" />
        </linearGradient>
        <linearGradient id="wall" x1="0" x2="1">
          <stop stopColor="#747b79" />
          <stop offset="1" stopColor="#4d5555" />
        </linearGradient>
        <linearGradient id="sidewall" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#535b5c" />
          <stop offset="1" stopColor="#303738" />
        </linearGradient>
      </defs>
      <ellipse cx="730" cy="475" rx="600" ry="96" fill="#0b0d0e" opacity=".47" />
      <path
        d="M109 414 763 135 1360 342 707 613Z"
        fill="#282e2f"
        stroke="#596061"
        strokeWidth="1"
      />
      <path
        d="M109 414 763 135 1360 342 707 613Z"
        fill="url(#groundGrid)"
        className="scene-grid"
      />
      <path d="M65 322 696 50M42 345 680 71" stroke="#747b7b" strokeWidth="4" />
      <path d="M66 312 700 40M48 355 686 84" stroke="#353b3c" strokeWidth="2" />
      {Array.from({ length: 29 }, (_, i) => (
        <path
          key={i}
          d={`M${79 + i * 21.2} ${310 - i * 9.1}l9 22`}
          stroke="#8a8d88"
          strokeWidth="2"
          opacity=".65"
        />
      ))}
      <text
        x="160"
        y="276"
        fill="#9ea4a1"
        fontSize="12"
        fontFamily="DM Mono, monospace"
        transform="rotate(-24 160 276)"
        letterSpacing="2"
      >
        JERNBANE · NABOHENSYN
      </text>
      <g className="scene-sweep">
        <path
          d="M322 384 857 151 1203 270 669 507Z"
          fill="#121617"
          opacity=".8"
        />
        <path
          d="M334 345 848 121 1173 234 658 461Z"
          fill="url(#roof)"
          stroke="#9da2a0"
          strokeWidth="1.5"
        />
        <path
          d="M334 345 658 461V517L334 403Z"
          fill="url(#wall)"
          stroke="#727978"
        />
        <path
          d="M658 461 1173 234V288L658 517Z"
          fill="url(#sidewall)"
          stroke="#737a79"
        />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={`M${377 + i * 37} ${326 - i * 16}l324 112`}
            stroke="#a0a6a3"
            opacity=".2"
            strokeWidth="1"
          />
        ))}
        <path
          d="M334 352 658 469M334 367 658 484M334 382 658 500"
          stroke="#333a3b"
          strokeWidth="3"
          opacity=".55"
        />
        <path
          d="M372 365 372 416 403 427 403 379ZM423 383 423 434 454 445 454 397ZM474 401 474 452 505 463 505 415ZM525 419 525 470 556 481 556 433Z"
          fill="#a3b7b4"
          opacity=".46"
          stroke="#242b2c"
          strokeWidth="3"
        />
        <path
          d="M570 435 570 481 637 505 637 459Z"
          fill="#292f30"
          stroke="#aeb4ae"
          strokeWidth="2"
        />
        <path
          d="M579 440 579 477M588 443 588 480M597 447 597 483M606 450 606 486M615 454 615 490M624 457 624 493"
          stroke="#aeb4ae"
          opacity=".55"
        />
        <path
          d="M699 443 699 489M758 417 758 462M817 391 817 436M876 365 876 410M935 339 935 384M994 313 994 358M1053 287 1053 332M1112 261 1112 306"
          stroke="#757d7d"
          strokeWidth="1.4"
          opacity=".7"
        />
        <path
          d="M1095 270 1095 322 1148 299 1148 247Z"
          fill="#d66a32"
          opacity=".86"
        />
        <path
          d="M1095 270 1095 322 1148 299 1148 247Z"
          fill="none"
          stroke="#f17a3c"
          strokeWidth="2"
          className="scene-light"
        />
        <path
          d="M799 126 914 75 1060 126 944 177Z"
          fill="#8d9693"
          stroke="#bac0b9"
        />
        <path
          d="M799 126 944 177V260L799 210Z"
          fill="#565f60"
          stroke="#a0a7a3"
        />
        <path
          d="M944 177 1060 126V208L944 260Z"
          fill="#343b3c"
          stroke="#858c89"
        />
        <path
          d="M818 139 818 194 851 205 851 151ZM861 154 861 209 894 221 894 166ZM960 190 960 238 1000 220 1000 173ZM1010 168 1010 216 1045 201 1045 153Z"
          fill="#b8cbc5"
          opacity=".62"
          stroke="#252d2e"
          strokeWidth="2"
        />
        <path
          d="M789 213 944 267 1068 213"
          fill="none"
          stroke="#f05500"
          strokeWidth="3"
        />
      </g>
      <path
        d="M143 443 328 363 329 405 162 478Z"
        fill="#4b5150"
        stroke="#707775"
      />
      <path
        d="M182 465 317 407M211 477 344 420"
        stroke="#a3a69e"
        strokeWidth="1"
        strokeDasharray="8 8"
        opacity=".55"
      />
      <path
        d="M116 485 310 401"
        stroke="#f05500"
        strokeWidth="2"
        strokeDasharray="5 7"
      />
      <text
        x="100"
        y="506"
        fill="#ee8152"
        fontSize="11"
        fontFamily="DM Mono, monospace"
      >
        ENGDRAGET · ADGANG
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g
          key={i}
          transform={`translate(${350 + i * 57},${462 - i * 24}) skewY(-24)`}
        >
          <path
            d="M0 0h39l8 10v15H-4V9Z"
            fill={i === 2 ? '#d15a1b' : '#687172'}
            stroke="#a4aaa6"
            strokeWidth="1"
          />
          <path d="M8 2h20l7 7H4Z" fill="#a4b9b6" opacity=".65" />
          <circle cx="5" cy="25" r="3.5" fill="#191c1d" />
          <circle cx="35" cy="25" r="3.5" fill="#191c1d" />
        </g>
      ))}
      <text
        x="368"
        y="516"
        fill="#aab0ad"
        fontSize="10"
        fontFamily="DM Mono, monospace"
      >
        P · CA. 5 PLADSER
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i} transform={`translate(${740 + i * 60},${370 - i * 26})`}>
          <path d="M0 0v21" stroke="#827f6a" strokeWidth="3" />
          <circle
            cy="-2"
            r={12 + (i % 3) * 3}
            fill={i % 2 ? '#586b5e' : '#687766'}
            stroke="#8b9981"
            strokeWidth="1"
          />
        </g>
      ))}
      <path
        d="M707 429 1218 205"
        stroke="#f05500"
        strokeDasharray="3 7"
        strokeWidth="1.5"
        opacity=".65"
      />
      <g transform="translate(1280 478)">
        <path
          d="M0 25V0m0 0-7 12m7-12 7 12"
          stroke="#e6e3dc"
          strokeWidth="2"
        />
        <text x="-4" y="42" fill="#e6e3dc" fontFamily="DM Mono, monospace" fontSize="10">
          N
        </text>
      </g>
      <g transform="translate(1170 512)">
        <path d="M0 0h100M0 -4v8m100-4v8" stroke="#bdc3bf" />
        <text x="20" y="17" fill="#aeb4b1" fontFamily="DM Mono, monospace" fontSize="9">
          CA. 40 M
        </text>
      </g>
    </svg>
  )
}

function FloorPlan({
  selected,
  onSelect,
}: {
  selected: number
  onSelect: (id: number) => void
}) {
  const areas = [
    { id: 1, points: '75,85 460,85 460,345 75,345', label: '01', lx: 268, ly: 160 },
    { id: 2, points: '460,85 650,85 650,200 460,200', label: '02', lx: 555, ly: 104 },
    { id: 3, points: '460,200 650,200 650,345 460,345', label: '03', lx: 555, ly: 232 },
    { id: 4, points: '650,85 850,85 850,230 650,230', label: '04', lx: 750, ly: 108 },
    { id: 5, points: '650,230 850,230 850,345 650,345', label: '05', lx: 750, ly: 258 },
  ]

  return (
    <svg
      className="plan-svg"
      viewBox="0 0 940 460"
      role="group"
      aria-label="Klikbar plantegning med seks nummererede zoner"
    >
      <rect x="1" y="1" width="938" height="458" fill="#1b1f20" stroke="#6c7472" />
      <text
        x="75"
        y="51"
        fill="#aeb5b2"
        fontFamily="DM Mono, monospace"
        fontSize="12"
      >
        KONCEPTPLAN · CA. 40 × 11 M · IKKE OPMÅLT
      </text>
      <path d="M75 70H850V360H75Z" fill="#2a3031" stroke="#e7e3da" strokeWidth="2" />
      {areas.map((area) => (
        <g
          key={area.id}
          role="button"
          tabIndex={0}
          aria-label={`Vælg zone ${area.id}: ${zones[area.id - 1].title}`}
          aria-pressed={selected === area.id}
          onClick={() => onSelect(area.id)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              onSelect(area.id)
            }
          }}
        >
          <polygon
            className={`zone-shape ${selected === area.id ? 'selected' : ''}`}
            points={area.points}
            fill={area.id % 2 === 0 ? '#303738' : '#272d2e'}
            stroke="#68706f"
            strokeWidth="1.2"
          />
          <text
            x={area.lx}
            y={area.ly}
            fill={selected === area.id ? '#ff8549' : '#f05500'}
            fontFamily="DM Mono, monospace"
            fontSize="13"
            textAnchor="middle"
          >
            {area.label}
          </text>
          <text
            x={area.lx}
            y={area.ly + 18}
            fill="#c9ceca"
            fontFamily="DM Mono, monospace"
            fontSize="9"
            textAnchor="middle"
            letterSpacing="1"
          >
            {zones[area.id - 1].short.toUpperCase()}
          </text>
        </g>
      ))}
      <g
        role="button"
        tabIndex={0}
        aria-label="Vælg zone 6: Lager og container yard"
        aria-pressed={selected === 6}
        onClick={() => onSelect(6)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onSelect(6)
          }
        }}
      >
        <path
          className={`zone-shape ${selected === 6 ? 'selected' : ''}`}
          d="M850 105h52v210h-52Z"
          fill="#32393a"
          stroke="#68706f"
          strokeWidth="1.2"
        />
        <text
          x="876"
          y="196"
          fill="#f05500"
          fontFamily="DM Mono, monospace"
          fontSize="12"
          textAnchor="middle"
        >
          06
        </text>
        <text
          x="876"
          y="217"
          fill="#e1e1d9"
          fontFamily="Manrope, sans-serif"
          fontWeight="700"
          fontSize="10"
          textAnchor="middle"
        >
          YARD
        </text>
      </g>
      <path
        d="M110 112h315M110 120h315M145 112v35m135-35v35m135-35v35"
        stroke="#8b9390"
        strokeWidth="2"
      />
      <path
        d="M261 120v42l-8 10m8-10 8 10"
        stroke="#f05500"
        strokeWidth="2"
        fill="none"
      />
      <rect x="112" y="275" width="105" height="28" fill="#596160" stroke="#a5aaa4" />
      <path d="M125 303v17m78-17v17" stroke="#a5aaa4" strokeWidth="3" />
      <rect x="277" y="275" width="115" height="28" fill="#596160" stroke="#a5aaa4" />
      <path d="M290 303v17m88-17v17" stroke="#a5aaa4" strokeWidth="3" />
      <text
        x="110"
        y="335"
        fill="#949c99"
        fontFamily="DM Mono, monospace"
        fontSize="9"
      >
        MODULMOCKUP + ARBEJDSBÆNKE
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={478 + (i % 2) * 75}
            y={148 + Math.floor(i / 2) * 24}
            width="48"
            height="16"
            fill="#56605f"
            stroke="#858e8a"
          />
          <circle
            cx={502 + (i % 2) * 75}
            cy={172 + Math.floor(i / 2) * 24}
            r="3.5"
            fill="#f05500"
          />
        </g>
      ))}
      <ellipse cx="554" cy="310" rx="40" ry="14" fill="#596160" stroke="#a5aaa4" />
      <circle cx="522" cy="310" r="3.5" fill="#a5aaa4" />
      <circle cx="586" cy="310" r="3.5" fill="#a5aaa4" />
      <rect x="678" y="155" width="145" height="48" fill="#161a1b" stroke="#f05500" />
      <path
        d="M690 188l22-16 18 9 22-17 20 11 25-14 18 8"
        fill="none"
        stroke="#79a4a0"
        strokeWidth="2"
      />
      <path d="M691 194h119" stroke="#4f5857" />
      <rect x="681" y="300" width="60" height="30" fill="#515b5b" stroke="#87908b" />
      <rect x="758" y="300" width="60" height="30" fill="#515b5b" stroke="#87908b" />
      <path
        d="M686 308h49m-49 6h35M763 308h48m-48 6h38"
        stroke="#d2aa75"
        opacity=".75"
      />
      <path d="M90 379h760" stroke="#f05500" strokeWidth="4" />
      <path d="M105 389h735" stroke="#717977" strokeDasharray="8 7" />
      <text
        x="75"
        y="421"
        fill="#c9ceca"
        fontFamily="DM Mono, monospace"
        fontSize="10"
      >
        ENGDRAGET / MODULADGANG · RULLEPORT
      </text>
      <path d="M420 380v-15m0 0-5 8m5-8 5 8" stroke="#f05500" strokeWidth="2" />
      <text
        x="420"
        y="405"
        fill="#9aa19f"
        fontFamily="DM Mono, monospace"
        fontSize="9"
        textAnchor="middle"
      >
        PORT
      </text>
      <path d="M75 67v-13m0 0-5 8m5-8 5 8" stroke="#e6e3dc" strokeWidth="1.4" />
      <text x="71" y="47" fill="#e6e3dc" fontFamily="DM Mono, monospace" fontSize="9">
        N
      </text>
    </svg>
  )
}

function SitePlan() {
  return (
    <svg
      viewBox="0 0 760 470"
      role="img"
      aria-label="Konceptuelt siteplan-kort med Engdraget, jernbane, buffer og testpad"
    >
      <defs>
        <pattern id="sitegrid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="#687170" strokeWidth=".6" />
        </pattern>
      </defs>
      <rect width="760" height="470" fill="#252b2c" />
      <rect width="760" height="470" fill="url(#sitegrid)" opacity=".45" />
      <path d="M0 80 760 80M0 110 760 110" stroke="#697271" strokeDasharray="3 8" />
      <text x="25" y="57" fill="#929a98" fontFamily="DM Mono, monospace" fontSize="11">
        BOLIGOMRÅDE · NABOHENSYN
      </text>
      <path d="M0 139 760 139M0 160 760 160" stroke="#d1d1c9" strokeWidth="3" />
      <path d="M0 149 760 149" stroke="#f05500" strokeWidth="2" strokeDasharray="2 7" />
      {Array.from({ length: 32 }, (_, i) => (
        <path key={i} d={`M${i * 25} 135v30`} stroke="#89908d" strokeWidth="2" />
      ))}
      <text x="28" y="184" fill="#e5e2d8" fontFamily="DM Mono, monospace" fontSize="10">
        JERNBANESPOR · FAST BEGRÆNSNING
      </text>
      <path
        d="M110 205 590 205 680 385 190 415Z"
        fill="#333b3b"
        stroke="#f05500"
        strokeWidth="2"
      />
      <path
        d="M145 247 466 247 466 345 145 345Z"
        fill="#606b69"
        stroke="#bac0b9"
        strokeWidth="2"
      />
      <path d="M145 247 466 247 525 220 206 220Z" fill="#79827f" stroke="#bac0b9" />
      <path d="M466 247 525 220 525 320 466 345Z" fill="#414a49" stroke="#bac0b9" />
      <text
        x="305"
        y="296"
        textAnchor="middle"
        fill="#f1eee5"
        fontFamily="DM Mono, monospace"
        fontSize="12"
      >
        EKSISTERENDE HAL
      </text>
      <path d="M468 250 525 224 573 244 515 270Z" fill="#e0e1d7" stroke="#f05500" />
      <text
        x="523"
        y="245"
        fill="#252b2c"
        fontFamily="DM Mono, monospace"
        fontSize="8"
        textAnchor="middle"
      >
        KONTOR
      </text>
      <path
        d="M515 290 642 283 662 352 534 361Z"
        fill="#535b59"
        stroke="#d27843"
        strokeDasharray="5 4"
      />
      <text
        x="588"
        y="322"
        textAnchor="middle"
        fill="#f2a16c"
        fontFamily="DM Mono, monospace"
        fontSize="9"
      >
        TESTPAD
      </text>
      <rect x="533" y="370" width="54" height="22" fill="#bb5d27" stroke="#ef9a64" />
      <rect x="593" y="367" width="54" height="22" fill="#59696a" stroke="#a7b3af" />
      <path
        d="M533 376h54m-54 5h54m-54 5h54M593 373h54m-54 5h54m-54 5h54"
        stroke="#252b2c"
        opacity=".65"
      />
      <text
        x="594"
        y="410"
        textAnchor="middle"
        fill="#d3d5cd"
        fontFamily="DM Mono, monospace"
        fontSize="8"
      >
        ISO-CONTAINERE
      </text>
      <path d="M0 405 125 395 206 367" fill="none" stroke="#d7d6cc" strokeWidth="12" />
      <path
        d="M0 405 125 395 206 367"
        fill="none"
        stroke="#f05500"
        strokeWidth="2"
        strokeDasharray="5 6"
      />
      <text x="23" y="439" fill="#e5e2d8" fontFamily="DM Mono, monospace" fontSize="10">
        ENGDRAGET · ADGANG
      </text>
      <path d="M203 367 221 361l-10 17" fill="#f05500" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${158 + i * 75},${197 + (i % 2) * 15})`}>
          <circle r="12" fill="#607467" stroke="#9aa891" />
          <path d="M0 7v10" stroke="#a79a75" strokeWidth="2" />
        </g>
      ))}
      <text x="25" y="227" fill="#aab2ad" fontFamily="DM Mono, monospace" fontSize="9">
        VEGETATION / STØJBUFFER
      </text>
      <g transform="translate(703 37)">
        <path d="M0 30V0m0 0-8 13m8-13 8 13" stroke="#f1eee5" strokeWidth="2" />
        <text x="-4" y="47" fill="#f1eee5" fontFamily="DM Mono, monospace" fontSize="11">
          N
        </text>
      </g>
      <circle cx="703" cy="447" r="7" fill="#f05500" />
      <circle cx="703" cy="447" r="14" fill="none" stroke="#f05500" opacity=".5" />
      <text
        x="683"
        y="425"
        textAnchor="end"
        fill="#e5e2d8"
        fontFamily="DM Mono, monospace"
        fontSize="9"
      >
        55.615251° N
      </text>
      <text
        x="683"
        y="462"
        textAnchor="end"
        fill="#aeb5b2"
        fontFamily="DM Mono, monospace"
        fontSize="9"
      >
        8.481507° Ø
      </text>
      <text x="25" y="459" fill="#828b89" fontFamily="DM Mono, monospace" fontSize="8">
        SCHEMATISK SITEPLAN · IKKE LANDMÅLING
      </text>
    </svg>
  )
}

function App() {
  const [selectedZone, setSelectedZone] = useState(1)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeZone = zones[selectedZone - 1]
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell" id="top">
      <header className="topbar">
        <Brand />
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Luk navigation' : 'Åbn navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          aria-label="Hovednavigation"
        >
          <a href="#vision" onClick={closeMenu}>
            Vision
          </a>
          <a href="#mission" onClick={closeMenu}>
            Mission
          </a>
          <a href="#plantegning" onClick={closeMenu}>
            Plantegning
          </a>
          <a href="#model3d" onClick={closeMenu}>
            3D-plan
          </a>
          <a href="#site" onClick={closeMenu}>
            Placering
          </a>
          <a href="#faser" onClick={closeMenu}>
            Faser
          </a>
          <a
            className="nav-cta"
            href="https://spacecon.dk"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            spacecon.dk <ArrowUpRight size={13} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="vision" aria-labelledby="hero-brand">
          <div className="hero-copy">
            <div className="eyebrow">Engdraget 7B · 6800 Varde · Fra spacecon.dk</div>
            <p className="hero-brand" id="hero-brand">
              SPACE <span>CON</span>
            </p>
            <h1>Vores nye kontor og værksted — til habitatet og til Grok Bot.</h1>
            <p className="hero-intro">
              Det sted, hvor visionen på{' '}
              <a className="inline-link" href="https://spacecon.dk" target="_blank" rel="noreferrer">
                spacecon.dk
              </a>{' '}
              bliver fysisk: prototypshal, kontor og Mission Ops i den eksisterende
              hall ved jernbanen — bygget, så vi kan starte en dag.
            </p>
            <div className="hero-status" aria-label="Status fra spacecon.dk">
              <span>
                <i className="status-dot" /> Tidlig udviklingsfase
              </span>
              <span>
                <i className="status-dot" /> Jordbaseret prototype planlagt
              </span>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#plantegning">
                Udforsk konceptet <ArrowDown size={14} />
              </a>
              <a
                className="button button-quiet"
                href="https://spacecon.dk"
                target="_blank"
                rel="noreferrer"
              >
                Åbn spacecon.dk <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="hero-scene">
            <HeroScene />
            <div className="scene-caption">
              Engdraget 7B · Varde · Konceptuel visualisering
            </div>
          </div>
        </section>

        <div className="ticker" aria-label="Space Con udvikler modulære habitatløsninger">
          <span>STANDARDISEREDE GRÆNSEFLADER</span>
          <b>✳</b>
          <span>MODULÆR ARKITEKTUR</span>
          <b>✳</b>
          <span>JORDBASERET PROTOTYPE</span>
          <b>✳</b>
          <span>GROK BOT MISSION OPS</span>
          <b>✳</b>
          <span>SPACECON.DK</span>
        </div>

        <section className="section mission-section" id="mission" aria-labelledby="mission-heading">
          <div className="section-inner mission-grid">
            <div>
              <div className="section-kicker">00 / Fra spacecon.dk</div>
              <h2 id="mission-heading">
                Hvorfor
                <br />
                stedet findes.
              </h2>
              <p className="section-lead">
                Space Con udvikler en modulær habitatarkitektur med standardiserede
                grænseflader — til Månen, Mars og analoganlæg på Jorden. HQ’et er det
                sted, hvor den jordbaserede prototype kan bygges og testes.
              </p>
              <div className="mission-links">
                <a
                  className="text-link"
                  href="https://spacecon.dk/#system"
                  target="_blank"
                  rel="noreferrer"
                >
                  Habitatsystemet på spacecon.dk <MoveUpRight size={12} />
                </a>
                <a
                  className="text-link"
                  href="https://spacecon.dk/om-os/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Menneskene bag <MoveUpRight size={12} />
                </a>
                <a
                  className="text-link"
                  href="https://spacecon.dk/kontakt/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Start samtalen <MoveUpRight size={12} />
                </a>
              </div>
            </div>
            <div className="mission-panel">
              <figure className="mission-visual">
                <img
                  src="/brand/habitat.jpg"
                  alt="Space Con — to habitatmoduler på Månen med Jorden over horisonten"
                  width={1200}
                  height={630}
                />
                <figcaption>Konceptvisualisering · ikke en færdig prototype · spacecon.dk</figcaption>
              </figure>
              <ul className="principle-list">
                <li>
                  <span>01</span>
                  <div>
                    <strong>Standardiserede grænseflader</strong>
                    <p>Én mekanisk og elektrisk standard for alle koblinger.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>Modulær arkitektur</strong>
                    <p>Gentagelige byggesten — fra Månen til Mars uden at starte forfra.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Jordbaseret prototype</strong>
                    <p>Næste større milepæl på spacecon.dk — det her HQ skal gøre den mulig.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section plan-section" id="plantegning" aria-labelledby="plan-heading">
          <div className="section-inner">
            <div className="section-head">
              <div>
                <div className="section-kicker">01 / Indretning · cirka-mål</div>
                <h2 id="plan-heading">
                  Rum til at
                  <br />
                  bygge videre.
                </h2>
              </div>
              <p className="section-lead">
                En foreløbig disponering af den eksisterende hall og
                kontorannex. Vælg en zone — alle mål er omtrentlige.
              </p>
            </div>
            <div className="plan-layout">
              <div className="plan-canvas">
                <FloorPlan selected={selectedZone} onSelect={setSelectedZone} />
                <div className="zone-list" role="group" aria-label="Vælg område">
                  {zones.map((zone) => (
                    <button
                      key={zone.id}
                      type="button"
                      className={`zone-chip ${selectedZone === zone.id ? 'active' : ''}`}
                      onClick={() => setSelectedZone(zone.id)}
                      aria-pressed={selectedZone === zone.id}
                    >
                      {String(zone.id).padStart(2, '0')} / {zone.short}
                    </button>
                  ))}
                </div>
              </div>
              <aside className="zone-panel" aria-live="polite" aria-atomic="true">
                <span className="zone-count">
                  Zone {String(activeZone.id).padStart(2, '0')} / 06
                </span>
                <h3>{activeZone.title}</h3>
                <p>{activeZone.description}</p>
                <ul className="zone-details">
                  {activeZone.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <div className="zone-hint">
                  Vælg en anden zone med tastatur eller klik.
                  <br />
                  Plantegning er vejledende.
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section model3d-section" id="model3d" aria-labelledby="model3d-heading">
          <div className="section-inner">
            <div className="section-head">
              <div>
                <div className="section-kicker">01b / 3D-plan · Engdraget 7B</div>
                <h2 id="model3d-heading">
                  Grund og
                  <br />
                  værksted i 3D.
                </h2>
              </div>
              <p className="section-lead">
                Drejbaren model af grunden: hall, kontorannex, yard, jernbane og
                zoner. Klik en volumen for at synce med plantegningen.
              </p>
            </div>
            <div className="model3d-frame">
              <Suspense
                fallback={
                  <div className="model3d-fallback">
                    <Box size={22} />
                    Indlæser 3D-plan…
                  </div>
                }
              >
                <Site3D selectedZone={selectedZone} onSelectZone={setSelectedZone} />
              </Suspense>
            </div>
            <div className="zone-list model3d-zones" role="group" aria-label="Vælg zone i 3D">
              {zones.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  className={`zone-chip ${selectedZone === zone.id ? 'active' : ''}`}
                  onClick={() => setSelectedZone(zone.id)}
                  aria-pressed={selectedZone === zone.id}
                >
                  {String(zone.id).padStart(2, '0')} / {zone.short}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section site-section" id="site" aria-labelledby="site-heading">
          <div className="section-inner site-grid">
            <div>
              <div className="section-kicker">02 / Beliggenhed · Varde</div>
              <h2 id="site-heading">
                En adresse.
                <br />
                En mulighed.
              </h2>
              <p className="section-lead">
                Engdraget 7B er den konceptuelle placering. Jernbanen,
                nabobebyggelsen og adgangen er præmisser i skitsen — ikke
                afklarede tilladelser.
              </p>
              <div className="site-meta">
                <div className="meta-cell">
                  <span>Konceptadresse</span>
                  <strong>Engdraget 7B</strong>
                </div>
                <div className="meta-cell">
                  <span>Postnummer</span>
                  <strong>6800 Varde</strong>
                </div>
                <div className="meta-cell">
                  <span>Koordinater</span>
                  <strong>55.615251, 8.481507</strong>
                </div>
                <div className="meta-cell">
                  <span>Vigtig begrænsning</span>
                  <strong>Jernbane & naboer</strong>
                </div>
              </div>
              <div className="map-links">
                <a
                  className="text-link"
                  href="https://maps.app.goo.gl/ZCaCqFEuEK2EKcNA9"
                  target="_blank"
                  rel="noreferrer"
                >
                  Åbn i Google Maps <MoveUpRight size={12} />
                </a>
                <a
                  className="text-link"
                  href="https://www.openstreetmap.org/?mlat=55.6152507&mlon=8.4815070#map=17/55.6152507/8.4815070"
                  target="_blank"
                  rel="noreferrer"
                >
                  Se i OpenStreetMap <MoveUpRight size={12} />
                </a>
              </div>
            </div>
            <div className="site-art">
              <SitePlan />
            </div>
          </div>
        </section>

        <section className="section phase-section" id="faser" aria-labelledby="phase-heading">
          <div className="section-inner">
            <div className="section-head">
              <div>
                <div className="section-kicker">03 / Mulig udviklingsvej</div>
                <h2 id="phase-heading">
                  Ét skridt ad
                  <br />
                  gangen.
                </h2>
              </div>
              <p className="section-lead">
                En jordnær rækkefølge uden kalenderdatoer. Hvert trin forudsætter
                afklaring, finansiering og relevante myndighedsforhold.
              </p>
            </div>
            <p className="phase-bridge">
              Faserne her understøtter milepælene på{' '}
              <a href="https://spacecon.dk" target="_blank" rel="noreferrer">
                spacecon.dk
              </a>
              : fra koncept og systemarkitektur frem mod den jordbaserede
              prototype.
            </p>
            <div className="phase-list">
              <article className="phase-row">
                <span className="phase-num">FASE 0</span>
                <h3>Koncept & tilladelser</h3>
                <div>
                  <p>
                    Afklar stedets egnethed, dialog med relevante parter og
                    rammerne for næste beslutning — i tråd med koncept- og
                    systemarkitekturarbejdet.
                  </p>
                  <span className="phase-tag">Matcher spacecon.dk · koncept i gang</span>
                </div>
              </article>
              <article className="phase-row">
                <span className="phase-num">FASE 1</span>
                <h3>Ibrugtagning af hall + kontorannex</h3>
                <div>
                  <p>
                    Fit-out af eksisterende hall og kontorannex, så holdet har et
                    sted at arbejde mens 3D-modeller og tekniske analyser fortsætter.
                  </p>
                  <span className="phase-tag">Indretning · forudsat afklaring</span>
                </div>
              </article>
              <article className="phase-row">
                <span className="phase-num">FASE 2</span>
                <h3>Værkstedsopgradering</h3>
                <div>
                  <p>
                    Rulleport, kran/hoist og el-kapacitet til modulsektioner —
                    klar til tekniske samarbejdspartnere og mockhardware.
                  </p>
                  <span className="phase-tag">Teknisk opgradering</span>
                </div>
              </article>
              <article className="phase-row">
                <span className="phase-num">FASE 3</span>
                <h3>Jordbaseret prototype / analog bay</h3>
                <div>
                  <p>
                    Det næste større mål på spacecon.dk: integration og
                    afprøvning af den jordbaserede habitatprototype i hallen.
                  </p>
                  <span className="phase-tag">Planlagt milepæl · spacecon.dk</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section systems-section" aria-labelledby="systems-heading">
          <div className="section-inner systems-wrap">
            <div>
              <div className="section-kicker">04 / Bygningens sprog</div>
              <h2 id="systems-heading">
                Robust.
                <br />
                Nøgternt.
                <br />
                Til at bygge.
              </h2>
              <p className="section-lead">
                Materialer og systemer tænkt til et funktionelt værksted — altid
                afhængigt af bygningens faktiske stand og projektering.
              </p>
            </div>
            <div className="systems-list">
              {[
                'Stålramme',
                'Sandwich- / metalbeklædning eller murstensgavle',
                'Betongulv med epoxy i værksted',
                'LED high-bay belysning',
                'Trefaset strøm',
                'Varmepumpe',
                'Akustiske hensyn mod boliger',
                'Store nord- / gårdvendte kontorvinduer',
              ].map((item, index) => (
                <div className="system-item" key={item}>
                  <span className="system-index">0{index + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="disclaimer" id="konceptstatus">
          <RadioTower size={21} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <strong>Konceptstatus · tidlig udviklingsfase</strong>
            <p>
              Denne side udvider visionen fra{' '}
              <a href="https://spacecon.dk" target="_blank" rel="noreferrer">
                spacecon.dk
              </a>{' '}
              — den er ikke et løfte om, at Engdraget 7B er købt, godkendt eller
              bygget. Siteoplysninger, visualiseringer og cirka-mål er skitser til
              videre undersøgelse. Den jordbaserede prototype forbliver den
              planlagte milepæl på hjemmesiden.
            </p>
          </div>
        </section>

        <section className="web-cta" aria-labelledby="web-cta-heading">
          <div className="section-inner web-cta-inner">
            <div>
              <div className="section-kicker">spacecon.dk</div>
              <h2 id="web-cta-heading">Der er langt til opsendelse.</h2>
              <p>
                Det er nu, grundlaget lægges — og nu, samtalerne føres. Se
                habitatsystemet, holdet og samarbejdssporene på vores hjemmeside.
              </p>
            </div>
            <div className="web-cta-actions">
              <a
                className="button button-primary"
                href="https://spacecon.dk"
                target="_blank"
                rel="noreferrer"
              >
                Gå til spacecon.dk <ArrowUpRight size={14} />
              </a>
              <a
                className="button button-quiet"
                href="https://spacecon.dk/kontakt/"
                target="_blank"
                rel="noreferrer"
              >
                Kontakt
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <div>
            <Brand href="https://spacecon.dk" />
            <p>
              Standardiserede habitatsystemer
              <br />
              til Månen, Mars og analoganlæg på Jorden.
            </p>
            <div className="footer-site-links">
              <a href="https://spacecon.dk/" target="_blank" rel="noreferrer">
                Start
              </a>
              <a href="https://spacecon.dk/samarbejde/" target="_blank" rel="noreferrer">
                Samarbejde
              </a>
              <a href="https://spacecon.dk/om-os/" target="_blank" rel="noreferrer">
                Om os
              </a>
              <a href="https://spacecon.dk/faq/" target="_blank" rel="noreferrer">
                FAQ
              </a>
              <a href="https://spacecon.dk/kontakt/" target="_blank" rel="noreferrer">
                Kontakt
              </a>
            </div>
          </div>
          <div className="footer-address">
            <div>
              <span>Juridisk adresse</span>
              C/O Nico Sandvang Prang
              <br />
              Månevej 38
              <br />
              6800 Varde
            </div>
            <div>
              <span>Konceptadresse</span>
              Engdraget 7B
              <br />
              6800 Varde
            </div>
            <div>
              <span>Virksomhedsoplysninger</span>
              CVR 45887871
              <br />
              <a href="https://spacecon.dk" target="_blank" rel="noreferrer">
                spacecon.dk
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Space Con · Vision, ikke byggeplan</span>
          <a href="#top" className="text-link">
            Til toppen ↑
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
