import type { ProjectVisual as Kind } from "@/content/projects";

/** Her proje için özgün, vektörel kapak kompozisyonu. Stok görsel kullanılmaz. */
export function ProjectVisual({ kind, className = "" }: { kind: Kind; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-navy-900 ${className}`}>
      <div className="grid-lines-dark absolute inset-0 opacity-70" />
      {kind === "terrain" && <Terrain />}
      {kind === "map" && <MapGrid />}
      {kind === "modules" && <Modules />}
    </div>
  );
}

/* ── StratDef AI: topografik eş yükselti eğrileri + karar noktaları ── */
function contour(cx: number, cy: number, r: number, seed: number) {
  const pts: string[] = [];
  const steps = 72;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const k =
      1 +
      0.16 * Math.sin(3 * a + seed) +
      0.09 * Math.cos(5 * a + seed * 1.7) +
      0.05 * Math.sin(8 * a + seed * 0.6);
    const x = cx + Math.cos(a) * r * k * 1.25;
    const y = cy + Math.sin(a) * r * k * 0.82;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ") + "Z";
}

function Terrain() {
  const ringsA = Array.from({ length: 9 }, (_, i) => contour(250, 190, 18 + i * 17, 0.8 + i * 0.14));
  const ringsB = Array.from({ length: 6 }, (_, i) => contour(560, 300, 14 + i * 16, 2.2 + i * 0.2));
  return (
    <svg viewBox="0 0 720 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="pv-t" x1="0" x2="1">
          <stop offset="0" stopColor="#2F6BFF" />
          <stop offset="1" stopColor="#7B5CFF" />
        </linearGradient>
      </defs>
      {ringsA.map((d, i) => (
        <path key={`a${i}`} d={d} fill="none" stroke={i === 4 ? "rgba(143,176,255,0.55)" : "rgba(255,255,255,0.13)"} strokeWidth={i === 4 ? 1.2 : 1} />
      ))}
      {ringsB.map((d, i) => (
        <path key={`b${i}`} d={d} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      ))}
      <path d="M130 370 C 220 330, 250 262, 330 250 S 470 300, 540 300" fill="none" stroke="url(#pv-t)" strokeWidth="2" strokeDasharray="6 6" />
      {[
        [130, 370, "A"],
        [330, 250, "B"],
        [540, 300, "C"],
      ].map(([x, y, l]) => (
        <g key={l as string}>
          <circle cx={x as number} cy={y as number} r="14" fill="rgba(47,107,255,0.15)" />
          <circle cx={x as number} cy={y as number} r="4.5" fill="#fff" />
          <text x={(x as number) + (l === "C" ? -14 : 14)} y={(y as number) - 14} textAnchor={l === "C" ? "end" : "start"} fontFamily="JetBrains Mono, monospace" fontSize="11" fill="rgba(255,255,255,0.75)">
            {`SEÇENEK ${l}`}
          </text>
        </g>
      ))}
      <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="rgba(255,255,255,0.4)" letterSpacing="1">
        <text x="110" y="40">DEM · RASTER · 30 m</text>
        <text x="610" y="40" textAnchor="end">YÜKSELTİ ▲ 1.284 m</text>
      </g>
    </svg>
  );
}

/* ── Yakında: şehir ızgarası + yakınlık halkaları ── */
function MapGrid() {
  const pins = [
    [300, 160],
    [440, 250],
    [250, 290],
    [520, 150],
    [380, 330],
    [170, 190],
  ];
  return (
    <svg viewBox="0 0 720 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <g stroke="rgba(255,255,255,0.09)" strokeWidth="6" strokeLinecap="round">
        <path d="M-20 120 L740 70" />
        <path d="M-20 300 L740 360" />
        <path d="M120 -20 L200 460" />
        <path d="M520 -20 L470 460" />
      </g>
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="2">
        <path d="M-20 210 L740 215" />
        <path d="M320 -20 L345 460" />
        <path d="M640 -20 L600 460" />
        <path d="M-20 400 L300 -20" />
      </g>
      {[160, 110, 60].map((r, i) => (
        <circle key={r} cx="360" cy="230" r={r} fill={i === 2 ? "rgba(47,107,255,0.14)" : "none"} stroke={`rgba(143,176,255,${0.18 + i * 0.12})`} strokeDasharray={i === 0 ? "4 6" : undefined} />
      ))}
      {pins.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0 C -8 -10 -10 -14 -10 -18 A10 10 0 1 1 10 -18 C10 -14 8 -10 0 0Z" fill={i % 2 ? "#7B5CFF" : "#2F6BFF"} />
          <circle cx="0" cy="-18" r="3.5" fill="#fff" />
        </g>
      ))}
      <circle cx="360" cy="230" r="7" fill="#fff" />
      <circle cx="360" cy="230" r="13" fill="none" stroke="#fff" strokeOpacity="0.5" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="rgba(255,255,255,0.45)" letterSpacing="1">
        <text x="110" y="40">YAKINLIK ARAMASI · r = 2 km</text>
        <text x="610" y="40" textAnchor="end">6 SONUÇ</text>
        <text x="528" y="234">2 km</text>
      </g>
    </svg>
  );
}

/* ── Manifest Business OS: modüler gösterge paneli ── */
function Modules() {
  const bars = [38, 56, 44, 72, 64, 88, 76];
  return (
    <svg viewBox="0 0 720 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="pv-m" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5E8CFF" />
          <stop offset="1" stopColor="#7B5CFF" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <g fill="rgba(10,18,48,0.85)" stroke="rgba(255,255,255,0.14)">
        <rect x="60" y="60" width="290" height="150" rx="14" />
        <rect x="370" y="60" width="290" height="150" rx="14" />
        <rect x="60" y="230" width="290" height="150" rx="14" />
        <rect x="370" y="230" width="290" height="150" rx="14" />
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="rgba(255,255,255,0.5)" letterSpacing="1">
        <text x="80" y="88">MÜŞTERİ & CRM</text>
        <text x="390" y="88">YZ SATIŞ ASİSTANI</text>
        <text x="80" y="258">BÜYÜME</text>
        <text x="390" y="258">OPERASYON</text>
      </g>
      {/* CRM rows */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx="92" cy={116 + i * 24} r="7" fill="rgba(255,255,255,0.12)" />
          <rect x="108" y={112 + i * 24} width={120 - i * 14} height="7" rx="3.5" fill="rgba(255,255,255,0.18)" />
          <rect x="280" y={112 + i * 24} width="44" height="7" rx="3.5" fill={i === 1 ? "#2F6BFF" : "rgba(255,255,255,0.1)"} />
        </g>
      ))}
      {/* Assistant chat */}
      <rect x="392" y="106" width="170" height="26" rx="13" fill="rgba(255,255,255,0.08)" />
      <rect x="470" y="142" width="170" height="26" rx="13" fill="rgba(47,107,255,0.35)" />
      <circle cx="410" cy="184" r="3" fill="#8FB0FF" />
      <circle cx="422" cy="184" r="3" fill="#8FB0FF" opacity="0.6" />
      <circle cx="434" cy="184" r="3" fill="#8FB0FF" opacity="0.3" />
      {/* Growth bars */}
      {bars.map((h, i) => (
        <rect key={i} x={86 + i * 34} y={360 - h} width="20" height={h} rx="4" fill="url(#pv-m)" />
      ))}
      {/* Ops line */}
      <path d="M392 340 L430 318 L468 326 L506 296 L544 304 L582 276 L638 284" fill="none" stroke="#8FB0FF" strokeWidth="2" />
      <path d="M392 340 L430 318 L468 326 L506 296 L544 304 L582 276 L638 284 L638 360 L392 360Z" fill="rgba(94,140,255,0.12)" />
    </svg>
  );
}
