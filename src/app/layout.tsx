import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileQuoteBar } from "@/components/layout/MobileQuoteBar";
import { WhatsAppFab } from "@/components/contact/WhatsAppFab";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { Analytics } from "@/components/consent/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { analyticsConfig, siteConfig, socialLinks } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Yapay Zekâ ve Yazılım Geliştirme`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/",
    title: `${siteConfig.name} | Yapay Zekâ ve Yazılım Geliştirme`,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
  // Google Search Console (HTML etiketi yöntemi) ve isteğe bağlı Bing Webmaster doğrulaması
  verification: {
    google: "OGU6m8a4GOVC5EUNHW1SxD83S7M-g7wIs3-PthfX5so",
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#050a1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { email, phone } = siteConfig.contact;
  const organization: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/manifest-icon-512.png`,
    description: siteConfig.description,
    slogan: siteConfig.taglineEn,
    knowsAbout: ["Yapay zekâ", "Yazılım geliştirme", "İş süreçleri otomasyonu", "Dijital dönüşüm", "Coğrafi veri sistemleri"],
  };
  const sameAs = socialLinks().map((s) => s.href);
  if (sameAs.length) organization.sameAs = sameAs;
  if (email || phone) {
    organization.contactPoint = {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: ["Turkish", "English"],
      ...(email ? { email } : {}),
      ...(phone ? { telephone: phone } : {}),
    };
  }
  const trackingEnabled = Boolean(analyticsConfig.gaId || analyticsConfig.metaPixelId);

  return (
    <html lang="tr">
      <body>
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
        >
          İçeriğe geç
        </a>
        <JsonLd data={organization} />
        <Header />
        <main id="icerik">{children}</main>
        <Footer />
        <MobileQuoteBar />
        <WhatsAppFab />
        <CookieConsent enabled={trackingEnabled} />
        <Analytics gaId={analyticsConfig.gaId} pixelId={analyticsConfig.metaPixelId} />
      </body>
    </html>
  );
}
