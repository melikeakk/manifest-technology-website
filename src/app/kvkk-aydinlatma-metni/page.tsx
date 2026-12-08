import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { LegalPage } from "@/components/layout/LegalPage";
import { LEGAL_UPDATED, contactChannelText, controllerName } from "@/lib/legal";

export const metadata: Metadata = buildMetadata({
  title: "KVKK Aydınlatma Metni",
  description: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Manifest Technology web sitesi kişisel veri işleme aydınlatma metni.",
  path: routes.kvkk,
});

export default function KvkkPage() {
  const name = controllerName();
  return (
    <LegalPage title="KVKK Aydınlatma Metni" path={routes.kvkk} updated={LEGAL_UPDATED}>
      <p>
        Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) ve Aydınlatma Yükümlülüğünün Yerine
        Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, veri sorumlusu sıfatıyla {name} tarafından hazırlanmıştır.
      </p>
      <h2>1. Veri sorumlusu</h2>
      <p>Veri sorumlusu {name}&apos;dir. Bize {contactChannelText()} üzerinden ulaşabilirsiniz.</p>
      <h2>2. İşlenen kişisel veriler</h2>
      <ul>
        <li><b>Kimlik:</b> Ad, soyad.</li>
        <li><b>İletişim:</b> E-posta adresi, telefon numarası.</li>
        <li><b>Mesleki bilgi:</b> Şirket adı.</li>
        <li><b>Talep bilgisi:</b> İlgilenilen hizmet ve proje açıklamasında paylaştığınız bilgiler.</li>
        <li><b>İşlem güvenliği:</b> IP adresi ve erişim kayıtları.</li>
        <li><b>Pazarlama / analiz:</b> Yalnızca açık rızanızla etkinleşen çerezler aracılığıyla elde edilen kullanım verileri.</li>
      </ul>
      <p>Lütfen proje açıklaması alanında özel nitelikli kişisel veri paylaşmayınız.</p>
      <h2>3. İşleme amaçları</h2>
      <ul>
        <li>İletişim ve proje taleplerinizin alınması, değerlendirilmesi ve size dönüş yapılması,</li>
        <li>Teklif hazırlanması ve olası sözleşme sürecinin yürütülmesi,</li>
        <li>Bilgi güvenliği süreçlerinin yürütülmesi,</li>
        <li>Hukuki yükümlülüklerin yerine getirilmesi ve yetkili kurumlara bilgi verilmesi,</li>
        <li>Açık rızanız olması hâlinde web sitesi kullanımının analiz edilmesi.</li>
      </ul>
      <h2>4. Hukuki sebepler ve toplama yöntemi</h2>
      <p>
        Kişisel verileriniz, web sitemizdeki iletişim formu ve çerezler aracılığıyla elektronik ortamda toplanır. Veriler KVKK
        m. 5/2 kapsamında; (c) bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması, (ç) veri sorumlusunun hukuki
        yükümlülüğünü yerine getirebilmesi ve (f) ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun
        meşru menfaati hukuki sebeplerine dayanılarak; analiz ve pazarlama çerezleri bakımından ise KVKK m. 5/1 uyarınca açık
        rızanıza dayanılarak işlenir.
      </p>
      <h2>5. Aktarım</h2>
      <p>
        Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak; barındırma, e-posta iletimi ve benzeri bilişim hizmetlerini aldığımız
        tedarikçilere ve hukuken yetkili kamu kurum ve kuruluşlarına aktarılabilir. Hizmet sağlayıcılarımızın sunucularının yurt dışında
        bulunması hâlinde aktarım, KVKK m. 9&apos;da öngörülen şartlara ve usullere uygun olarak gerçekleştirilir.
      </p>
      <h2>6. Haklarınız</h2>
      <p>KVKK m. 11 uyarınca veri sorumlusuna başvurarak;</p>
      <ul>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,</li>
        <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>KVKK m. 7&apos;de öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>Düzeltme, silme ve yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
        <li>Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
      </ul>
      <p>haklarına sahipsiniz.</p>
      <h2>7. Başvuru</h2>
      <p>
        Haklarınıza ilişkin taleplerinizi {contactChannelText()} üzerinden, kimliğinizi tespit etmeye yarayan bilgilerle birlikte
        iletebilirsiniz. Başvurular, talebin niteliğine göre en geç otuz gün içinde ücretsiz olarak sonuçlandırılır.
      </p>
    </LegalPage>
  );
}
