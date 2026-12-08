"use client";

import { motion, useReducedMotion } from "framer-motion";

type Chip = { id: string; x: number; y: number; w: number; label: string; accent?: boolean };

const layers = [
  { y: 92, label: "01 · INTERFACE" },
  { y: 212, label: "02 · SERVICES & APIs" },
  { y: 332, label: "03 · DATA" },
  { y: 452, label: "04 · INTELLIGENCE" },
];

const chips: Chip[] = [
  { id: "web", x: 168, y: 92, w: 96, label: "Web" },
  { id: "mobile", x: 300, y: 92, w: 96, label: "Mobile" },
  { id: "panel", x: 432, y: 92, w: 96, label: "Dashboard" },
  { id: "api", x: 234, y: 212, w: 124, label: "API Gateway" },
  { id: "auto", x: 390, y: 212, w: 124, label: "Automation" },
  { id: "pg", x: 168, y: 332, w: 104, label: "Relational" },
  { id: "geo", x: 300, y: 332, w: 104, label: "Geospatial" },
  { id: "evt", x: 432, y: 332, w: 104, label: "Events" },
  { id: "ai", x: 300, y: 452, w: 250, label: "Models · LLM · Decision Support", accent: true },
];

const byId = Object.fromEntries(chips.map((c) => [c.id, c]));

const links: [string, string][] = [
  ["web", "api"],
  ["mobile", "api"],
  ["panel", "auto"],
  ["mobile", "auto"],
  ["api", "pg"],
  ["api", "geo"],
  ["auto", "evt"],
  ["auto", "geo"],
  ["pg", "ai"],
  ["geo", "ai"],
  ["evt", "ai"],
];

function linkPath(a: Chip, b: Chip) {
  const y1 = a.y + 17;
  const y2 = b.y - 17;
  const my = (y1 + y2) / 2;
  return `M${a.x},${y1} C${a.x},${my} ${b.x},${my} ${b.x},${y2}`;
}

export function HeroVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative aspect-square w-full max-w-[560px]">
      <div className="absolute inset-0 rounded-[28px] border border-white/10 bg-gradient-to-b from-navy-800/60 to-navy-950/40 backdrop-blur-sm" />
      <svg viewBox="0 0 560 560" className="relative h-full w-full" role="img" aria-label="Arayüz, servis, veri ve yapay zekâ katmanlarından oluşan yazılım mimarisi görseli">
        <defs>
          <linearGradient id="hv-accent" x1="0" x2="1">
            <stop offset="0" stopColor="#2F6BFF" />
            <stop offset="1" stopColor="#7B5CFF" />
          </linearGradient>
          <linearGradient id="hv-flow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5E8CFF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#5E8CFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#9D87FF" stopOpacity="0" />
          </linearGradient>
          <pattern id="hv-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.08)" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="560" height="560" rx="28" fill="url(#hv-dots)" />

        {/* top bar */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="rgba(255,255,255,0.45)">
          <circle cx="30" cy="30" r="3.5" fill="#2F6BFF" />
          <text x="42" y="33.5" letterSpacing="1.5">SYSTEM ARCHITECTURE</text>
          <text x="530" y="33.5" textAnchor="end" letterSpacing="1.5">v1.0</text>
        </g>
        <line x1="20" y1="52" x2="540" y2="52" stroke="rgba(255,255,255,0.08)" />

        {/* layers */}
        {layers.map((l) => (
          <g key={l.label}>
            <line x1="20" x2="540" y1={l.y + 50} y2={l.y + 50} stroke="rgba(255,255,255,0.05)" strokeDasharray="2 6" />
            <text
              x="26"
              y={l.y + 4}
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
              letterSpacing="1.2"
              fill="rgba(255,255,255,0.32)"
              transform={`rotate(-90 26 ${l.y + 4})`}
              textAnchor="middle"
            >
              {l.label}
            </text>
          </g>
        ))}

        {/* links */}
        {links.map(([a, b], i) => {
          const d = linkPath(byId[a], byId[b]);
          return (
            <g key={`${a}-${b}`}>
              <motion.path
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.3 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              />
              {!reduce && (
                <circle r="2.2" fill="#8FB0FF">
                  <animateMotion dur={`${3.2 + (i % 4) * 0.6}s`} begin={`${1.5 + i * 0.35}s`} repeatCount="indefinite" path={d} />
                  <animate attributeName="opacity" values="0;1;1;0" dur={`${3.2 + (i % 4) * 0.6}s`} begin={`${1.5 + i * 0.35}s`} repeatCount="indefinite" />
                </circle>
              )}
            </g>
          );
        })}

        {/* chips */}
        {chips.map((c, i) => (
          <motion.g
            key={c.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <rect
              x={c.x - c.w / 2}
              y={c.y - 17}
              width={c.w}
              height="34"
              rx="9"
              fill={c.accent ? "rgba(47,107,255,0.12)" : "rgba(10,18,48,0.9)"}
              stroke={c.accent ? "url(#hv-accent)" : "rgba(255,255,255,0.16)"}
              strokeWidth={c.accent ? 1.4 : 1}
            />
            <circle cx={c.x - c.w / 2 + 13} cy={c.y} r="2.6" fill={c.accent ? "#9D87FF" : "#5E8CFF"} />
            <text
              x={c.x + 6}
              y={c.y + 4}
              textAnchor="middle"
              fontFamily="Inter Variable, Inter, sans-serif"
              fontSize="11.5"
              fontWeight="500"
              fill={c.accent ? "#ffffff" : "rgba(255,255,255,0.82)"}
            >
              {c.label}
            </text>
          </motion.g>
        ))}

        {/* readout */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="rgba(255,255,255,0.4)" letterSpacing="1">
          <line x1="20" y1="508" x2="540" y2="508" stroke="rgba(255,255,255,0.08)" />
          <text x="34" y="533">DISCOVER</text>
          <text x="150" y="533">DESIGN</text>
          <text x="250" y="533">ENGINEER</text>
          <text x="364" y="533">DEPLOY</text>
          <text x="530" y="533" textAnchor="end" fill="#8FB0FF">● EVOLVE</text>
        </g>
      </svg>
    </div>
  );
}
