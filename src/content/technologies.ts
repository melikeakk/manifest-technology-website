export type TechCategoryIcon = "code" | "layout" | "server" | "database" | "cloud" | "sparkles";

export interface TechItem {
  name: string;
  note: string;
  /** Bu teknolojinin kullanıldığı proje slug'ları (yalnızca doğrulanmış kullanım). */
  usedIn?: string[];
}

export interface TechCategory {
  id: string;
  title: string;
  icon: TechCategoryIcon;
  description: string;
  items: TechItem[];
}

export const techCategories: TechCategory[] = [
  {
    id: "languages",
    title: "Programlama Dilleri",
    icon: "code",
    description: "Analiz katmanından ürün arayüzüne kadar kullandığımız temel diller.",
    items: [
      { name: "Python", note: "Veri analizi, coğrafi veri işleme ve yapay zekâ", usedIn: ["stratdef-ai"] },
      { name: "TypeScript", note: "Tip güvenli frontend ve backend geliştirme", usedIn: ["yakinda"] },
      { name: "JavaScript", note: "Web istemcileri ve otomasyon betikleri" },
    ],
  },
  {
    id: "frontend",
    title: "Arayüz ve Web",
    icon: "layout",
    description: "Hızlı, erişilebilir ve arama motorlarına uygun web deneyimleri.",
    items: [
      { name: "React", note: "Bileşen tabanlı kullanıcı arayüzleri", usedIn: ["yakinda"] },
      { name: "Next.js", note: "Sunucu tarafında sayfa oluşturma (SSR), SEO ve performans", usedIn: ["yakinda"] },
    ],
  },
  {
    id: "backend",
    title: "Backend ve API",
    icon: "server",
    description: "Ölçeklenebilir servisler ve sistemler arası entegrasyon.",
    items: [
      { name: "Node.js", note: "API servisleri ve iş mantığı", usedIn: ["yakinda"] },
      { name: "REST API", note: "Belgelenmiş, güvenli servis arayüzleri", usedIn: ["yakinda"] },
    ],
  },
  {
    id: "data",
    title: "Veri ve Coğrafi Sistemler",
    icon: "database",
    description: "İlişkisel veri modelleme ve konum tabanlı sorgular.",
    items: [
      { name: "PostgreSQL", note: "İlişkisel veritabanı ve veri modelleme", usedIn: ["yakinda"] },
      { name: "PostGIS", note: "Mekânsal sorgular ve konum tabanlı arama", usedIn: ["yakinda"] },
    ],
  },
  {
    id: "infra",
    title: "Altyapı ve Yayına Alma",
    icon: "cloud",
    description: "Tekrarlanabilir ortamlar ve hızlı yayın süreçleri.",
    items: [
      { name: "Docker", note: "Geliştirme ve test ortamlarının kapsüllenmesi", usedIn: ["yakinda"] },
      { name: "Vercel", note: "Web uygulamalarının yayına alınması", usedIn: ["yakinda"] },
    ],
  },
  {
    id: "ai",
    title: "Yapay Zekâ ve Otomasyon",
    icon: "sparkles",
    description: "Karar destek, dil modelleri ve iş akışı otomasyonu.",
    items: [
      { name: "Üretken Yapay Zekâ (LLM)", note: "Dil modeli tabanlı asistanlar ve içerik işleme" },
      { name: "Makine Öğrenmesi", note: "Tahminleme ve karar destek modelleri", usedIn: ["stratdef-ai"] },
      { name: "İş Akışı Otomasyonu", note: "Sistemler arası otomatik iş akışları" },
    ],
  },
];

export const allTechNames = techCategories.flatMap((c) => c.items.map((i) => i.name));
