import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/navigation";
import { projects } from "@/content/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { HeroVisual } from "@/components/visuals/HeroVisual";
import { slides } from "@/content/slides";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { TechEcosystem } from "@/components/sections/TechEcosystem";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaBand } from "@/components/sections/CtaBand";
import { mbosPlans, mbosUrls } from "@/content/mbos";
import { buttonBase, buttonStyles } from "@/components/ui/ButtonLink";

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
  // Ana sayfada yayındaki ürün öne çıkar; diğer projeler altında.
  const first = projects.find((p) => p.slug === "manifest-business-os") ?? projects[0];
  const rest = projects.filter((p) => p.slug !== first.slug);
  const fromPrice = Math.min(...mbosPlans.map((p) => p.price)).toLocaleString("tr-TR");
  return (
    <>
      {/* HERO — slayt */}
      <HeroSlider slides={slides} />

      {/* KISA ŞİRKET TANITIMI */}
      <section id="tanitim" className="section bg-paper">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p lang="en" className="eyebrow mb-5 flex items-center gap-3 text-electric-600">
              <span className="h-px w-8 bg-electric-500/60" />
              Manifest Technology
            </p>
            <h2 className="text-[2rem] leading-[1.1] font-semibold sm:text-[2.6rem] lg:text-[3.1rem]">
              Teknolojiyi gerçek problemlerin çözümüne dönüştürüyoruz.
            </h2>
            <div className="mt-10 flex justify-center rounded-[28px] bg-navy-950 p-3 sm:p-5">
              <HeroVisual />
            </div>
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

      {/* ÜRÜN: MANIFEST BUSINESS OS */}
      <section id="mbos" className="section relative overflow-hidden bg-navy-950 text-white">
        <div className="container-x relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <p lang="en" className="eyebrow mb-5 flex items-center gap-3 text-electric-300">
              <span className="h-px w-8 bg-electric-400/60" />
              Manifest Business OS
            </p>
            <h2 className="text-[2rem] leading-[1.1] font-semibold sm:text-[2.6rem]">
              Müşterileriniz, teklifleriniz ve siparişleriniz tek panelde.
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-white/75">
              İşletmeler için CRM ve satış yönetimi: müşteri ve aday takibi, satış hunisi, teklif ve sipariş, ürün kataloğu, web sitenizde katalog bilgisiyle yanıt veren AI satış asistanı, formlar ve kampanya takibi. Muhasebe programınızı bırakmanız gerekmez.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={mbosUrls.demo} className={`${buttonBase} ${buttonStyles.primary}`}>Ücretsiz Demo Deneyin</a>
              <ButtonLink href={routes.mbos} variant="ghost-light">Ürünü ve paketleri inceleyin</ButtonLink>
            </div>
            <p className="mt-5 text-sm text-white/50">Demo için kayıt gerekmez · Paketler aylık {fromPrice} TL&apos;den başlar (KDV hariç) · <a href={mbosUrls.login} className="underline underline-offset-4 hover:text-white">Müşteri girişi</a></p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {[
                ["Müşteri ve aday takibi", "Kim, ne zaman, ne istedi — tüm geçmiş tek kayıtta."],
                ["Teklif ve sipariş", "Katalogdan teklif hazırlayın, PDF gönderin, siparişe çevirin."],
                ["AI satış asistanı", "Sitenizdeki sohbette fiyat ve stok sorularını katalogla yanıtlar."],
                ["Form ve kampanya takibi", "Hangi kampanyadan kaç müşteri geldiğini görün."],
                ["Otomasyon ve görevler", "Takip hatırlatmaları ve tekrarlayan işler kendiliğinden."],
                ["Yönetici paneli", "Satış, dönüşüm ve geciken işler tek ekranda; telefondan da."],
              ].map(([k, v]) => (
                <li key={k} className="bg-navy-950 p-6">
                  <p className="font-semibold">{k}</p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/65">{v}</p>
                </li>
              ))}
            </ul>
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
          <div className="mt-16">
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
