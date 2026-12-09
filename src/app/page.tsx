import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/navigation";
import { projects } from "@/content/projects";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroVisual } from "@/components/visuals/HeroVisual";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { TechEcosystem } from "@/components/sections/TechEcosystem";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Yapay Zekâ ve Yazılım Geliştirme",
    description:
      "Yapay zekâ çözümleri, özel yazılım geliştirme, iş süreçleri otomasyonu ve dijital dönüşüm. Fikrinizi ölçeklenebilir dijital sistemlere dönüştürüyoruz.",
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} | Yapay Zekâ ve Yazılım Geliştirme` },
};

const pillars = [
  { k: "İhtiyaç analizi", v: "Problemi ve başarı ölçütlerini birlikte tanımlarız." },
  { k: "Yazılım tasarımı", v: "Ölçeklenebilir mimari ve kullanıcı deneyimi kurgularız." },
  { k: "Geliştirme", v: "Kısa döngülerle, test edilebilir ve belgelenmiş kod üretiriz." },
  { k: "Entegrasyon", v: "Yeni çözümleri mevcut sistemlerinizle birlikte çalıştırırız." },
];

export default function HomePage() {
  const [first, ...rest] = projects;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="grid-lines-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_15%,transparent_70%)]" />
        <div className="pointer-events-none absolute top-[-15%] right-[-5%] h-[640px] w-[640px] rounded-full bg-electric-500/20 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[520px] w-[520px] rounded-full bg-violet-500/12 blur-[140px]" />
        <div className="container-x relative grid min-h-[100svh] items-center gap-14 pt-32 pb-20 lg:grid-cols-[1.1fr_1fr] lg:pt-28">
          <Reveal>
            <p lang="en" className="eyebrow mb-8 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-white/70">
              <span className="size-1.5 rounded-full bg-electric-400" />
              {siteConfig.taglineEn}
            </p>
            <h1 className="text-[2.75rem] leading-[1.02] font-semibold sm:text-6xl lg:text-[5rem]">
              Teknolojiyle <span className="text-gradient">geleceği</span> inşa ediyoruz.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/65 sm:text-xl">
              Yapay zekâ, yazılım mühendisliği ve akıllı otomasyon çözümleriyle fikirleri ölçeklenebilir dijital sistemlere dönüştürüyoruz.
            </p>
            <div className="mt-11 flex flex-col gap-3 sm:flex-row">
              <QuoteButton source="anasayfa-hero">Teklif Al</QuoteButton>
              <ButtonLink href={routes.services} variant="ghost-light">
                Çözümlerimizi Keşfedin
              </ButtonLink>
            </div>
            <p className="mt-5 text-[14px] text-white/50">
              Bir sorunuz mu var?{" "}
              <Link href={routes.contact} className="text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">
                Bizimle İletişime Geçin
              </Link>
            </p>
            <a href="#tanitim" className="mt-16 hidden items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase hover:text-white/70 lg:inline-flex">
              <ArrowDown className="size-3.5" aria-hidden /> Keşfetmeye başlayın
            </a>
          </Reveal>
          <div className="flex justify-center lg:justify-end">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* KISA ŞİRKET TANITIMI */}
      <section id="tanitim" className="section bg-paper">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-3 text-electric-600">
              <span className="h-px w-8 bg-electric-500/60" />
              Manifest Technology
            </p>
            <h2 className="text-[2rem] leading-[1.1] font-semibold sm:text-[2.6rem] lg:text-[3.1rem]">
              Teknolojiyi gerçek problemlere dönüştürüyoruz.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl leading-relaxed text-ink/85">
              Manifest Technology, yazılım mühendisliği ve yapay zekâ alanındaki yetkinlikleriyle kurumların ve işletmelerin ihtiyaçlarına yönelik dijital çözümler geliştiren bir teknoloji şirketidir.
            </p>
            <p className="mt-6 text-[17px] leading-relaxed text-slate-text">
              İhtiyaç analizi, yazılım tasarımı, geliştirme ve teknoloji entegrasyonunu bütünsel bir yaklaşımla ele alırız. Her çalışmada amacımız; doğru problemi tanımlamak, sürdürülebilir bir mimari kurmak ve ölçülebilir değer üretmektir.
            </p>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {pillars.map((p) => (
                <div key={p.k} className="bg-white p-6">
                  <dt className="font-semibold text-ink">{p.k}</dt>
                  <dd className="mt-1.5 text-[14.5px] leading-relaxed text-slate-text">{p.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <ButtonLink href={routes.about} variant="ghost-dark">Hakkımızda</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HİZMETLER */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading
            eyebrow="Hizmetlerimiz"
            title="Altı uzmanlık alanı, tek bir mühendislik yaklaşımı."
            description="Yapay zekâdan özel yazılıma, süreç otomasyonundan dijital dönüşüme kadar işletmelerin ve kurumların ihtiyaçlarına uçtan uca çözümler geliştiriyoruz."
            action={<ButtonLink href={routes.services} variant="ghost-dark">Tüm hizmetler</ButtonLink>}
          />
          <div className="mt-16 bg-white">
            <ServicesGrid source="anasayfa-hizmetler" />
          </div>
        </div>
      </section>

      {/* PROJELER */}
      <section className="section relative overflow-hidden bg-navy-950 text-white">
        <div className="grid-lines-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
        <div className="container-x relative">
          <SectionHeading
            tone="light"
            eyebrow="Öne Çıkan Projeler"
            title="Geliştirdiğimiz projeler."
            description="Kendi ürün ve platform çalışmalarımız; yapay zekâ, coğrafi veri ve ölçeklenebilir yazılım mimarisindeki yaklaşımımızı somut olarak gösterir. Her projenin güncel durumunu açıkça paylaşıyoruz."
            action={<ButtonLink href={routes.projects} variant="ghost-light">Tüm projeler</ButtonLink>}
          />
          <div className="mt-16 grid gap-6">
            <Reveal>
              <ProjectCard project={first} featured theme="dark" />
            </Reveal>
            <div className="grid gap-6 lg:grid-cols-2">
              {rest.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.1}>
                  <ProjectCard project={p} theme="dark" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEKNOLOJİLER */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading
            eyebrow="Teknolojilerimiz"
            title="Projelerimizde kullandığımız teknoloji ekosistemi."
            description="Analiz katmanından kullanıcı arayüzüne, veri altyapısından yayına almaya kadar kanıtlanmış ve sürdürülebilir teknolojilerle çalışıyoruz."
            action={<ButtonLink href={routes.technology} variant="ghost-dark">Yetkinliklerimiz</ButtonLink>}
          />
          <div className="mt-16">
            <TechEcosystem />
          </div>
        </div>
      </section>

      {/* ÇALIŞMA YAKLAŞIMI */}
      <section className="section bg-paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="Çalışma Yaklaşımımız"
            title="Fikirden canlı sisteme dört aşama."
            description="Her projede aynı disiplinle ilerliyoruz: önce anlamak, sonra tasarlamak, ardından geliştirmek ve sürekli iyileştirmek."
          />
          <div className="mt-16">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <CtaBand button="Teklif Al" source="anasayfa-cta" />
    </>
  );
}
