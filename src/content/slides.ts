import { media, type Media } from "./media";

export interface Slide {
  id: string;
  tab: string;
  eyebrow: string;
  /** Etiket İngilizce ise "en" (büyük harfe çevirmede "I" harfinin "İ" olmaması için). */
  eyebrowLang?: string;
  title: string;
  text: string;
  media: Media;
  /** Teklif formunda önceden seçilecek hizmet (yoksa genel teklif). */
  service?: string;
  secondary: { label: string; href: string };
}

export const slides: Slide[] = [
  {
    id: "manifest",
    tab: "Manifest",
    eyebrow: "Manifest Technology",
    eyebrowLang: "en",
    title: "Teknolojiyle geleceği inşa ediyoruz.",
    text: "Yapay zekâ, yazılım mühendisliği ve akıllı otomasyon çözümleriyle fikirleri ölçeklenebilir dijital sistemlere dönüştürüyoruz.",
    media: media.slides.main,
    secondary: { label: "Çözümlerimizi Keşfedin", href: "/hizmetlerimiz" },
  },
  {
    id: "yapay-zeka",
    tab: "Yapay Zekâ",
    eyebrow: "Yapay Zekâ ve Makine Öğrenmesi",
    title: "Yapay zekâyı ölçülebilir iş sonucuna dönüştürüyoruz.",
    text: "LLM tabanlı asistanlar, akıllı karar destek sistemleri ve kurumsal yapay zekâ entegrasyonları.",
    media: media.slides.ai,
    service: "yapay-zeka-ve-makine-ogrenmesi",
    secondary: { label: "Hizmeti İnceleyin", href: "/hizmetlerimiz/yapay-zeka-ve-makine-ogrenmesi" },
  },
  {
    id: "ozel-yazilim",
    tab: "Özel Yazılım",
    eyebrow: "Özel Yazılım Geliştirme",
    title: "İşinize özel, büyümeye hazır yazılımlar.",
    text: "Web tabanlı kurumsal sistemler, SaaS platformları, yönetim panelleri ve API altyapıları.",
    media: media.slides.software,
    service: "ozel-yazilim-gelistirme",
    secondary: { label: "Hizmeti İnceleyin", href: "/hizmetlerimiz/ozel-yazilim-gelistirme" },
  },
  {
    id: "otomasyon",
    tab: "Otomasyon",
    eyebrow: "İş Süreçleri ve Yapay Zekâ Otomasyonu",
    title: "Tekrarlayan işleri otomatikleştirin, ekibinize zaman kazandırın.",
    text: "İş akışı, CRM ve satış otomasyonlarıyla birbirine bağlı ve izlenebilir süreçler.",
    media: media.slides.automation,
    service: "is-surecleri-otomasyonu",
    secondary: { label: "Hizmeti İnceleyin", href: "/hizmetlerimiz/is-surecleri-otomasyonu" },
  },
  {
    id: "veri",
    tab: "Veri",
    eyebrow: "Veri Analitiği ve Akıllı Sistemler",
    title: "Verinizi karar gücüne dönüştürün.",
    text: "Analitik altyapılar, coğrafi veri sistemleri ve veri görselleştirmeyle daha iyi kararlar.",
    media: media.slides.data,
    service: "veri-ve-akilli-sistemler",
    secondary: { label: "Hizmeti İnceleyin", href: "/hizmetlerimiz/veri-ve-akilli-sistemler" },
  },
];
