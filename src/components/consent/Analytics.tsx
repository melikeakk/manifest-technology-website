"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useConsent } from "./useConsent";

/**
 * GA4 ve Meta Pixel yalnızca ID tanımlıysa VE ilgili çerez kategorisine açık onay verildiyse yüklenir.
 * Onay geri alınırsa GA4 devre dışı bırakılır. Sayfa görüntülemeleri istemci tarafı gezinmelerde de gönderilir.
 */
export function Analytics({ gaId, pixelId }: { gaId: string | null; pixelId: string | null }) {
  const consent = useConsent();
  const configured = useRef(false);
  const pathname = usePathname();
  const analyticsAllowed = Boolean(gaId && consent?.analytics);

  // GA4: onay verildiğinde gtag'i başlat; onay geri alınırsa ölçümü durdur.
  useEffect(() => {
    if (!gaId) return;
    const w = window as unknown as Record<string, unknown>;
    const disableKey = `ga-disable-${gaId}`;
    if (!analyticsAllowed) {
      w[disableKey] = true;
      if (configured.current) delete window.gtag;
      return;
    }
    w[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // gtag.js, dataLayer'a "arguments" nesnesinin itilmesini bekler.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    if (!configured.current) {
      window.gtag("js", new Date());
      window.gtag("config", gaId, { send_page_view: false, anonymize_ip: true });
      configured.current = true;
    }
  }, [gaId, analyticsAllowed]);

  // Sayfa görüntüleme (ilk yükleme + istemci tarafı gezinme). Yukarıdaki effect'ten sonra çalışır.
  useEffect(() => {
    if (!analyticsAllowed || typeof window.gtag !== "function") return;
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [analyticsAllowed, pathname]);

  return (
    <>
      {gaId && analyticsAllowed && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      )}
      {pixelId && consent?.marketing && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
