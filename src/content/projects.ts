export type ProjectVisual = "terrain" | "map" | "modules";

export interface Project {
  slug: string;
  name: string;
  visual: ProjectVisual;
  categories: string[];
  status: string;
  statusTone: "validation" | "mvp" | "development";
  summary: string;
  description: string[];
  scope: string[];
  problem: string;
  approach: string[];
  modules?: { name: string; text: string; status: string }[];
  stack: string[];
  statusNote: string;
  relatedServices: string[];
  seo: { title: string; description: string };
}

export const projects: Project[] = [
  {
    slug: "stratdef-ai",
    name: "StratDef AI",
    visual: "terrain",
    categories: ["Artificial Intelligence", "Defense Technology", "Decision Support Systems"],
    status: "Geliştirme ve doğrulama aşamasında",
    statusTone: "validation",
    summary:
      "Coğrafi veriler, çevresel koşullar ve yapay zekâ destekli analizleri bir araya getirerek karar destek süreçlerini geliştirmeyi hedefleyen teknoloji projesi.",
    description: [
      "StratDef AI, coğrafi veriler, çevresel koşullar ve yapay zekâ destekli analizleri bir araya getirerek karar destek süreçlerini geliştirmeyi hedefleyen bir teknoloji projesidir.",
      "Proje, savunma ve sivil kriz yönetimi gibi yüksek sorumluluk gerektiren alanlarda karar vericilere otomatik kararlar yerine değerlendirilmiş seçenekler sunma yaklaşımıyla tasarlanmaktadır.",
    ],
    problem:
      "Zaman baskısı altında alınan kararlarda arazi, çevre koşulları ve operasyonel kısıtlar gibi çok sayıda değişkenin aynı anda değerlendirilmesi gerekir. Bu bilgilerin dağınık olması, kararların tutarlılığını ve izlenebilirliğini zorlaştırır.",
    scope: [
      "Yapay zekâ destekli karar mekanizmaları",
      "Coğrafi veri analizi",
      "DEM / raster veri işleme",
      "Çevresel veri entegrasyonu",
      "Python tabanlı analiz altyapısı",
      "Senaryo ve simülasyon yaklaşımı",
    ],
    approach: [
      "Arazi ve çevresel verilerin ortak bir analiz katmanında birleştirilmesi",
      "Senaryo tabanlı değerlendirme ve simülasyon",
      "Karar vericiye gerekçeleriyle birlikte seçenek sunan çıktı yapısı",
      "Temsili veri setleriyle kademeli doğrulama",
    ],
    stack: ["Python", "Machine Learning", "Coğrafi veri (DEM / raster)"],
    statusNote:
      "StratDef AI tamamlanmış ticari bir ürün değildir. Proje geliştirme ve doğrulama aşamasındadır; özellikler ve kapsam doğrulama çalışmalarına göre şekillenmektedir.",
    relatedServices: ["yapay-zeka-ve-makine-ogrenmesi", "veri-ve-akilli-sistemler"],
    seo: {
      title: "StratDef AI — Yapay Zekâ Destekli Karar Destek Projesi",
      description:
        "Coğrafi veri, çevresel koşullar ve yapay zekâ destekli analizi bir araya getiren karar destek projesi. Geliştirme ve doğrulama aşamasında.",
    },
  },
  {
    slug: "yakinda",
    name: "Yakında",
    visual: "map",
    categories: ["Digital Platform", "Marketplace", "Location-Based Services"],
    status: "MVP · Geliştirme aşamasında",
    statusTone: "mvp",
    summary:
      "Kullanıcıların yakınlarındaki işletmeleri ve hizmet sağlayıcıları keşfetmesini ve yerel hizmetlere dijital olarak erişmesini hedefleyen konum tabanlı platform.",
    description: [
      "Yakında, kullanıcıların yakınlarındaki işletmeleri ve hizmet sağlayıcıları keşfetmelerini, yerel hizmetlere erişmelerini ve dijital ortamda etkileşim kurmalarını hedefleyen konum tabanlı bir dijital platform projesidir.",
      "Platform; müşteri tarafında keşif ve randevu deneyimini, işletme tarafında ise hizmet, takvim ve ürün yönetimini tek bir yapıda bir araya getirmeyi amaçlar.",
    ],
    problem:
      "Yerel işletmelerin önemli bir kısmı dijital kanallarda yeterince görünür değildir; kullanıcılar ise yakınlarındaki hizmetleri, fiyatları ve uygunluğu tek bir yerden göremez.",
    scope: [
      "Konum tabanlı arama",
      "Harita ve coğrafi veri altyapısı",
      "PostgreSQL / PostGIS",
      "İşletme ve kategori yönetimi",
      "Randevu ve sipariş süreçleri",
      "API tabanlı platform mimarisi",
    ],
    approach: [
      "Mesafe ve konum odaklı keşif deneyimi",
      "İşletmeler için sade yönetim arayüzü",
      "Randevu ve sipariş akışlarının uçtan uca kurgulanması",
      "Web ve mobil istemcilere hizmet veren API mimarisi",
    ],
    stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "PostGIS", "Docker", "Vercel"],
    statusNote:
      "Yakında MVP / geliştirme aşamasındadır. Ödeme gibi bazı süreçler ilerleyen aşamalarda devreye alınacaktır; platform henüz genel kullanıma açık bir ürün olarak sunulmamaktadır.",
    relatedServices: ["web-ve-dijital-platformlar", "ozel-yazilim-gelistirme", "veri-ve-akilli-sistemler"],
    seo: {
      title: "Yakında — Konum Tabanlı Dijital Platform Projesi",
      description:
        "Yakınlardaki işletmeleri ve hizmet sağlayıcıları keşfetmeye yönelik konum tabanlı platform. PostgreSQL / PostGIS ve API tabanlı mimari. MVP aşamasında.",
    },
  },
  {
    slug: "manifest-business-os",
    name: "Manifest Business OS",
    visual: "modules",
    categories: ["Business Software", "AI", "SaaS", "Automation"],
    status: "Ürün geliştirme aşamasında",
    statusTone: "development",
    summary:
      "İşletmelerin müşteri ilişkileri, satış, pazarlama ve operasyon süreçlerini bütünleşik şekilde yönetmelerini hedefleyen yapay zekâ destekli işletme yönetim sistemi.",
    description: [
      "Manifest Business OS, işletmelerin müşteri ilişkileri, satış, pazarlama ve operasyon süreçlerini bütünleşik şekilde yönetmelerini hedefleyen yapay zekâ destekli bir işletme yönetim sistemidir.",
      "Manifest Technology'nin kendi ürün geliştirme çalışmasıdır. Müşteri projelerinde edindiğimiz deneyimi tekrar kullanılabilir bir ürün yapısına dönüştürmeyi amaçlar.",
    ],
    problem:
      "Küçük ve orta ölçekli işletmeler müşteri, satış ve operasyon verilerini çoğu zaman birbirinden kopuk araçlarda tutar. Bu durum takip kayıplarına ve görünürlük eksikliğine yol açar.",
    scope: [
      "Müşteri ve CRM yönetimi",
      "Yapay zekâ destekli satış asistanı",
      "Büyüme ve pazarlama süreçleri",
      "Operasyon gösterge paneli",
      "Modüler SaaS mimarisi",
      "İş akışı otomasyonları",
    ],
    approach: [
      "Modüler yapı: işletme ihtiyaç duyduğu modülle başlar",
      "Yapay zekânın günlük iş akışlarına gömülü kullanımı",
      "Tek veri modeli üzerinde bütünleşik raporlama",
    ],
    modules: [
      { name: "Customer & CRM", text: "Müşteri kayıtları, etkileşim geçmişi ve takip süreçleri.", status: "Geliştirme aşamasında" },
      { name: "AI Sales Assistant", text: "Satış görüşmelerine ve takiplere destek olan yapay zekâ asistanı.", status: "Geliştirme aşamasında" },
      { name: "Growth Engine", text: "Pazarlama ve büyüme aktivitelerinin planlanması ve izlenmesi.", status: "Geliştirme aşamasında" },
      { name: "Operations Dashboard", text: "Operasyonel göstergelerin tek ekranda izlenmesi.", status: "Geliştirme aşamasında" },
    ],
    stack: ["TypeScript", "LLM / Generative AI", "Workflow Automation", "REST APIs"],
    statusNote:
      "Manifest Business OS bir iç ürün geliştirme çalışmasıdır. Modüller geliştirme aşamasındadır ve henüz ticari kullanıma açık değildir.",
    relatedServices: ["is-surecleri-otomasyonu", "yapay-zeka-ve-makine-ogrenmesi", "ozel-yazilim-gelistirme"],
    seo: {
      title: "Manifest Business OS — Yapay Zekâ Destekli İşletme Yönetim Sistemi",
      description:
        "CRM, AI satış asistanı, büyüme ve operasyon modüllerini bir araya getiren yapay zekâ destekli işletme yönetim sistemi. Manifest Technology'nin ürün geliştirme çalışması.",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
