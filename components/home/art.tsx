// The home page's illustrations: flat landscapes in the same style and palette as the product
// art in public/products, drawn as inline SVG so they stay sharp at any width and cost no requests.

// A pine: a short trunk under three stacked tiers. (x, y) is the base of the trunk.
function pine(x: number, y: number, h: number): string {
  const w = h * 0.42;
  const tier = (top: number, bottom: number, half: number) => `M${x} ${top} L${x + half} ${bottom} L${x - half} ${bottom} Z`;
  return [
    `M${x - h * 0.03} ${y} h${h * 0.06} v${-h * 0.14} h${-h * 0.06} Z`,
    tier(y - h * 0.62, y - h * 0.12, w * 0.5),
    tier(y - h * 0.82, y - h * 0.38, w * 0.4),
    tier(y - h, y - h * 0.6, w * 0.3),
  ].join(" ");
}

function Pines({ trees, fill, snow }: { trees: [number, number, number][]; fill: string; snow?: string }) {
  return (
    <g>
      <g fill={fill}>
        {trees.map(([x, y, h]) => (
          <path key={`${x}-${y}`} d={pine(x, y, h)} />
        ))}
      </g>
      {snow && (
        <g fill={snow}>
          {trees.map(([x, y, h]) => (
            <path key={`${x}-${y}`} d={pineSnow(x, y, h)} />
          ))}
        </g>
      )}
    </g>
  );
}

// Snow resting on a pine: a cap at the top of each tier, matching pine()'s geometry.
function pineSnow(x: number, y: number, h: number): string {
  const w = h * 0.42;
  const cap = (top: number, bottom: number, half: number, depth: number) => {
    const d = (bottom - top) * depth;
    const hw = half * depth;
    return `M${x} ${top} L${x + hw} ${top + d} Q${x + hw * 0.5} ${top + d * 0.8} ${x} ${top + d * 0.95} Q${x - hw * 0.5} ${top + d * 0.8} ${x - hw} ${top + d} Z`;
  };
  return [
    cap(y - h * 0.62, y - h * 0.12, w * 0.5, 0.28),
    cap(y - h * 0.82, y - h * 0.38, w * 0.4, 0.32),
    cap(y - h, y - h * 0.6, w * 0.3, 0.45),
  ].join(" ");
}

