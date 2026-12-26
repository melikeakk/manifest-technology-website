/**
 * Manifest Business OS — satış sayfası içeriği.
 * Paket limitleri uygulamadaki planlarla (MBOS → Platform Yönetimi → Planlar) aynı tutulmalıdır.
 * Kural: henüz çalışmayan bir özellik burada "dahil" olarak gösterilmez.
 */
export const mbosUrls = {
  register: "/mbos/register",
  login: "/mbos/login",
  /** Ücretsiz demo: ziyaretçiye özel örnek şirket, kayıt gerekmez. */
  demo: "/mbos-demo/demo",
  /** Android (APK) ve iPhone kurulum sayfası. */
  app: "/mbos/uygulama",
} as const;

/**
 * Paketler. Sitede fiyat yayınlanmaz: her paket için teklif iletişim yoluyla verilir.
 * `status: "hazirlaniyor"` olan maddeler henüz canlı değildir ve kartta böyle işaretlenir.
 */
export type MbosPlanItem = { text: string; status?: "hazirlaniyor" | "kurulumda" };

export type MbosPlan = {
  code: string;
  name: string;
  tagline: string;
  highlight?: boolean;
  users: number;
  includesPrevious?: string;
  items: MbosPlanItem[];
};

export const mbosPlans: MbosPlan[] = [
  {
    code: "basic", name: "Basic", tagline: "Küçük işletmeler ve tek şube", users: 3,
    items: [
      { text: "CRM: müşteri, aday ve satış hunisi" },
      { text: "Teklif ve sipariş" },
      { text: "Ürün kataloğu ve stok" },
      { text: "Randevu ve aktivite takvimi" },
      { text: "Görevler ve hatırlatmalar" },
      { text: "Excel/CSV ile içe aktarma" },
      { text: "Web sitesi için AI sohbet asistanı" },
      { text: "Android ve iPhone uygulaması" },
    ],
  },
  {
    code: "standart", name: "Standart", tagline: "Büyüyen satış ekipleri", users: 10, highlight: true, includesPrevious: "Basic",
    items: [
      { text: "WhatsApp Business ortak gelen kutusu ve şablon mesajlar", status: "kurulumda" },
      { text: "Randevu hatırlatmaları" },
      { text: "Fiyat listeleri (bayi, toptan, VIP)" },
      { text: "Saha satış: ziyaret ve konum kaydı, arama kaydı" },
      { text: "Formlar ve açılış sayfaları" },
      { text: "Kampanya takibi" },
      { text: "Otomasyonlar" },
    ],
  },
  {
    code: "premium", name: "Premium", tagline: "Çok şubeli ve büyük ekipler", users: 25, includesPrevious: "Standart",
    items: [
      { text: "Instagram DM", status: "hazirlaniyor" },
      { text: "Paraşüt muhasebe entegrasyonu", status: "hazirlaniyor" },
      { text: "Toptancı renk eşleştirme ve yapay zekâ ile ürün/irsaliye girişi", status: "hazirlaniyor" },
      { text: "Kaçan talep raporu", status: "hazirlaniyor" },
      { text: "Stok uyarısının yetkilinin telefonuna gitmesi", status: "hazirlaniyor" },
      { text: "Kurulumda veri aktarımı ve eğitim" },
      { text: "Öncelikli destek" },
    ],
  },
];

/** Paket kartındaki durum etiketi. */
export const planItemStatus: Record<NonNullable<MbosPlanItem["status"]>, string> = {
  hazirlaniyor: "Hazırlanıyor",
  kurulumda: "Kurulumda bağlanır · Meta onayı gerekir",
};

