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

export type MbosPlan = {
  code: string;
  name: string;
  price: number;
  tagline: string;
  highlight?: boolean;
  limits: { users: number; customers: number; products: number; ai: number; forms: number; landing: number; automations: number };
  extras: { pdf: boolean; aiSummary: boolean; webhooks: boolean };
  support: string;
};

export const mbosPlans: MbosPlan[] = [
  {
    code: "starter", name: "Başlangıç", price: 1490, tagline: "Küçük işletmeler ve tek şube",
    limits: { users: 3, customers: 1000, products: 300, ai: 1000, forms: 2, landing: 1, automations: 2 },
    extras: { pdf: false, aiSummary: false, webhooks: false }, support: "E-posta, 2 iş günü",
  },
  {
    code: "growth", name: "Profesyonel", price: 3490, tagline: "Büyüyen satış ekipleri", highlight: true,
    limits: { users: 10, customers: 10000, products: 3000, ai: 5000, forms: 10, landing: 10, automations: 15 },
    extras: { pdf: true, aiSummary: true, webhooks: true }, support: "E-posta + WhatsApp, 1 iş günü",
  },
  {
    code: "enterprise", name: "Kurumsal", price: 6990, tagline: "Çok şubeli ve büyük ekipler",
    limits: { users: 25, customers: 100000, products: 20000, ai: 15000, forms: 50, landing: 50, automations: 50 },
    extras: { pdf: true, aiSummary: true, webhooks: true }, support: "Öncelikli, aynı iş günü + kurulum desteği",
  },
];

export const mbosFeatures = [
  { title: "AI satış asistanı", text: "Müşterinizin fiyat, stok ve ürün sorularını kendi kataloğunuzdaki bilgilerle cevaplar. Bilmediği bilgiyi uydurmaz, ekibinize aktarır. Teklif taslağını hazırlar, siz onaylamadan göndermez." },
  { title: "Müşteri ve satış takibi (CRM)", text: "Müşteriler, potansiyel müşteriler, satış hunisi, görevler ve hatırlatmalar tek ekranda. Kimin neyle ilgilendiği ve sıradaki adım hep görünür." },
  { title: "Teklif ve sipariş", text: "Katalogdan birkaç tıkla teklif, onay akışı, PDF ve siparişe dönüştürme. Sipariş durumlarını adım adım takip edin." },
  { title: "Web sitesine sohbet ve form", text: "Web sitenize tek satırla sohbet balonu ve form ekleyin. Gelen her talep otomatik olarak müşteri kaydına ve satış hunisine düşer." },
  { title: "Otomasyonlar", text: "Yeni talep geldiğinde satıcıya ata, görev oluştur, hatırlatma gönder. Takip unutulmaz." },
  { title: "Raporlar ve yönetici paneli", text: "Ciro, teklif, sipariş, kaynak ve satıcı performansı gerçek verilerle. Profesyonel pakette PDF rapor ve AI yönetici özeti." },
  { title: "Telefon uygulaması", text: "Mağazaya gerek yok: telefonun ana ekranına ekleyin. Müşteri sizi beklediğinde ya da onay gerektiğinde bildirim gelir." },
  { title: "Ekip ve yetkiler", text: "İşletme sahibi, yönetici, satış müdürü ve satış temsilcisi rolleri. Herkes yalnızca görmesi gerekeni görür." },
];

export const mbosFaq = [
  { q: "Muhasebe programımı bırakmam gerekir mi?", a: "Hayır. Satış, müşteri, teklif ve sipariş Manifest Business OS'ta; resmi fatura, e-Fatura/e-Arşiv ve muhasebe kayıtlarınız kullandığınız programda ve mali müşavirinizde devam eder. Paraşüt, Logo İşbaşı ve Mikro'ya otomatik aktarım planlanıyor; o zamana kadar siparişleri dışa aktarabilirsiniz." },
  { q: "AI asistan yanlış fiyat söyler mi?", a: "Asistan yalnızca sizin girdiğiniz katalog fiyatı ve stok bilgisiyle cevap verir. Katalogda olmayan bir fiyat söylemesi sistem tarafından engellenir; emin olmadığı konuda müşteriyi ekibinize aktarır." },
  { q: "Deneme süresi var mı?", a: "Evet. Kaydınız onaylandığı gün 14 günlük deneme başlar. Deneme boyunca kart bilgisi istenmez." },
  { q: "Ödemeyi nasıl yapıyorum?", a: "Şimdilik havale/EFT ile. Paketinizi seçtiğinizde IBAN, tutar ve ödeme açıklamasına yazacağınız numara uygulamada görünür; ödemeniz ekibimizce onaylandığında paketiniz aktifleşir. Fiyatlara KDV dahil değildir." },
  { q: "WhatsApp ve Instagram'dan gelen mesajlar ne olacak?", a: "Resmi Meta (WhatsApp Business Platform) entegrasyonu hazırlanıyor ve ilk pilot müşterilerle birlikte açılacak. Şu an web sitenizdeki sohbet ve formlar aktiftir." },
  { q: "Verilerim nerede saklanıyor?", a: "Türkiye'deki sunucularımızda. Her işletmenin verisi veritabanı seviyesinde ayrılmıştır; bir işletme başka bir işletmenin kaydını göremez. Verilerinizi istediğiniz zaman dışa aktarabilirsiniz." },
  { q: "Paketimi değiştirebilir miyim?", a: "Evet, Ayarlar → Abonelik bölümünden istediğiniz zaman yükseltebilirsiniz. Daha küçük pakete geçerken kullanımınız yeni paketin sınırlarına sığmalıdır; hiçbir veriniz otomatik silinmez." },
  { q: "Kurulumda yardım alabilir miyim?", a: "Evet. İlk girişte adım adım kurulum listesi sizi yönlendirir. Kurumsal pakette ürün kataloğu aktarımı ve ekip kurulumunu birlikte yapıyoruz." },
];
