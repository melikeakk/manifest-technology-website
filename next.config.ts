import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Manifest Business OS (müşteri uygulaması) Türkiye'deki sunucuda çalışır; site /mbos/* isteklerini oraya aktarır.
// Müşteri her zaman https://www.themanifesttechnology.com/mbos adresini görür.
const MBOS_ORIGIN = (process.env.MBOS_ORIGIN || "https://app.themanifesttechnology.com").replace(/\/$/, "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    // /mbos kendi güvenlik başlıklarını gönderir (ör. form ve sohbet sayfaları müşteri sitelerine gömülebilmeli).
    return [{ source: "/((?!mbos(?:/|$)).*)", headers: securityHeaders }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/mbos", destination: `${MBOS_ORIGIN}/mbos` },
        { source: "/mbos/:path*", destination: `${MBOS_ORIGIN}/mbos/:path*` },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
