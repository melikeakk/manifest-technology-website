import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { routes } from "@/config/navigation";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden bg-navy-950 pt-28 pb-20 text-white">
      <div className="grid-lines-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
      <div className="container-x relative">
        <p className="font-mono text-[11px] tracking-[0.2em] text-electric-300 uppercase">Hata 404</p>
        <p className="text-gradient mt-4 font-display text-[7rem] leading-none font-semibold sm:text-[10rem]">404</p>
        <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">Aradığınız sayfayı bulamadık.</h1>
        <p className="mt-4 max-w-lg text-lg text-white/60">Sayfa taşınmış veya kaldırılmış olabilir. Aşağıdaki bağlantılardan devam edebilirsiniz.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Ana Sayfaya Dönün</ButtonLink>
          <ButtonLink href={routes.contact} variant="ghost-light" arrow={false}>İletişim</ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-white/55">
          <li><Link href={routes.services} className="hover:text-white">Hizmetlerimiz</Link></li>
          <li><Link href={routes.projects} className="hover:text-white">Projelerimiz</Link></li>
          <li><Link href={routes.technology} className="hover:text-white">Teknoloji</Link></li>
          <li><Link href={routes.about} className="hover:text-white">Hakkımızda</Link></li>
        </ul>
      </div>
    </section>
  );
}
