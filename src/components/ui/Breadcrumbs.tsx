import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";

export interface Crumb {
  label: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ label: "Ana Sayfa", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${siteConfig.url}${c.href === "/" ? "" : c.href}`,
    })),
  };
  return (
    <>
      <JsonLd data={schema} />
      <nav aria-label="Sayfa konumu" className="mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wider text-white/50 uppercase">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-white/80">{c.label}</span>
                ) : (
                  <>
                    <Link href={c.href} className="transition-colors hover:text-white">{c.label}</Link>
                    <ChevronRight className="size-3" aria-hidden />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
