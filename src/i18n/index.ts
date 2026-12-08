import { tr } from "./dictionaries/tr";
import { en } from "./dictionaries/en";
import { defaultLocale, type Locale } from "./config";

const dictionaries = { tr, en } as const;

export function getDictionary(locale: Locale = defaultLocale) {
  return dictionaries[locale];
}

export const t = getDictionary();
