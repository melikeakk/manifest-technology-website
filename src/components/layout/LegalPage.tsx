import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Yasal Bilgilendirme" title={title} crumbs={[{ label: title, href: path }]}>
        <p className="font-mono text-[12px] tracking-wider text-white/50">Son güncelleme: {updated}</p>
      </PageHero>
      <section className="bg-paper py-16 lg:py-24">
        <div className="container-x">
          <article className="prose-legal mx-auto max-w-3xl">{children}</article>
        </div>
      </section>
    </>
  );
}
