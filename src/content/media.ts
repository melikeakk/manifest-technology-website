/**
 * Sitedeki tüm görsel alanları. Fotoğrafı public/images/ altına koyup `src` alanına yolunu yazmanız yeterli
 * (ör. "/images/hizmetler/yapay-zeka.jpg"). `src` boşken alan, markaya uygun özgün bir görselle doldurulur.
 * Yalnızca kullanım hakkına sahip olduğunuz (ör. Unsplash lisanslı) görselleri ekleyin.
 */
export type MediaTheme =
  | "architecture"
  | "ai"
  | "code"
  | "workflow"
  | "web"
  | "data"
  | "consult"
  | "mission"
  | "vision"
  | "about"
  | "contact"
  | "tech";

export interface Media {
  src: string | null;
  alt: string;
  theme: MediaTheme;
  /** Fotoğraf sahibi (ör. Unsplash fotoğrafçısı) — görsel kaynakları kaydı için. */
  credit?: { name: string; url: string };
}

const m = (theme: MediaTheme, alt: string, src: string | null = null): Media => ({ theme, alt, src });

/** Unsplash fotoğrafı: yerel dosya + fotoğrafçı bilgisi (Unsplash Lisansı, ücretsiz ticari kullanım). */
const u = (theme: MediaTheme, alt: string, file: string, name: string, url: string): Media => ({
  theme,
  alt,
  src: `/images/${file}`,
  credit: { name, url },
});

export const media = {
  slides: {
    main: u("architecture", "Aşağıdan bakış açısıyla modern gökdelenler", "slaytlar/manifest.jpg", "Sean Pollock", "https://unsplash.com/photos/low-angle-photo-of-city-high-rise-buildings-during-daytime-PhYq704ffdA"),
    ai: u("ai", "Noktalar ve çizgilerden oluşan yapay zekâ ağı görseli", "slaytlar/yapay-zeka.jpg", "Growtika", "https://unsplash.com/photos/an-abstract-image-of-a-sphere-with-dots-and-lines-nGoCBxiaRO0"),
    software: u("code", "Çoklu ekranda kod yazan yazılım geliştirici", "slaytlar/ozel-yazilim.jpg", "Mohammad Rahmani", "https://unsplash.com/photos/man-in-black-long-sleeve-shirt-using-computer-_Fx34KeqIEw"),
    automation: u("workflow", "Cam duvarda yapışkan notlarla süreç planlayan ekip", "slaytlar/otomasyon.jpg", "Vitaly Gariev", "https://unsplash.com/photos/team-brainstorming-ideas-on-a-glass-wall-with-sticky-notes-2kHqlCwj35E"),
    data: u("data", "Veri analitiği gösterge paneli ekranı", "slaytlar/veri.jpg", "Stephen Dawson", "https://unsplash.com/photos/turned-on-monitoring-screen-qwtCeJ5cLYs"),
  },
  services: {
    "yapay-zeka-ve-makine-ogrenmesi": u("ai", "Yapay zekâ işlemcisi bulunan devre kartı", "hizmetler/yapay-zeka.jpg", "Igor Omilaev", "https://unsplash.com/photos/a-computer-chip-with-the-letter-a-on-top-of-it-eGGFZ5X2LnA"),
    "ozel-yazilim-gelistirme": u("code", "Ekranında kod açık dizüstü bilgisayar", "hizmetler/ozel-yazilim.jpg", "James Harrison", "https://unsplash.com/photos/black-laptop-computer-turned-on-on-table-vpOeXr5wmR4"),
    "is-surecleri-otomasyonu": u("workflow", "Panoda iş akışı şeması üzerinde çalışan kişi", "hizmetler/otomasyon.jpg", "Alvaro Reyes", "https://unsplash.com/photos/person-working-on-blue-and-white-paper-on-board-qWwpHwip31M"),
    "web-ve-dijital-platformlar": u("web", "Ekranda arayüz tasarım sistemi", "hizmetler/web-platformlar.jpg", "Balázs Kétyi", "https://unsplash.com/photos/computer-monitor-displaying-design-system-_x335IZXxfc"),
    "veri-ve-akilli-sistemler": u("data", "Dizüstü bilgisayarda performans analitiği grafikleri", "hizmetler/veri.jpg", "Luke Chesser", "https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00"),
    "teknoloji-danismanligi-ve-dijital-donusum": u("consult", "Toplantı masasında görüşen ekip", "hizmetler/danismanlik.jpg", "Vitaly Gariev", "https://unsplash.com/photos/a-group-of-people-sitting-around-a-table-omGSZqBXkqY"),
  } as Record<string, Media>,
  about: {
    hero: u("about", "Masa etrafında dizüstü bilgisayarlarla çalışan ekip", "kurumsal/hakkimizda-hero.jpg", "Annie Spratt", "https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg"),
    mission: u("mission", "Beyaz tahtada ekibine fikirlerini sunan kişi", "kurumsal/misyon.jpg", "Vitaly Gariev", "https://unsplash.com/photos/man-presenting-ideas-on-whiteboard-to-colleagues-QiUWAuFleVg"),
    vision: u("vision", "Alacakaranlıkta su kenarındaki şehir silueti", "kurumsal/vizyon.jpg", "Jonathan Roger", "https://unsplash.com/photos/building-beside-body-of-water-during-night-time-LY1eyQMFeyo"),
    company: u("about", "Aydınlık bir ofiste ekranlarda kod üzerinde çalışan iki kişi", "kurumsal/sirket.jpg", "Compagnons", "https://unsplash.com/photos/people-coding-at-monitors-in-workspace-Im_cQ6hQo10"),
  },
  pages: {
    technology: u("tech", "Sunucu dolapları arasındaki veri merkezi koridoru", "kurumsal/teknoloji.jpg", "İsmail Enes Ayhan", "https://unsplash.com/photos/server-room-aisle-with-metal-equipment-racks-lVZjvw-u9V8"),
    contact: u("contact", "Dizüstü bilgisayar başında proje görüşmesi yapan iki kişi", "kurumsal/iletisim.jpg", "Vitaly Gariev", "https://unsplash.com/photos/a-man-and-a-woman-sitting-at-a-table-looking-at-a-laptop-M2lMs1qK54g"),
  },
};

export function serviceMedia(slug: string): Media {
  return media.services[slug] ?? m("code", "");
}
