import { siteConfig } from "@/config/site";

export const LEGAL_UPDATED = "8 Aralık 2026";

export function controllerName() {
  return siteConfig.legalName || siteConfig.name;
}

export function contactChannelText() {
  const { email, address } = siteConfig.contact;
  const parts: string[] = [];
  if (email) parts.push(`${email} e-posta adresi`);
  if (address) parts.push(`${address} adresi`);
  parts.push("web sitemizdeki iletişim formu");
  return parts.join(", ");
}
