export type ConsentState = { analytics: boolean; marketing: boolean; decidedAt: string };

export const CONSENT_KEY = "mt-cookie-consent-v1";
export const CONSENT_EVENT = "mt-consent-change";
export const OPEN_SETTINGS_EVENT = "mt-open-cookie-settings";

export function readConsent(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    return raw ? (JSON.parse(raw) as ConsentState) : null;
  } catch {
    return null;
  }
}

export function writeConsent(state: Omit<ConsentState, "decidedAt">) {
  const value: ConsentState = { ...state, decidedAt: new Date().toISOString() };
  consentStore.remember(JSON.stringify(value));
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    /* depolama kullanılamıyorsa tercih yalnızca bu oturumda geçerli olur */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

/* ── useSyncExternalStore ile onay durumuna abone olma ── */
function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
let memoryRaw: string | null = null;
function getRaw(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_KEY) ?? memoryRaw;
  } catch {
    return memoryRaw;
  }
}
const parseCache = new Map<string, ConsentState>();
export function parseConsent(raw: string | null): ConsentState | null {
  if (!raw) return null;
  if (!parseCache.has(raw)) {
    try {
      parseCache.set(raw, JSON.parse(raw) as ConsentState);
    } catch {
      return null;
    }
  }
  return parseCache.get(raw)!;
}
export const consentStore = {
  subscribe,
  getSnapshot: getRaw,
  getServerSnapshot: () => null as string | null,
  /** Depolama kullanılamadığında oturum içi yedek. */
  remember(raw: string) {
    memoryRaw = raw;
  },
};
