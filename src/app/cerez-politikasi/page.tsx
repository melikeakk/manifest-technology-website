import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { LegalPage } from "@/components/layout/LegalPage";
import { LEGAL_UPDATED, controllerName } from "@/lib/legal";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

export const metadata: Metadata = buildMetadata({
  title: "Çerez Politikası",
  description: "Manifest Technology web sitesinde kullanılan çerezler, türleri, amaçları ve çerez tercihlerinizi nasıl yönetebileceğiniz.",
  path: routes.cookies,
});

export default function CookiePage() {
  return (
    <LegalPage title="Çerez Politikası" path={routes.cookies} updated={LEGAL_UPDATED}>
      <p>
        Bu politika, {controllerName()} web sitesinde kullanılan çerezleri ve benzeri teknolojileri, bunların hangi amaçlarla
        kullanıldığını ve tercihlerinizi nasıl yönetebileceğinizi açıklar.
      </p>
      <h2>1. Çerez nedir?</h2>
      <p>
        Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır. Benzer şekilde tarayıcının
        yerel depolama alanı da tercihlerinizi hatırlamak için kullanılabilir.
      </p>
      <h2>2. Kullandığımız çerez türleri</h2>
      <h3>Zorunlu çerezler ve yerel depolama</h3>
      <p>
        Sitenin güvenli çalışması ve çerez tercihinizin hatırlanması için gereklidir. Çerez tercihiniz tarayıcınızın yerel depolama
        alanında saklanır. Bu kategori için onay alınmaz; tarayıcı ayarlarınızdan silebilirsiniz.
      </p>
      <h3>Analiz çerezleri (onaya bağlı)</h3>
      <p>
        Siteyi nasıl kullandığınızı anonim istatistiklerle anlamamıza yardımcı olur (ör. Google Analytics). Yalnızca açık onay
        vermeniz hâlinde etkinleşir.
      </p>
      <h3>Pazarlama çerezleri (onaya bağlı)</h3>
      <p>
        Reklam kampanyalarının ölçümü için kullanılır (ör. Meta Pixel). Yalnızca açık onay vermeniz hâlinde etkinleşir.
      </p>
      <p>
        Şu anda sitede yalnızca zorunlu kategori kullanılmaktadır. Analiz veya pazarlama araçları devreye alındığında, ilgili
        kodlar onayınız olmadan çalıştırılmaz.
      </p>
      <h2>3. Tercihlerinizi yönetme</h2>
      <p>
        Çerez tercihlerinizi istediğiniz zaman değiştirebilirsiniz:{" "}
        <CookieSettingsButton className="font-medium text-electric-600 underline underline-offset-4" />. Ayrıca tarayıcınızın
        ayarlarından çerezleri silebilir veya engelleyebilirsiniz; bu durumda sitenin bazı işlevleri beklendiği gibi çalışmayabilir.
      </p>
      <h2>4. Değişiklikler</h2>
      <p>Bu politika, kullanılan teknolojiler değiştikçe güncellenir. Güncel sürüm her zaman bu sayfada yayımlanır.</p>
    </LegalPage>
  );
}
