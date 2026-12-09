"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { routes } from "@/config/navigation";
import { OPEN_SETTINGS_EVENT, readConsent, writeConsent } from "./consent";
import { useConsent } from "./useConsent";

/**
 * KVKK ve ePrivacy yaklaşımına uygun çerez onayı.
 * Zorunlu çerezler dışında hiçbir ölçüm/pazarlama kodu, açık onay verilmeden yüklenmez.
 * Sitede ölçüm kodu yapılandırılmamışsa banner gösterilmez.
 */
export function CookieConsent({ enabled }: { enabled: boolean }) {
  const consent = useConsent();
  const [manualOpen, setManualOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const openSettings = () => {
      const current = readConsent();
      setAnalytics(Boolean(current?.analytics));
      setMarketing(Boolean(current?.marketing));
      setDetails(true);
      setManualOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, []);

  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  // Ölçüm aracı yapılandırılmışsa ve henüz karar verilmemişse banner kendiliğinden açılır.
  const open = manualOpen || (hydrated && enabled && consent === null);

  const save = (a: boolean, m: boolean) => {
    writeConsent({ analytics: a, marketing: m });
    setAnalytics(a);
    setMarketing(m);
    setManualOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Çerez tercihleri"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-2xl border border-line bg-white p-6 shadow-[0_30px_80px_-20px_rgba(13,18,38,0.35)] sm:inset-x-auto sm:right-6 sm:bottom-6"
        >
          <p className="font-display text-lg font-semibold text-ink">Çerez tercihleriniz</p>
          <p className="mt-2 text-[14px] leading-relaxed text-slate-text">
            Sitenin çalışması için zorunlu çerezleri kullanıyoruz. Analiz ve pazarlama çerezleri yalnızca onay
            vermeniz hâlinde etkinleşir. Ayrıntılar için{" "}
            <Link href={routes.cookies} className="text-electric-600 underline underline-offset-4">Çerez Politikası</Link>.
          </p>
          {!enabled && (
            <p className="mt-3 rounded-lg bg-mist p-3 text-[13px] text-slate-text">
              Şu anda sitede herhangi bir analiz veya pazarlama aracı etkin değildir.
            </p>
          )}
          {details && (
            <div className="mt-5 space-y-3 border-t border-line pt-5">
              <Toggle label="Zorunlu çerezler" desc="Sitenin temel işlevleri için gereklidir." checked disabled />
              <Toggle label="Analiz çerezleri" desc="Ziyaret istatistikleri (ör. Google Analytics)." checked={analytics} onChange={setAnalytics} />
              <Toggle label="Pazarlama çerezleri" desc="Reklam ölçümü (ör. Meta Pixel)." checked={marketing} onChange={setMarketing} />
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {details ? (
              <button onClick={() => save(analytics, marketing)} className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white">
                Tercihleri kaydet
              </button>
            ) : (
              <button onClick={() => setDetails(true)} className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink">
                Tercihleri yönet
              </button>
            )}
            <button onClick={() => save(false, false)} className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink">
              Yalnızca zorunlu
            </button>
            <button onClick={() => save(true, true)} className="rounded-full bg-electric-500 px-5 py-2.5 text-sm font-medium text-white">
              Tümünü kabul et
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Toggle({
  label,
  desc,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label className={`flex items-start justify-between gap-4 ${disabled ? "opacity-70" : "cursor-pointer"}`}>
      <span>
        <span className="block text-[14px] font-medium text-ink">{label}</span>
        <span className="block text-[13px] text-slate-text">{desc}</span>
      </span>
      <input
        type="checkbox"
        className="mt-1 size-4 accent-electric-500"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
    </label>
  );
}
