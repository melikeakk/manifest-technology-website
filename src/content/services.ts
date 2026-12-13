export type ServiceIcon = "brain" | "code" | "workflow" | "globe" | "database" | "compass";

export interface Service {
  slug: string;
  index: string;
  icon: ServiceIcon;
  titleEn: string;
  title: string;
  /** Teklif formundaki seçim listesinde görünen ad. */
  quoteLabel: string;
  summary: string;
  intro: string;
  capabilities: { title: string; text: string }[];
  outcomes: string[];
  approach: string[];
  technologies: string[];
  relatedProjects: string[];
  seo: { title: string; description: string };
}

export const services: Service[] = [
  {
    slug: "yapay-zeka-ve-makine-ogrenmesi",
    index: "01",
    icon: "brain",
    titleEn: "Artificial Intelligence & Machine Learning",
    title: "Yapay Zekâ ve Makine Öğrenmesi",
    quoteLabel: "Yapay Zekâ ve Makine Öğrenmesi",
    summary:
      "LLM tabanlı sistemlerden karar destek mekanizmalarına; iş süreçlerine gerçek değer katan yapay zekâ uygulamaları.",
    intro:
      "Yapay zekâyı bir vitrin özelliği olarak değil, ölçülebilir bir iş aracı olarak ele alıyoruz. Verinizi, süreçlerinizi ve karar noktalarınızı inceleyerek yapay zekânın gerçekten fark yaratacağı alanları belirliyor; ardından güvenilir, açıklanabilir ve mevcut sistemlerinizle entegre çalışan çözümler geliştiriyoruz.",
    capabilities: [
      { title: "Yapay zekâ uygulamaları", text: "Belirli bir iş problemine odaklanan, uçtan uca çalışan yapay zekâ destekli uygulamalar." },
      { title: "LLM tabanlı sistemler", text: "Büyük dil modellerini kurumsal bilgi, doküman ve iş kurallarıyla birlikte çalışacak şekilde kurgulama." },
      { title: "AI asistanları", text: "Müşteri iletişimi, iç operasyon veya satış süreçleri için görev odaklı dijital asistanlar." },
      { title: "Akıllı karar destek sistemleri", text: "Birden çok kriteri ve veri kaynağını değerlendirerek karar vericiye seçenek sunan sistemler." },
      { title: "Veri analizi ve tahminleme", text: "Geçmiş veriden örüntü çıkaran, eğilim ve talep tahmini yapan analitik modeller." },
      { title: "Kurumsal AI entegrasyonları", text: "Yapay zekâ yeteneklerinin mevcut yazılım, CRM ve iş akışlarınıza güvenli biçimde bağlanması." },
    ],
    outcomes: [
      "Tekrarlayan bilgi işlerinde zaman tasarrufu",
      "Daha tutarlı ve izlenebilir kararlar",
      "Kurumsal bilgiye hızlı erişim",
      "Mevcut sistemlerle uyumlu yapay zekâ katmanı",
    ],
    approach: [
      "Kullanım senaryosu ve başarı ölçütlerinin birlikte tanımlanması",
      "Veri kaynaklarının ve kalitesinin değerlendirilmesi",
      "Prototip ile erken doğrulama",
      "Güvenlik, izlenebilirlik ve maliyet kontrolüyle üretime alma",
    ],
    technologies: ["Python", "Üretken Yapay Zekâ (LLM)", "Makine Öğrenmesi", "REST API", "PostgreSQL"],
    relatedProjects: ["stratdef-ai", "manifest-business-os"],
    seo: {
      title: "Yapay Zekâ Çözümleri ve Danışmanlığı",
      description:
        "LLM tabanlı sistemler, AI asistanları, karar destek ve kurumsal yapay zekâ entegrasyonları. Yapay zekâyı ölçülebilir iş sonucuna dönüştürün.",
    },
  },
  {
    slug: "ozel-yazilim-gelistirme",
    index: "02",
    icon: "code",
    titleEn: "Custom Software Development",
    title: "Özel Yazılım Geliştirme",
    quoteLabel: "Özel Yazılım Geliştirme",
    summary:
      "İşinize özel kurgulanmış web tabanlı yazılımlar, kurumsal sistemler, SaaS platformları ve API altyapıları.",
    intro:
      "Hazır yazılımların karşılayamadığı ihtiyaçlar için ölçeklenebilir, bakımı kolay ve güvenli yazılımlar geliştiriyoruz. İhtiyaç analizinden sistem mimarisine, geliştirmeden yayına almaya kadar süreci bütünsel olarak yönetiyoruz.",
    capabilities: [
      { title: "Web tabanlı yazılımlar", text: "Tarayıcıdan erişilen, rol ve yetki yapısına sahip iş uygulamaları." },
      { title: "Kurumsal yazılım sistemleri", text: "Birden çok departmanın birlikte kullandığı, süreç odaklı kurumsal çözümler." },
      { title: "SaaS platformları", text: "Çok kiracılı (multi-tenant) mimari, abonelik ve yönetim altyapısına sahip ürünler." },
      { title: "Yönetim panelleri", text: "Operasyonu tek ekrandan izlemeyi ve yönetmeyi sağlayan yönetim arayüzleri." },
      { title: "API geliştirme", text: "Sistemler arası veri alışverişini sağlayan, belgelenmiş ve güvenli REST API'ler." },
      { title: "Veritabanı ve sistem mimarisi", text: "Veri modelleme, performans ve ölçeklenebilirlik odaklı mimari tasarım." },
    ],
    outcomes: [
      "İşinize birebir uyan yazılım",
      "Büyümeye hazır, modüler mimari",
      "Belgelenmiş ve devredilebilir kod tabanı",
      "Güvenlik ve performans odaklı geliştirme",
    ],
    approach: [
      "İş süreçlerinin ve kullanıcı rollerinin analizi",
      "Veri modeli ve sistem mimarisinin tasarımı",
      "Kısa döngülerle geliştirme ve düzenli ara teslimler",
      "Test, yayına alma ve sürdürülebilir bakım",
    ],
    technologies: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Docker", "REST API"],
    relatedProjects: ["yakinda", "manifest-business-os"],
    seo: {
      title: "Özel Yazılım ve Kurumsal Yazılım Geliştirme",
      description:
        "Web tabanlı yazılımlar, kurumsal sistemler, SaaS platformları, yönetim panelleri ve API geliştirme. Manifest Technology ile işinize özel yazılım geliştirin.",
    },
  },
  {
    slug: "is-surecleri-otomasyonu",
    index: "03",
    icon: "workflow",
    titleEn: "Business Process Automation",
    title: "İş Süreçleri Otomasyonu",
    quoteLabel: "İş Süreçleri ve Yapay Zekâ Otomasyonu",
    summary:
      "Manuel ve tekrarlayan işleri otomatikleştirerek ekiplerinizin zamanını değer üreten işlere ayırın.",
    intro:
      "Ekiplerin zamanının önemli bir kısmı veri taşıma, takip ve bildirim gibi tekrarlayan işlere gider. Süreçlerinizi haritalandırıyor, otomasyona uygun adımları belirliyor ve sistemlerinizi birbirine bağlayan güvenilir iş akışları kuruyoruz.",
    capabilities: [
      { title: "İş akışı otomasyonu", text: "Onay, bildirim, görevlendirme ve takip adımlarının otomatik yürütülmesi." },
      { title: "CRM ve satış otomasyonları", text: "Potansiyel müşteri takibi, hatırlatmalar ve satış hunisi süreçlerinin otomasyonu." },
      { title: "AI destekli süreçler", text: "Sınıflandırma, özetleme ve yanıt üretimi gibi adımlarda yapay zekâ kullanımı." },
      { title: "Sistem entegrasyonları", text: "Farklı yazılımların API'ler ve webhook'lar üzerinden birlikte çalışması." },
      { title: "Operasyonel verimlilik çözümleri", text: "Darboğazları görünür kılan ve süreç sürelerini kısaltan iyileştirmeler." },
    ],
    outcomes: [
      "Daha az manuel iş, daha az hata",
      "Hızlanan yanıt ve işlem süreleri",
      "Uçtan uca izlenebilir süreçler",
      "Birbiriyle konuşan sistemler",
    ],
    approach: [
      "Mevcut sürecin adım adım haritalandırılması",
      "Otomasyon önceliklerinin etki ve maliyete göre belirlenmesi",
      "Kademeli devreye alma ve ölçümleme",
      "Hata yönetimi, loglama ve sürekli iyileştirme",
    ],
    technologies: ["İş Akışı Otomasyonu", "Node.js", "REST API", "Üretken Yapay Zekâ (LLM)", "PostgreSQL"],
    relatedProjects: ["manifest-business-os"],
    seo: {
      title: "İş Süreçleri Otomasyonu ve AI Otomasyon",
      description:
        "İş akışı otomasyonu, CRM ve satış otomasyonları, AI destekli süreçler ve sistem entegrasyonları ile operasyonel verimliliği artırın.",
    },
  },
  {
    slug: "web-ve-dijital-platformlar",
    index: "04",
    icon: "globe",
    titleEn: "Web & Digital Platforms",
    title: "Web ve Dijital Platformlar",
    quoteLabel: "Web Sitesi ve Dijital Platform Geliştirme",
    summary:
      "Kurumsal web sitelerinden pazar yeri ve e-ticaret altyapılarına; kullanıcı odaklı dijital platformlar.",
    intro:
      "Dijital platformlar, markanızın ve hizmetinizin müşterilerle buluştuğu ilk noktadır. Hızlı, erişilebilir, arama motorlarına uygun ve kolay yönetilebilen web deneyimleri tasarlıyor ve geliştiriyoruz.",
    capabilities: [
      { title: "Kurumsal web siteleri", text: "Marka konumlandırmasını güçlendiren, performans ve SEO odaklı kurumsal siteler." },
      { title: "Web uygulamaları", text: "Kullanıcı hesapları, iş mantığı ve veri yönetimi içeren etkileşimli uygulamalar." },
      { title: "Dijital platformlar", text: "Birden çok kullanıcı grubunu bir araya getiren platform çözümleri." },
      { title: "Pazar yeri (marketplace) sistemleri", text: "Satıcı, hizmet sağlayıcı ve müşteriyi buluşturan pazar yeri altyapıları." },
      { title: "E-ticaret altyapıları", text: "Ürün kataloğu, sipariş ve ödeme süreçlerini kapsayan satış altyapıları." },
      { title: "UI/UX tasarımı", text: "Kullanıcı araştırmasına dayanan, sade ve işlevsel arayüz tasarımı." },
    ],
    outcomes: [
      "Hızlı ve mobil uyumlu deneyim",
      "Arama motorlarında görünürlük",
      "Dönüşüm odaklı kullanıcı akışları",
      "Kolay yönetilebilir içerik yapısı",
    ],
    approach: [
      "Hedef kitle, içerik ve kullanıcı akışlarının belirlenmesi",
      "Tasarım sistemi ve arayüz tasarımı",
      "Performans ve SEO odaklı geliştirme",
      "Yayına alma, ölçümleme ve iyileştirme",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Vercel"],
    relatedProjects: ["yakinda"],
    seo: {
      title: "Web Sitesi ve Web Uygulaması Geliştirme",
      description:
        "Kurumsal web siteleri, web uygulamaları, marketplace ve e-ticaret altyapıları ile UI/UX tasarımı. Performans ve SEO odaklı dijital platformlar.",
    },
  },
  {
    slug: "veri-ve-akilli-sistemler",
    index: "05",
    icon: "database",
    titleEn: "Data & Intelligent Systems",
    title: "Veri ve Akıllı Sistemler",
    quoteLabel: "Veri Analitiği ve Akıllı Sistemler",
    summary:
      "Veriyi yönetilebilir, analiz edilebilir ve karar süreçlerinde kullanılabilir hâle getiren altyapılar.",
    intro:
      "Doğru kararlar, doğru yapılandırılmış veriyle başlar. Dağınık veri kaynaklarını düzenliyor, analitik altyapılar kuruyor ve coğrafi veriler dahil farklı veri türlerini karar destek mekanizmalarına dönüştürüyoruz.",
    capabilities: [
      { title: "Veri yönetimi", text: "Veri modelleme, temizleme ve tek bir güvenilir kaynakta birleştirme." },
      { title: "Analitik altyapılar", text: "Raporlama ve analiz için ölçeklenebilir veri altyapıları." },
      { title: "Coğrafi veri sistemleri", text: "Konum, harita, yükseklik (DEM) ve raster verilerin işlenmesi ve analizi." },
      { title: "Karar destek mekanizmaları", text: "Veriyi kural, kriter ve modellerle birleştirerek seçenek üreten sistemler." },
      { title: "Veri görselleştirme", text: "Karmaşık veriyi anlaşılır kılan gösterge panelleri ve görselleştirmeler." },
    ],
    outcomes: [
      "Tek ve güvenilir veri kaynağı",
      "Konum ve mekâna dayalı içgörüler",
      "Anlaşılır raporlama",
      "Veriye dayalı karar alma kültürü",
    ],
    approach: [
      "Veri kaynaklarının envanteri ve kalite değerlendirmesi",
      "Veri modeli ve işleme hattının tasarımı",
      "Analiz, görselleştirme ve karar destek katmanının geliştirilmesi",
      "İzleme, doğrulama ve iyileştirme",
    ],
    technologies: ["Python", "PostgreSQL", "PostGIS", "Makine Öğrenmesi", "Docker"],
    relatedProjects: ["stratdef-ai", "yakinda"],
    seo: {
      title: "Veri Analitiği ve Karar Destek Sistemleri",
      description:
        "Veri yönetimi, analitik altyapılar, coğrafi veri sistemleri (PostGIS, DEM, raster), karar destek ve veri görselleştirme çözümleri.",
    },
  },
  {
    slug: "teknoloji-danismanligi-ve-dijital-donusum",
    index: "06",
    icon: "compass",
    titleEn: "Technology Consulting & Digital Transformation",
    title: "Teknoloji Danışmanlığı ve Dijital Dönüşüm",
    quoteLabel: "Teknoloji Danışmanlığı ve Dijital Dönüşüm",
    summary:
      "Teknoloji yatırımlarınızı stratejiyle hizalayan; mimari, entegrasyon ve ürün geliştirme danışmanlığı.",
    intro:
      "Dijital dönüşüm, yeni araçlar satın almaktan çok, doğru kararları doğru sırayla almakla ilgilidir. Mevcut durumunuzu birlikte değerlendiriyor, önceliklendirilmiş ve uygulanabilir bir teknoloji yol haritası oluşturuyoruz.",
    capabilities: [
      { title: "Teknoloji stratejisi", text: "İş hedefleriyle uyumlu teknoloji tercihleri ve yatırım önceliklendirmesi." },
      { title: "Dijital dönüşüm", text: "Süreçlerin dijitalleştirilmesi için aşamalı ve ölçülebilir yol haritası." },
      { title: "Yazılım mimarisi danışmanlığı", text: "Ölçeklenebilirlik, güvenlik ve bakım kolaylığı açısından mimari değerlendirme." },
      { title: "Teknoloji entegrasyonu", text: "Yeni ve mevcut sistemlerin birlikte, kesintisiz çalışmasının planlanması." },
      { title: "Ürün ve sistem geliştirme danışmanlığı", text: "Fikir aşamasından MVP'ye ve ölçeklenmeye ürün geliştirme rehberliği." },
    ],
    outcomes: [
      "Önceliklendirilmiş teknoloji yol haritası",
      "Doğru araç ve mimari seçimleri",
      "Daha düşük teknik risk",
      "Ekiplerle uyumlu dönüşüm planı",
    ],
    approach: [
      "Mevcut durum ve ihtiyaç analizi",
      "Seçeneklerin maliyet, risk ve etkiye göre değerlendirilmesi",
      "Yol haritası ve uygulama planının hazırlanması",
      "Uygulama sürecinde teknik rehberlik",
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Docker", "Üretken Yapay Zekâ (LLM)", "İş Akışı Otomasyonu"],
    relatedProjects: ["stratdef-ai", "yakinda", "manifest-business-os"],
    seo: {
      title: "Teknoloji Danışmanlığı ve Dijital Dönüşüm",
      description:
        "Teknoloji stratejisi, dijital dönüşüm yol haritası, yazılım mimarisi danışmanlığı ve ürün geliştirme danışmanlığı ile teknoloji yatırımlarınızı yönlendirin.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
