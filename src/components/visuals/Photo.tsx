import Image from "next/image";
import {
  Brain,
  Code2,
  Compass,
  Database,
  Eye,
  Globe2,
  Layers,
  MessagesSquare,
  Server,
  Target,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Media, MediaTheme } from "@/content/media";

const themes: Record<MediaTheme, { Icon: LucideIcon; from: string; to: string; glow: string }> = {
  architecture: { Icon: Layers, from: "#0A1230", to: "#1B2A5E", glow: "rgba(47,107,255,0.45)" },
  ai: { Icon: Brain, from: "#0A1230", to: "#2A1B6E", glow: "rgba(123,92,255,0.5)" },
  code: { Icon: Code2, from: "#0A1230", to: "#13306B", glow: "rgba(47,107,255,0.5)" },
  workflow: { Icon: Workflow, from: "#071027", to: "#1B2A5E", glow: "rgba(94,140,255,0.45)" },
  web: { Icon: Globe2, from: "#0A1230", to: "#20307A", glow: "rgba(143,176,255,0.4)" },
  data: { Icon: Database, from: "#050A1C", to: "#16336E", glow: "rgba(47,107,255,0.5)" },
  consult: { Icon: Compass, from: "#0A1230", to: "#2C2470", glow: "rgba(157,135,255,0.45)" },
  mission: { Icon: Target, from: "#0A1230", to: "#1F55E0", glow: "rgba(143,176,255,0.45)" },
  vision: { Icon: Eye, from: "#0A1230", to: "#4A35C9", glow: "rgba(157,135,255,0.5)" },
  about: { Icon: Users, from: "#0A1230", to: "#1B2A5E", glow: "rgba(47,107,255,0.4)" },
  contact: { Icon: MessagesSquare, from: "#0A1230", to: "#1F3B8F", glow: "rgba(94,140,255,0.45)" },
  tech: { Icon: Server, from: "#050A1C", to: "#1B2A5E", glow: "rgba(47,107,255,0.45)" },
};

/**
 * Görsel alanı. Fotoğraf tanımlıysa next/image ile optimize edilmiş olarak gösterilir;
 * tanımlı değilse markaya uygun özgün bir kompozisyon çizilir. Üst öğe `relative` ve boyutlu olmalıdır.
 */
export function Photo({
  media,
  sizes = "100vw",
  priority = false,
  className = "",
  iconScale = "md",
}: {
  media: Media;
  sizes?: string;
  priority?: boolean;
  className?: string;
  iconScale?: "sm" | "md" | "lg";
}) {
  if (media.src) {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }
  const t = themes[media.theme];
  const iconSize = iconScale === "lg" ? "size-48 sm:size-64" : iconScale === "sm" ? "size-16" : "size-24 sm:size-28";
  return (
    <div
      role="img"
      aria-label={media.alt}
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${t.from} 0%, ${t.to} 100%)` }}
    >
      <div className="grid-lines-dark absolute inset-0 opacity-80" />
      <div className="absolute -top-1/4 -right-1/4 h-3/4 w-3/4 rounded-full blur-[80px]" style={{ background: t.glow }} />
      <div className="absolute -bottom-1/3 -left-1/4 h-2/3 w-2/3 rounded-full bg-violet-500/20 blur-[90px]" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
        <g fill="none" stroke="rgba(255,255,255,0.10)">
          <circle cx="300" cy="150" r="70" />
          <circle cx="300" cy="150" r="115" strokeDasharray="3 6" />
          <circle cx="300" cy="150" r="160" />
        </g>
        <g fill="rgba(143,176,255,0.55)">
          <rect x="62" y="64" width="7" height="7" transform="rotate(45 65.5 67.5)" />
          <rect x="120" y="230" width="5" height="5" transform="rotate(45 122.5 232.5)" />
          <rect x="360" y="40" width="6" height="6" transform="rotate(45 363 43)" />
        </g>
      </svg>
      <t.Icon
        className={`absolute top-1/2 right-[12%] -translate-y-1/2 text-white/85 ${iconSize}`}
        strokeWidth={0.9}
        aria-hidden
      />
    </div>
  );
}
