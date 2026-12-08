import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function buildMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const url = path === "/" ? "/" : path;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { "tr-TR": url } },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url,
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}
