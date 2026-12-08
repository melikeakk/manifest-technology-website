/**
 * Dil mimarisi. Site şu an Türkçe yayınlanır (varsayılan dil, önek yok).
 * İngilizce eklemek için: dictionaries/en.ts'yi tamamlayın, içerikleri content/ altında
 * dile göre ayırın ve app/en/... rotalarını (veya [locale] segmentini) etkinleştirin.
 */
export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";
export const enabledLocales: readonly Locale[] = ["tr"];
