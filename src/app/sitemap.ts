import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/navigation";
import { services } from "@/content/services";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${base}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    entry("/", 1, "weekly"),
    entry(routes.services, 0.9),
    ...services.map((s) => entry(`${routes.services}/${s.slug}`, 0.8)),
    entry(routes.mbos, 0.9, "weekly"),
    entry(routes.projects, 0.9),
    ...projects.map((p) => entry(`${routes.projects}/${p.slug}`, 0.8)),
    entry(routes.technology, 0.7),
    entry(routes.about, 0.7),
    entry(routes.contact, 0.8),
    entry(routes.privacy, 0.2, "yearly"),
    entry(routes.kvkk, 0.2, "yearly"),
    entry(routes.cookies, 0.2, "yearly"),
  ];
}
