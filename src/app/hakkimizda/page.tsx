import type { Metadata } from "next";
import { Building2, Eye, Target } from "lucide-react";
import { media } from "@/content/media";
import { Photo } from "@/components/visuals/Photo";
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
    "Yapay zekâ ve yazılım mühendisliğiyle gerçek problemlere değer üreten bir teknoloji şirketiyiz. Vizyonumuz, misyonumuz ve çalışma yaklaşımımız.",
  path: routes.about,
});

const pillars = [
  {
    title: "Misyonumuz",
    Icon: Target,
    media: media.about.mission,
    body: [
      "İşletmelerin ve kurumların dijital dönüşümünü destekleyen, güvenilir, ölçeklenebilir ve sürdürülebilir teknoloji çözümleri üretmek.",
      "Her projede doğru problemi tanımlamayı, ölçülebilir hedefler koymayı ve uzun vadede bakımı kolay sistemler kurmayı esas alırız.",
    ],
  },
  {
    title: "Vizyonumuz",
    Icon: Eye,
    media: media.about.vision,
    body: [
      "Yapay zekâ ve yazılım mühendisliğinin gücünü kullanarak gerçek dünya problemlerine değer üreten teknolojiler geliştirmek.",
      "Türkiye'den başlayarak uluslararası ölçekte güvenilen bir teknoloji şirketi olmayı hedefliyoruz.",
    ],
  },
  {
    title: "Hakkımızda",
    Icon: Building2,
    media: media.about.company,
    body: [
      "Manifest Technology; yapay zekâ, yazılım geliştirme, dijital dönüşüm ve akıllı otomasyon alanlarında işletmelere ve kurumlara çözümler geliştiren bir teknoloji şirketidir.",
      "İhtiyaç analizi, yazılım tasarımı, geliştirme ve teknoloji entegrasyonunu tek bir süreç olarak ele alıyor; karar destek, konum tabanlı platform ve işletme yazılımı alanlarında kendi ürünlerimizi de geliştiriyoruz.",
    ],
  },
];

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
        aside={
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[24px] border border-white/10 lg:block">
            <Photo media={media.about.hero} sizes="40vw" priority />
          </div>
        }
      />

      <section className="section bg-paper">
        <div className="container-x">
          <ul className="grid gap-6 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08}>
                <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Photo media={p.media} sizes="(min-width:1024px) 33vw, 100vw" iconScale="sm" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
                    <span className="absolute bottom-5 left-6 flex size-12 items-center justify-center rounded-xl bg-white/95 text-electric-600">
                      <p.Icon className="size-6" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="absolute right-6 bottom-6 font-mono text-[13px] text-white/85">0{i + 1}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h2 className="text-2xl font-bold text-ink sm:text-[1.75rem]">{p.title}</h2>
                    {p.body.map((t) => (
                      <p key={t} className="mt-4 text-[16px] leading-relaxed text-slate-text">
                        {t}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-paper pt-0">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="eyebrow mb-5 text-electric-600">Yaklaşımımız</p>
            <h2 className="text-3xl leading-tight font-semibold sm:text-4xl">Teknolojiyi bir amaç değil, bir araç olarak görüyoruz.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-slate-text">
              Marka mesajımız <span lang="en">“We Engineer Intelligent Solutions”</span> (akıllı çözümler tasarlıyoruz) bu anlayışı özetler: Akıllı çözümler, iyi tanımlanmış bir problemden ve sağlam bir mühendislik sürecinden doğar.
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

      <CtaBand title="Bizimle çalışmak ister misiniz?" text="Projenizi, ihtiyacınızı veya fikrinizi anlatın; birlikte en doğru yaklaşımı belirleyelim." button="Teklif Al" source="hakkimizda-cta" />
    </>
  );
}