export const mbosFeatures = [
  { title: "AI satış asistanı", text: "Müşterinizin fiyat, stok ve ürün sorularını kendi kataloğunuzdaki bilgilerle cevaplar. Bilmediği bilgiyi uydurmaz, ekibinize aktarır. Teklif taslağını hazırlar, siz onaylamadan göndermez." },
  { title: "Müşteri ve satış takibi (CRM)", text: "Müşteriler, potansiyel müşteriler, satış hunisi, görevler ve hatırlatmalar tek ekranda. Kimin neyle ilgilendiği ve sıradaki adım hep görünür." },
  { title: "Teklif ve sipariş", text: "Katalogdan birkaç tıkla teklif, onay akışı, PDF ve siparişe dönüştürme. Sipariş durumlarını adım adım takip edin." },
  { title: "Web sitesine sohbet ve form", text: "Web sitenize tek satırla sohbet balonu ve form ekleyin. Gelen her talep otomatik olarak müşteri kaydına ve satış hunisine düşer." },
  { title: "Otomasyonlar", text: "Yeni talep geldiğinde satıcıya ata, görev oluştur, hatırlatma gönder. Takip unutulmaz." },
  { title: "Raporlar ve yönetici paneli", text: "Ciro, teklif, sipariş, kaynak ve satıcı performansı gerçek verilerle; PDF rapor ve AI yönetici özeti." },
  { title: "Telefon uygulaması", text: "Mağazaya gerek yok: telefonun ana ekranına ekleyin. Müşteri sizi beklediğinde ya da onay gerektiğinde bildirim gelir." },
  { title: "Ekip ve yetkiler", text: "İşletme sahibi, yönetici, satış müdürü ve satış temsilcisi rolleri. Herkes yalnızca görmesi gerekeni görür." },
];

export const mbosFaq = [
  { q: "Muhasebe programımı bırakmam gerekir mi?", a: "Hayır. Satış, müşteri, teklif ve sipariş Manifest Business OS'ta; resmi fatura, e-Fatura/e-Arşiv ve muhasebe kayıtlarınız kullandığınız programda ve mali müşavirinizde devam eder. Paraşüt entegrasyonu hazırlanıyor (Premium paket); Logo İşbaşı ve Mikro planlanıyor. O zamana kadar siparişleri dışa aktarabilirsiniz." },
  { q: "AI asistan yanlış fiyat söyler mi?", a: "Asistan yalnızca sizin girdiğiniz katalog fiyatı ve stok bilgisiyle cevap verir. Katalogda olmayan bir fiyat söylemesi sistem tarafından engellenir; emin olmadığı konuda müşteriyi ekibinize aktarır." },
  { q: "Deneme süresi var mı?", a: "Evet. Kaydınız onaylandığı gün 14 günlük deneme başlar. Deneme boyunca kart bilgisi istenmez." },
  { q: "Paketlerin fiyatı ne kadar?", a: "Fiyatları sitede yayınlamıyoruz; kullanıcı sayınıza, kullanacağınız modüllere ve kurulum ihtiyacınıza göre size özel teklif veriyoruz. İletişim formundan veya WhatsApp'tan yazmanız yeterli." },
  { q: "Ödemeyi nasıl yapıyorum?", a: "Teklifinizi onayladıktan sonra ödeme havale/EFT ile yapılır. Ödeme bilgileri ve açıklamaya yazacağınız numara uygulamada görünür; ödemeniz ekibimizce onaylandığında paketiniz aktifleşir." },
  { q: "WhatsApp ve Instagram'dan gelen mesajlar ne olacak?", a: "WhatsApp (Standart ve Premium) resmi Meta WhatsApp Business Platform üzerinden kurulumda bağlanır; bunun için Meta onayı gerekir. Instagram DM (Premium) hazırlanıyor. Şu an web sitenizdeki sohbet ve formlar aktiftir." },
  { q: "Verilerim nerede saklanıyor?", a: "Türkiye'deki sunucularımızda. Her işletmenin verisi veritabanı seviyesinde ayrılmıştır; bir işletme başka bir işletmenin kaydını göremez. Verilerinizi istediğiniz zaman dışa aktarabilirsiniz." },
  { q: "Paketimi değiştirebilir miyim?", a: "Evet, Ayarlar → Abonelik bölümünden istediğiniz zaman yükseltebilirsiniz. Daha küçük pakete geçerken kullanımınız yeni paketin sınırlarına sığmalıdır; hiçbir veriniz otomatik silinmez." },
  { q: "Kurulumda yardım alabilir miyim?", a: "Evet. İlk girişte adım adım kurulum listesi sizi yönlendirir. Premium pakette veri aktarımını ve ekip eğitimini birlikte yapıyoruz." },
];
