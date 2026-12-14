export const routes = {
  home: "/",
  about: "/hakkimizda",
  services: "/hizmetlerimiz",
  projects: "/projelerimiz",
  technology: "/teknoloji",
  contact: "/iletisim",
  privacy: "/gizlilik-politikasi",
  kvkk: "/kvkk-aydinlatma-metni",
  cookies: "/cerez-politikasi",
  /** Müşteri uygulaması (Manifest Business OS) — ayrı sunucuda; tam sayfa geçişi için <a> ile bağlanır. */
  mbosLogin: "/mbos/login",
} as const;

export const mainNav = [
  { label: "Hizmetlerimiz", href: routes.services, hasMenu: true },
  { label: "Projelerimiz", href: routes.projects },
  { label: "Teknoloji", href: routes.technology },
  { label: "Hakkımızda", href: routes.about },
  { label: "İletişim", href: routes.contact },
] as const;

export const legalNav = [
  { label: "Gizlilik Politikası", href: routes.privacy },
  { label: "KVKK Aydınlatma Metni", href: routes.kvkk },
  { label: "Çerez Politikası", href: routes.cookies },
] as const;
