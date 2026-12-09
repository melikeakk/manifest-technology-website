/**
 * Teklif formuna hangi sayfadan gelindiğini takip eder.
 * Next.js istemci tarafı gezinmede document.referrer güncellenmediği için
 * "Teklif Al" tıklamasında sayfa yolu sessionStorage'a yazılır.
 */
const KEY = "mt-quote-origin";

export function rememberQuoteOrigin() {
  try {
    window.sessionStorage.setItem(KEY, window.location.pathname);
  } catch {
    /* depolama kapalıysa referrer'a düşülür */
  }
}

export function readQuoteOrigin(): string {
  try {
    const stored = window.sessionStorage.getItem(KEY);
    if (stored) {
      window.sessionStorage.removeItem(KEY);
      return stored;
    }
  } catch {
    /* yok say */
  }
  try {
    const ref = document.referrer ? new URL(document.referrer) : null;
    if (ref && ref.host === window.location.host) return ref.pathname;
  } catch {
    /* yok say */
  }
  return window.location.pathname;
}
