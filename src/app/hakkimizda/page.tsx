import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { values } from "@/content/process";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = buildMetadata({
  title: "Hakkımızda — Vizyon, Misyon ve Yaklaşım",
  description:
    "Manifest Technology; yapay zekâ ve yazılım mühendisliğini gerçek dünya problemlerine değer üreten teknolojilere dönüştüren bir teknoloji şirketidir. Vizyonumuz, misyonumuz ve yaklaşımımız.",
  path: routes.about,
});

const principles = [
  {
    title: "Bütünsel mühendislik",
    text: "İhtiyaç analizi, yazılım tasarımı, geliştirme ve entegrasyonu birbirinden kopuk işler olarak değil, tek bir sürecin parçaları olarak ele alırız.",
  },
  {
    title: "Yapay zekâya gerçekçi bakış",
    text: "Yapay zekâyı her probleme uygulanacak bir çözüm olarak görmeyiz. Değer üreteceği yeri belirler, gerisini sağlam yazılım mühendisliğiyle çözeriz.",
  },
  {
    title: "Kendi ürünlerimizden öğrenmek",
    text: "Karar destek, konum tabanlı platform ve işletme yazılımı alanlarında kendi projelerimizi geliştiriyoruz. Bu deneyimi müşteri çalışmalarına taşıyoruz.",
  },
];

export default function AboutPage() {
  const { founder } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Hakkımızda"
        title="Yapay zekâ ve yazılım mühendisliğini değere dönüştürüyoruz."
        description="Manifest Technology; yapay zekâ, yazılım geliştirme, dijital dönüşüm ve akıllı otomasyon teknolojileriyle işletmelerin ve kurumların ihtiyaçlarına yönelik dijital çözümler geliştiren bir teknoloji şirketidir."
        crumbs={[{ label: "Hakkımızda", href: routes.about }]}
      />

      <section className="section bg-paper">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-[24px] bg-navy-950 p-10 text-white lg:p-14">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-electric-500/25 blur-[90px]" />
            <Eye className="relative size-8 text-electric-300" strokeWidth={1.4} aria-hidden />
            <p className="eyebrow relative mt-10 text-electric-300">Vizyon</p>
            <p className="relative mt-4 font-display text-2xl leading-snug font-medium sm:text-3xl">
              Yapay zekâ ve yazılım mühendisliğinin gücünü kullanarak gerçek dünya problemlerine değer üreten teknolojiler geliştirmek.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-[24px] border border-line bg-mist p-10 lg:p-14">
            <Target className="size-8 text-electric-500" strokeWidth={1.4} aria-hidden />
            <p className="eyebrow mt-10 text-electric-600">Misyon</p>
            <p className="mt-4 font-display text-2xl leading-snug font-medium text-ink sm:text-3xl">
              İşletmelerin ve kurumların dijital dönüşümünü destekleyen, güvenilir, ölçeklenebilir ve sürdürülebilir teknoloji çözümleri üretmek.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-paper pt-0">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="eyebrow mb-5 text-electric-600">Yaklaşımımız</p>
            <h2 className="text-3xl leading-tight font-semibold sm:text-4xl">Teknolojiyi bir amaç değil, bir araç olarak görüyoruz.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-slate-text">
              Marka mesajımız “We Engineer Intelligent Solutions.” bu anlayışı özetler: Akıllı çözümler, iyi tanımlanmış bir problemden ve sağlam bir mühendislik sürecinden doğar.
            </p>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="grid gap-4 py-8 sm:grid-cols-[60px_1fr]">
                <span className="font-mono text-sm text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-slate-text">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Değerlerimiz" title="Birlikte çalışırken nelere önem veriyoruz?" />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="rounded-2xl border border-line bg-white p-7">
                <span className="block h-1 w-10 rounded-full bg-gradient-to-r from-electric-500 to-violet-500" />
                <h3 className="mt-6 text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-text">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {founder.name && (
        <section className="section bg-paper">
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <p className="eyebrow mb-5 text-electric-600">Kurucu</p>
              <h2 className="text-3xl font-semibold sm:text-4xl">{founder.name}</h2>
              {founder.title && <p className="mt-2 text-lg text-slate-text">{founder.title}</p>}
            </Reveal>
            <Reveal delay={0.1}>
              {founder.bio && <p className="text-lg leading-relaxed text-ink/85">{founder.bio}</p>}
              {founder.linkedin && (
                <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-medium text-electric-600 underline underline-offset-4">
                  LinkedIn profili
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      <CtaBand title="Bizimle çalışmak ister misiniz?" text="Projenizi, ihtiyacınızı veya fikrinizi anlatın; birlikte en doğru yaklaşımı belirleyelim." />
    </>
  );
}
