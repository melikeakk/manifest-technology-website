import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { siteConfig, socialLinks } from "@/config/site";
import { legalNav, routes } from "@/config/navigation";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

const socialLabels: Record<string, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  instagram: "Instagram",
  x: "X",
  youtube: "YouTube",
};

export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone, address } = siteConfig.contact;
  const socials = socialLinks();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="grid-lines-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x relative pt-20 pb-28 lg:pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-white/55">{siteConfig.tagline}</p>
            <p lang="en" className="mt-2 font-mono text-[11px] tracking-[0.18em] text-white/35 uppercase">{siteConfig.taglineEn}</p>
            {(email || phone || address) && (
              <ul className="mt-8 space-y-3 text-[14px] text-white/70">
                {email && (
                  <li className="flex items-center gap-3">
                    <Mail className="size-4 text-electric-300" aria-hidden />
                    <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
                  </li>
                )}
                {phone && (
                  <li className="flex items-center gap-3">
                    <Phone className="size-4 text-electric-300" aria-hidden />
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-white">{phone}</a>
                  </li>
                )}
                {address && (
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 text-electric-300" aria-hidden />
                    <span>{address}</span>
                  </li>
                )}
              </ul>
            )}
          </div>

          <FooterCol title="Hizmetler">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`${routes.services}/${s.slug}`}>{s.title}</FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Projeler">
            {projects.map((p) => (
              <FooterLink key={p.slug} href={`${routes.projects}/${p.slug}`}>{p.name}</FooterLink>
            ))}
            <FooterLink href={routes.projects}>Tüm projeler</FooterLink>
          </FooterCol>

          <FooterCol title="Kurumsal">
            <FooterLink href={routes.about}>Hakkımızda</FooterLink>
            <FooterLink href={routes.technology}>Teknoloji ve Yetkinlikler</FooterLink>
            <FooterLink href={routes.contact}>Teklif Al / İletişim</FooterLink>
            {socials.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] text-white/55 transition-colors hover:text-white"
                >
                  {socialLabels[s.key] ?? s.key}
                  <ArrowUpRight className="size-3" aria-hidden />
                </a>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} {siteConfig.legalName || siteConfig.name}. Tüm hakları saklıdır.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="hover:text-white" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-5 text-white/40">{title}</p>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[14px] text-white/60 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
