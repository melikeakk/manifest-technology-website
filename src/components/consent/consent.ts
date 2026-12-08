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
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    /* depolama kullanılamıyorsa tercih yalnızca bu oturumda geçerli olur */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}
