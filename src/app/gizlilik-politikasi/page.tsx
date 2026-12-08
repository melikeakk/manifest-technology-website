import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { LegalPage } from "@/components/layout/LegalPage";
import { LEGAL_UPDATED, contactChannelText, controllerName } from "@/lib/legal";

export const metadata: Metadata = buildMetadata({
  title: "Gizlilik Politikası",
  description: "Manifest Technology web sitesinin gizlilik politikası: hangi verilerin toplandığı, nasıl kullanıldığı ve nasıl korunduğu.",
  path: routes.privacy,
});

export default function PrivacyPage() {
  const name = controllerName();
  return (
    <LegalPage title="Gizlilik Politikası" path={routes.privacy} updated={LEGAL_UPDATED}>
      <p>
        {name} olarak web sitemizi ziyaret eden kişilerin gizliliğine önem veriyoruz. Bu politika, web sitemiz aracılığıyla
        hangi bilgilerin toplandığını, bu bilgilerin hangi amaçlarla kullanıldığını ve nasıl korunduğunu açıklar.
      </p>
      <h2>1. Topladığımız bilgiler</h2>
      <ul>
        <li><b>İletişim formu verileri:</b> Ad soyad, şirket adı, e-posta adresi, telefon numarası, ilgilenilen hizmet ve proje açıklaması.</li>
        <li><b>Teknik veriler:</b> Sitenin güvenli ve doğru çalışması için barındırma altyapısı tarafından tutulan IP adresi, tarayıcı türü ve erişim zamanı gibi sunucu kayıtları.</li>
        <li><b>Çerez verileri:</b> Yalnızca <Link href={routes.cookies}>Çerez Politikası</Link>&apos;nda açıklanan kapsamda ve gerektiğinde onayınızla.</li>
      </ul>
      <h2>2. Bilgilerin kullanım amaçları</h2>
      <ul>
        <li>Proje ve iş birliği taleplerinize yanıt vermek,</li>
        <li>Web sitesinin güvenliğini sağlamak ve teknik sorunları gidermek,</li>
        <li>Onay vermeniz hâlinde, site kullanımını anonim istatistiklerle analiz ederek deneyimi iyileştirmek,</li>
        <li>Yasal yükümlülükleri yerine getirmek.</li>
      </ul>
      <h2>3. Bilgilerin paylaşılması</h2>
      <p>
        Kişisel verileriniz satılmaz veya kiralanmaz. Veriler yalnızca hizmetin sunulması için gerekli olduğu ölçüde barındırma,
        e-posta iletimi gibi teknik hizmet sağlayıcılarla ve yasal zorunluluk hâlinde yetkili kurumlarla paylaşılabilir. Bu hizmet
        sağlayıcıların bir kısmının sunucuları yurt dışında bulunabilir; bu durumda aktarım 6698 sayılı Kanun&apos;un ilgili
        hükümlerine uygun şekilde yapılır.
      </p>
      <h2>4. Saklama süresi</h2>
      <p>
        İletişim formu aracılığıyla iletilen veriler, talebinizin değerlendirilmesi ve olası iş ilişkisinin yürütülmesi için gerekli
        süre boyunca ve ilgili mevzuatta öngörülen süreler kadar saklanır; sonrasında silinir, yok edilir veya anonim hâle getirilir.
      </p>
      <h2>5. Güvenlik</h2>
      <p>
        Verilerinizin yetkisiz erişime, kayba veya değiştirilmeye karşı korunması için şifreli bağlantı (HTTPS) ve erişim kısıtlaması
        dahil makul teknik ve idari tedbirleri uygularız.
      </p>
      <h2>6. Haklarınız</h2>
      <p>
        Kişisel verilerinize ilişkin haklarınız ve bunları nasıl kullanabileceğiniz <Link href={routes.kvkk}>KVKK Aydınlatma Metni</Link>&apos;nde
        açıklanmıştır.
      </p>
      <h2>7. İletişim</h2>
      <p>Bu politika ile ilgili sorularınızı {contactChannelText()} üzerinden bize iletebilirsiniz.</p>
      <h2>8. Değişiklikler</h2>
      <p>Bu politika gerektiğinde güncellenebilir. Güncel sürüm her zaman bu sayfada yayımlanır.</p>
    </LegalPage>
  );
}
