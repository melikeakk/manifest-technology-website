export const tr = {
  nav: {
    services: "Hizmetlerimiz",
    projects: "Projelerimiz",
    technology: "Teknoloji",
    about: "Hakkımızda",
    contact: "İletişim",
    cta: "Projenizi Anlatın",
    menu: "Menü",
    close: "Kapat",
    allServices: "Tüm hizmetler",
  },
  common: {
    home: "Ana Sayfa",
    viewDetails: "Detayları İnceleyin",
    learnMore: "Daha fazla",
    status: "Durum",
    category: "Kategori",
    scope: "Teknik kapsam",
    skip: "İçeriğe geç",
  },
  footer: {
    rights: "Tüm hakları saklıdır.",
    legal: "Yasal",
    company: "Kurumsal",
    services: "Hizmetler",
  },
} as const;

export type Dictionary = typeof tr;