// Deterministic pseudo-random numbers, so the server and client draw the same snow.
function seeded(i: number, salt: number): number {
  const v = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

// Falling snow over a scene. The flakes are CSS-animated (app/globals.css) and hold still
// for anyone who prefers reduced motion.
export function Snowfall({ count = 70, className }: { count?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none overflow-hidden ${className ?? ""}`}>
      {Array.from({ length: count }, (_, i) => {
        const size = 3 + seeded(i, 1) * 6;
        const duration = 9 + seeded(i, 2) * 10;
        const style = {
          left: `${seeded(i, 3) * 100}%`,
          width: size,
          height: size,
          opacity: 0.55 + seeded(i, 4) * 0.4,
          animationDuration: `${duration}s`,
          animationDelay: `${-seeded(i, 5) * duration}s`,
          "--drift": `${(seeded(i, 6) - 0.5) * 120}px`,
          "--rest": `${seeded(i, 7) * 700}px`,
        } as React.CSSProperties;
        return <span key={i} className="snowflake" style={style} />;
      })}
    </div>
  );
}

// A winter dusk over snowy ridges. Sized to cover a wide hero; the text sits in the sky at the left.
export function HeroLandscape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef3f5" />
          <stop offset="55%" stopColor="#e3e9ee" />
          <stop offset="100%" stopColor="#f1d7cb" />
        </linearGradient>
        <radialGradient id="hero-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbe3c2" />
          <stop offset="100%" stopColor="#f5c9a0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#hero-sky)" />
      <circle cx="1170" cy="470" r="200" fill="#f8e2d2" opacity="0.6" />
      <circle cx="1170" cy="470" r="104" fill="url(#hero-sun)" />
      <path d="M0 585 L170 495 L300 540 L460 420 L610 515 L760 450 L900 535 L1050 395 L1210 490 L1370 430 L1600 520 V900 H0 Z" fill="#b9c8cf" />
      <path
        d="M1050 395 L1120 450 L1095 446 L1072 462 L1050 444 L1026 462 L1004 446 L980 450 Z M460 420 L525 471 L500 468 L480 482 L460 466 L438 482 L418 468 L396 471 Z M1370 430 L1420 461 L1398 460 L1382 470 L1370 460 L1355 470 L1340 460 L1320 461 Z M170 495 L215 519 L196 520 L182 528 L170 520 L158 528 L144 520 L125 519 Z"
        fill="#f7fafb"
      />
      <path d="M0 655 L130 575 L250 625 L410 515 L560 615 L700 555 L860 650 L1000 570 L1150 630 L1310 535 L1470 620 L1600 585 V900 H0 Z" fill="#dde6ea" />
      <path d="M0 735 Q200 660 400 715 T800 700 T1200 712 T1600 672 V900 H0 Z" fill="#f4f7f8" />
      <Pines
        fill="#4c5a35"
        snow="#f7fafb"
        trees={[
          [1080, 720, 90],
          [1120, 716, 120],
          [1160, 718, 80],
          [1420, 690, 110],
          [1460, 686, 140],
          [1500, 684, 95],
          [300, 706, 85],
          [335, 708, 110],
          // Near the middle, so a phone's narrow crop keeps a few trees.
          [700, 712, 95],
          [740, 708, 130],
          [785, 712, 85],
        ]}
      />
      <path d="M0 815 Q320 750 660 800 T1600 780 V900 H0 Z" fill="#e4ebee" />
      <path d="M0 860 Q400 820 800 850 T1600 835 V900 H0 Z" fill="#d3dee3" />
      <Pines
        fill="#263022"
        snow="#ffffff"
        trees={[
          [60, 830, 210],
          [130, 820, 280],
          [200, 826, 190],
          [1300, 812, 200],
          [1370, 800, 300],
          [1450, 808, 240],
          [1530, 815, 180],
          [1580, 812, 260],
        ]}
      />
    </svg>
  );
}

// A snowy trail winding up a frosted valley, for the layering story.
export function TrailScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="trail-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfdbe1" />
          <stop offset="100%" stopColor="#eef3f5" />
        </linearGradient>
      </defs>
      <rect width="800" height="900" fill="url(#trail-sky)" />
      <path d="M0 360 L120 270 L230 320 L380 190 L520 300 L640 240 L800 330 V900 H0 Z" fill="#b9c8cf" />
      <path d="M380 190 L440 238 L416 236 L398 248 L380 234 L360 248 L342 236 L320 238 Z M640 240 L680 266 L662 265 L650 272 L640 265 L628 272 L616 265 L600 266 Z" fill="#f7fafb" />
      <path d="M0 470 L150 390 L300 450 L470 360 L620 440 L800 400 V900 H0 Z" fill="#dde6ea" />
      <Pines
        fill="#6b7a4b"
        snow="#f7fafb"
        trees={[
          [90, 470, 80],
          [125, 466, 100],
          [640, 452, 90],
          [680, 448, 115],
          [720, 452, 85],
        ]}
      />
      <path d="M0 600 Q200 520 400 570 T800 540 V900 H0 Z" fill="#f4f7f8" />
      <path d="M455 560 Q430 600 470 640 Q540 700 420 760 Q300 820 360 900 H520 Q440 830 560 770 Q690 700 560 630 Q500 600 480 560 Z" fill="#c9d6dc" />
      <Pines
        fill="#3f4a2e"
        snow="#ffffff"
        trees={[
          [40, 700, 200],
          [110, 690, 260],
          [180, 700, 170],
          [660, 690, 230],
          [740, 680, 290],
        ]}
      />
      <path d="M0 860 Q200 800 400 840 T800 820 V900 H0 Z" fill="#e4ebee" />
      <g fill="#ffffff" opacity="0.85">
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={seeded(i, 11) * 800} cy={seeded(i, 12) * 620} r={1.5 + seeded(i, 13) * 3} />
        ))}
      </g>
    </svg>
  );
}

// A kitchen window on a snowy evening: lights strung, kettle on, mug waiting. For the home goods section.
export function KitchenScene({ className }: { className?: string }) {
  const bulbs = ["#b8433a", "#f2b257", "#6b7a4b", "#f4f1ea"];
  return (
    <svg viewBox="0 0 1600 640" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="kitchen-view" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b4a5c" />
          <stop offset="100%" stopColor="#8fa3b3" />
        </linearGradient>
      </defs>
      <rect width="1600" height="640" fill="#ece1d1" />
      {/* Window with the snowy view */}
      <rect x="250" y="70" width="560" height="400" rx="6" fill="#8a6a4a" />
      <rect x="270" y="90" width="520" height="360" fill="url(#kitchen-view)" />
      <circle cx="660" cy="190" r="34" fill="#f4f1ea" />
      <path d="M270 330 L370 270 L460 310 L560 240 L660 300 L790 260 V450 H270 Z" fill="#c9d6dc" />
      <path d="M270 390 Q420 340 560 380 T790 370 V450 H270 Z" fill="#eef3f5" />
      <Pines
        fill="#3f4a2e"
        snow="#ffffff"
        trees={[
          [320, 430, 110],
          [355, 434, 80],
          [720, 428, 120],
          [755, 432, 90],
        ]}
      />
      <g fill="#ffffff" opacity="0.9">
        {Array.from({ length: 36 }, (_, i) => (
          <circle key={i} cx={274 + seeded(i, 21) * 512} cy={94 + seeded(i, 22) * 290} r={1.5 + seeded(i, 23) * 2.5} />
        ))}
      </g>
      <rect x="526" y="90" width="8" height="360" fill="#8a6a4a" />
      <rect x="270" y="266" width="520" height="8" fill="#8a6a4a" />
      <rect x="230" y="466" width="600" height="18" rx="4" fill="#7a5c3e" />
      <path d="M232 468 Q260 456 300 462 T380 460 T470 463 T560 459 T650 462 T740 460 T828 466 Z" fill="#f4f7f8" />
      {/* String lights along the top of the window */}
      <path d="M240 78 Q307 118 375 82 T510 82 T645 82 T820 78" fill="none" stroke="#4a3626" strokeWidth="3" />
      {[275, 320, 365, 420, 470, 520, 580, 630, 680, 735, 785].map((x, i) => {
        const y = 80 + Math.abs(Math.sin(((x - 240) / 135) * Math.PI)) * 22;
        return <ellipse key={x} cx={x} cy={y + 9} rx="6" ry="9" fill={bulbs[i % bulbs.length]} />;
      })}
      {/* Wreath on the wall */}
      <circle cx="905" cy="250" r="52" fill="none" stroke="#3f4a2e" strokeWidth="26" />
      <circle cx="905" cy="250" r="52" fill="none" stroke="#6b7a4b" strokeWidth="10" strokeDasharray="6 10" />
      {[0, 50, 110, 160, 215, 270, 320].map((deg) => (
        <circle key={deg} cx={905 + Math.cos((deg * Math.PI) / 180) * 52} cy={250 + Math.sin((deg * Math.PI) / 180) * 52} r="6" fill="#b8433a" />
      ))}
      <path d="M905 300 l-24 -14 v30 Z M905 300 l24 -14 v30 Z M899 300 l-10 34 h8 l8 -24 l8 24 h8 l-10 -34 Z" fill="#b8433a" />
      {/* Plant on the sill */}
      <path d="M300 466 h70 l-8 -50 h-54 Z" fill="#b8673a" />
      <path d="M335 418 C300 380 300 350 318 330 C330 360 336 380 335 418 Z M335 418 C365 375 380 360 395 352 C385 385 365 405 335 418 Z M335 418 C330 370 340 340 352 320 C356 350 350 390 335 418 Z" fill="#6b7a4b" />
      {/* Shelf with jars and a mug */}
      <rect x="980" y="200" width="460" height="14" rx="3" fill="#7a5c3e" />
      <rect x="1010" y="120" width="70" height="80" rx="10" fill="#d9cdb6" />
      <rect x="1010" y="110" width="70" height="18" rx="5" fill="#8a6a4a" />
      <rect x="1100" y="140" width="60" height="60" rx="10" fill="#c4cab7" />
      <rect x="1100" y="130" width="60" height="16" rx="5" fill="#8a6a4a" />
      <path d="M1220 140 h70 v52 a8 8 0 0 1 -8 8 h-54 a8 8 0 0 1 -8 -8 Z" fill="#f4f1ea" />
      <path d="M1290 152 h14 a14 14 0 0 1 0 28 h-14" fill="none" stroke="#f4f1ea" strokeWidth="9" />
      <rect x="1330" y="130" width="22" height="70" rx="3" fill="#6b7a4b" />
      <rect x="1356" y="140" width="18" height="60" rx="3" fill="#b8673a" />
      <rect x="1378" y="124" width="24" height="76" rx="3" fill="#3f4a2e" />
      {/* Counter, kettle, mug, steam */}
      <rect x="0" y="540" width="1600" height="100" fill="#8a6a4a" />
      <rect x="0" y="530" width="1600" height="18" fill="#a5835f" />
      <ellipse cx="1130" cy="532" rx="150" ry="12" fill="rgba(0,0,0,0.12)" />
      <path d="M1030 530 Q1020 420 1130 405 Q1240 420 1230 530 Z" fill="#b8673a" />
      <path d="M1040 470 L960 430 L968 418 L1046 448 Z" fill="#b8673a" />
      <path d="M1075 408 Q1130 330 1185 408" fill="none" stroke="#4a3626" strokeWidth="14" strokeLinecap="round" />
      <ellipse cx="1130" cy="404" rx="30" ry="9" fill="#8f4f2c" />
      <path d="M952 400 q-14 -24 2 -46 q14 -22 0 -44 M985 395 q-14 -24 2 -46 q14 -22 0 -44" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
      <path d="M1320 530 v-66 h76 v62 a4 4 0 0 1 -4 4 Z" fill="#f4f1ea" />
      <path d="M1396 478 h14 a16 16 0 0 1 0 32 h-14" fill="none" stroke="#f4f1ea" strokeWidth="9" />
    </svg>
  );
}
