import { QuoteButton } from "@/components/ui/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({
  title = "Bir sonraki projenizi birlikte geliştirelim.",
  text = "İşletmenizin ihtiyaçlarına uygun teknoloji çözümleri geliştirmek için bizimle iletişime geçin.",
  button = "Projenizi Anlatın",
  service,
  source = "cta-band",
}: {
  title?: string;
  text?: string;
  button?: string;
  service?: string;
  source?: string;
}) {
  return (
    <section className="bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[28px] bg-navy-950 px-6 py-20 text-white sm:px-12 lg:py-28">
        <div className="grid-lines-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-electric-500/25 to-violet-500/25 blur-[110px]" />
        <Reveal className="relative mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-6 text-electric-300">İletişim</p>
          <h2 className="text-[2.2rem] leading-[1.08] font-semibold sm:text-5xl lg:text-[3.6rem]">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/65">{text}</p>
          <div className="mt-10 flex justify-center">
            <QuoteButton service={service} source={source}>{button}</QuoteButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
