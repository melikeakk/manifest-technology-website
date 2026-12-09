"use client";

import { useSyncExternalStore } from "react";
import { consentStore, parseConsent } from "./consent";

/** Çerez onay durumunu okur ve değişikliklere abone olur. Sunucuda ve ilk hidrasyonda null döner. */
export function useConsent() {
  const raw = useSyncExternalStore(consentStore.subscribe, consentStore.getSnapshot, consentStore.getServerSnapshot);
  return parseConsent(raw);
}
