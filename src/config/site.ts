/**
 * Manifest Technology — merkezi site yapılandırması.
 *
 * İletişim bilgileri, sosyal medya bağlantıları ve kurucu bilgisi YALNIZCA bu dosyadan yönetilir.
 * Boş (null / "") bırakılan alanlar sitede hiç gösterilmez. Gerçek olmayan bilgi girmeyin.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Manifest Technology",
  shortName: "Manifest",
  legalName: "", // Şirket kuruluşu tamamlandığında resmi unvanı girin (KVKK metinlerinde de kullanılır).
  url: resolveSiteUrl(),
  locale: "tr_TR",
  tagline: "Fikirleri akıllı teknolojilere dönüştürüyoruz.",
  taglineEn: "We Engineer Intelligent Solutions.",
  description:
    "Manifest Technology; yapay zekâ, özel yazılım geliştirme, iş süreçleri otomasyonu ve dijital dönüşüm alanlarında işletmelere ve kurumlara çözümler geliştiren bir teknoloji şirketidir.",
  keywords: [
    "yapay zekâ çözümleri",
    "yazılım geliştirme şirketi",
    "kurumsal yazılım geliştirme",
    "AI otomasyon",
    "iş süreçleri otomasyonu",
    "web uygulaması geliştirme",
    "SaaS geliştirme",
    "dijital dönüşüm",
    "yapay zekâ danışmanlığı",
    "özel yazılım geliştirme",
  ],

  /** İletişim bilgileri — doğrulanmış bilgiler girildiğinde otomatik görünür. */
  contact: {
    email: null as string | null, // ör. "info@alanadiniz.com"
    phone: null as string | null, // ör. "+90 312 000 00 00"
    address: null as string | null, // ör. "Çankaya, Ankara"
    city: null as string | null,
    workingHours: null as string | null, // ör. "Hafta içi 09:00 – 18:00"
    /** WhatsApp numarası: ülke koduyla, yalnızca rakam (wa.me biçimi). Boşsa WhatsApp butonu gösterilmez. */
    whatsapp: "905521070570" as string | null,
  },

  /** Sosyal medya — yalnızca gerçek hesap adresleri. */
  social: {
    linkedin: null as string | null,
    github: null as string | null,
    instagram: null as string | null,
    x: null as string | null,
    youtube: null as string | null,
  },

  /** Hakkımızda sayfasındaki kurucu alanı. name boşsa bölüm gösterilmez. */
  founder: {
    name: "",
    title: "",
    bio: "",
    linkedin: null as string | null,
  },

  /**
   * Program / tanınırlık bilgileri. Yalnızca doğrulanabilir ve GÜNCEL statüye uygun olanları
   * visible: true yapın. Ödül, yatırım veya finalistlik iddiası doğrulanmadan eklenmemelidir.
   */
  recognitions: [
    {
      project: "stratdef-ai",
      label: "HASAT 2026 (Teknopark İstanbul) programına kabul edildi.",
      visible: false,
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

function sanitizeId(v?: string) {
  const clean = (v ?? "").replace(/[^A-Za-z0-9-]/g, "");
  return clean || null;
}

export const analyticsConfig = {
  gaId: sanitizeId(process.env.NEXT_PUBLIC_GA_ID),
  metaPixelId: sanitizeId(process.env.NEXT_PUBLIC_META_PIXEL_ID),
};

export function hasAnyContactInfo() {
  const c = siteConfig.contact;
  return Boolean(c.email || c.phone || c.address || c.whatsapp);
}

export function socialLinks() {
  return Object.entries(siteConfig.social)
    .filter(([, href]) => Boolean(href))
    .map(([key, href]) => ({ key, href: href as string }));
}
