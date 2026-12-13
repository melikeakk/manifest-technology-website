import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { siteConfig } from "@/config/site";
import { formatWhatsappNumber, whatsappHref } from "@/lib/whatsapp";

const platforms: { key: keyof typeof siteConfig.social; label: string; Icon: IconType }[] = [
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedinIn },
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
  { key: "x", label: "X", Icon: FaXTwitter },
  { key: "youtube", label: "YouTube", Icon: FaYoutube },
  { key: "github", label: "GitHub", Icon: FaGithub },
];

/**
 * Sosyal medya ikonları. Yalnızca src/config/site.ts içinde adresi girilmiş hesaplar gösterilir;
 * WhatsApp numarası tanımlıysa WhatsApp ikonu her zaman eklenir.
 */
export function SocialLinks({ tone = "light", size = "md" }: { tone?: "light" | "dark"; size?: "md" | "lg" }) {
  const items = platforms
    .map((p) => ({ ...p, href: siteConfig.social[p.key] }))
    .filter((p): p is typeof p & { href: string } => Boolean(p.href));
  const wa = whatsappHref();
  const box = size === "lg" ? "size-11" : "size-10";
  const cls =
    tone === "light"
      ? `${box} border-white/15 text-white/75 hover:border-white/40 hover:bg-white/10 hover:text-white`
      : `${box} border-line text-ink/70 hover:border-electric-500/40 hover:bg-electric-500/5 hover:text-electric-600`;
  if (!items.length && !wa) return null;
  return (
    <ul className="flex flex-wrap gap-2.5" aria-label="Sosyal medya hesaplarımız">
      {wa && (
        <li>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp: ${formatWhatsappNumber()} (yeni sekmede açılır)`}
            className={`flex items-center justify-center rounded-full border transition-colors ${cls}`}
          >
            <FaWhatsapp className="size-[18px]" aria-hidden />
          </a>
        </li>
      )}
      {items.map(({ key, label, Icon, href }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (yeni sekmede açılır)`}
            className={`flex items-center justify-center rounded-full border transition-colors ${cls}`}
          >
            <Icon className="size-[17px]" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
