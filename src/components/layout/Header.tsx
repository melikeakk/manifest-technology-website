"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { mainNav, routes } from "@/config/navigation";
import { services } from "@/content/services";
import { serviceIcons } from "@/components/ui/icons";
import { QuoteLink } from "@/components/ui/QuoteLink";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sayfa değişince menüleri kapat (render sırasında durum ayarlama — effect gerektirmez)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMobileOpen(false), setMegaOpen(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const solid = scrolled || megaOpen;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "border-b border-line bg-white/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="container-x flex h-[76px] items-center justify-between">
        <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => {
            const active = isActive(item.href);
            const base = `relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] font-medium transition-colors 2xl:px-4 2xl:text-[14.5px] ${
              solid ? (active ? "text-ink" : "text-slate-text hover:text-ink") : active ? "text-white" : "text-white/70 hover:text-white"
            }`;
            if ("hasMenu" in item && item.hasMenu) {
              return (
                <div key={item.href} onMouseEnter={() => setMegaOpen(true)}>
                  <Link
                    href={item.href}
                    className={base}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onFocus={() => setMegaOpen(true)}
                  >
                    {item.label}
                    <ChevronDown className={`size-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`} aria-hidden />
                  </Link>
                </div>
              );
            }
            return (
              <Link key={item.href} href={item.href} className={base} onMouseEnter={() => setMegaOpen(false)}>
                {item.label}
                {active && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-electric-500" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={routes.mbosDemo}
            className="hidden items-center whitespace-nowrap rounded-full bg-electric-500 px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-electric-600 xl:inline-flex"
          >
            Ücretsiz Demo
          </a>
          {/* Müşteri uygulaması ayrı bir sistem: Link değil, tam sayfa geçişi */}
          <a
            href={routes.mbosLogin}
            className={`hidden items-center whitespace-nowrap rounded-full border px-4 py-2.5 text-[14px] font-medium transition-colors md:inline-flex lg:hidden xl:inline-flex ${
              solid ? "border-line text-ink hover:border-ink/30" : "border-white/25 text-white hover:border-white/60"
            }`}
          >
            Müşteri Girişi
          </a>
          <QuoteLink
            source="header"
            className={`hidden items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[14px] font-medium transition-all sm:inline-flex ${
              solid ? "bg-electric-500 text-white hover:bg-electric-600" : "bg-white text-ink hover:bg-white/90"
            }`}
          >
            Teklif Al
            <ArrowRight className="size-3.5" aria-hidden />
          </QuoteLink>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`inline-flex size-11 items-center justify-center rounded-full border xl:hidden ${
              solid ? "border-line text-ink" : "border-white/20 text-white"
            }`}
            aria-label="Menüyü aç"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mega menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_30px_60px_-30px_rgba(13,18,38,0.25)] lg:block"
          >
            <div className="container-x grid grid-cols-[260px_1fr] gap-10 py-10">
              <div className="border-r border-line pr-10">
                <p className="eyebrow mb-4 text-electric-600">Hizmetlerimiz</p>
                <p className="text-[15px] leading-relaxed text-slate-text">
                  Yapay zekâdan özel yazılıma, otomasyondan dijital dönüşüme altı uzmanlık alanı.
                </p>
                <Link href={routes.services} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-electric-600">
                  Tüm hizmetler <ArrowRight className="size-3.5" />
                </Link>
              </div>
              <ul className="grid grid-cols-3 gap-2">
                {services.map((s) => {
                  const Icon = serviceIcons[s.icon];
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`${routes.services}/${s.slug}`}
                        className="group flex gap-4 rounded-xl p-4 transition-colors hover:bg-mist"
                      >
                        <Icon className="mt-0.5 size-5 shrink-0 text-electric-500" strokeWidth={1.6} aria-hidden />
                        <span>
                          <span className="block text-[14.5px] font-medium text-ink">{s.title}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobil menü"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy-950 text-white xl:hidden"
          >
            <div className="container-x flex h-[76px] items-center justify-between">
              <Logo tone="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/20"
                aria-label="Menüyü kapat"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobil menü" className="container-x flex-1 overflow-y-auto pt-6 pb-10">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {[{ label: "Ana Sayfa", href: "/" }, ...mainNav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center justify-between py-5 font-display text-2xl font-medium ${
                        isActive(item.href) ? "text-white" : "text-white/75"
                      }`}
                    >
                      {item.label}
                      <ArrowRight className="size-5 text-white/40" aria-hidden />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <p className="eyebrow mt-10 mb-4 text-electric-300">Hizmetler</p>
              <ul className="grid gap-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`${routes.services}/${s.slug}`} className="block py-2 text-[15px] text-white/65 hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={routes.mbosDemo}
                className="mt-10 flex items-center justify-center gap-2 rounded-full bg-electric-500 px-6 py-4 font-semibold text-white"
              >
                Ücretsiz Demo
                <ArrowRight className="size-4" aria-hidden />
              </a>
              <a
                href={routes.mbosLogin}
                className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-4 font-medium"
              >
                Müşteri Girişi (Manifest Business OS)
              </a>
              <QuoteLink
                source="mobil-menu"
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-electric-500 px-6 py-4 font-medium"
              >
                Teklif Al <ArrowRight className="size-4" aria-hidden />
              </QuoteLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
