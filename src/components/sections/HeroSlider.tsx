"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Slide } from "@/content/slides";
import { Photo } from "@/components/visuals/Photo";
import { QuoteButton } from "@/components/ui/QuoteButton";

const DURATION = 7000;

/** Ana sayfa slaytı: otomatik geçiş, dokunmatik kaydırma, klavye ve erişilebilir kontroller. */
export function HeroSlider({ slides }: { slides: Slide[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const autoplay = !reduce && !paused && !userPaused;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(next, DURATION);
    return () => window.clearTimeout(t);
  }, [autoplay, next, index]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const slide = slides[index];
  const TitleTag = index === 0 ? "h1" : "h2";

  return (
    <section
      aria-roledescription="slayt gösterisi"
      aria-label="Manifest Technology öne çıkanlar"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
    >
      {/* Arka plan görselleri */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id}
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 1.1, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: reduce ? 1 : 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: reduce ? 0 : DURATION / 1000 + 1.5, ease: "linear" }}
          >
            <Photo media={slide.media} priority={index === 0} sizes="100vw" iconScale="lg" />
          </motion.div>
          <div className="absolute inset-0 bg-navy-950/55 sm:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/40" />
        </motion.div>
      </AnimatePresence>

      <div className="container-x relative flex min-h-[100svh] flex-col justify-center pt-32 pb-44 sm:pb-40">
        <div aria-live={autoplay ? "off" : "polite"} className="max-w-3xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              role="group"
              aria-roledescription="slayt"
              aria-label={`${index + 1} / ${count}: ${slide.tab}`}
            >
              <p lang={slide.eyebrowLang} className="eyebrow mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-white/80 backdrop-blur-sm">
                <span className="size-1.5 rotate-45 bg-electric-400" />
                {slide.eyebrow}
              </p>
              <TitleTag className="text-[2.6rem] leading-[1.03] font-semibold sm:text-6xl lg:text-[4.6rem]">{slide.title}</TitleTag>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{slide.text}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <QuoteButton service={slide.service} source={`anasayfa-slayt:${slide.id}`}>
                  Teklif Al
                </QuoteButton>
                <Link
                  href={slide.secondary.href}
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-medium text-white transition-all duration-300 hover:border-white/60 hover:bg-white/10"
                >
                  {slide.secondary.label}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Kontroller */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-x pb-8">
          <div className="flex items-end gap-4">
            <ol className="grid flex-1 grid-cols-5 gap-2 sm:gap-4">
              {slides.map((s, i) => {
                const active = i === index;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`${i + 1}. slayta geç: ${s.tab}`}
                      aria-current={active ? "true" : undefined}
                      className="group w-full pt-3 text-left"
                    >
                      <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/20">
                        {active && (
                          <motion.span
                            key={`${s.id}-${autoplay}`}
                            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-electric-400 to-violet-400"
                            initial={{ width: autoplay ? "0%" : "100%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: autoplay ? DURATION / 1000 : 0, ease: "linear" }}
                          />
                        )}
                      </span>
                      <span
                        className={`mt-3 hidden text-[13px] font-medium transition-colors sm:block ${
                          active ? "text-white" : "text-white/50 group-hover:text-white/80"
                        }`}
                      >
                        <span className="mr-2 font-mono text-[11px] text-white/40">0{i + 1}</span>
                        {s.tab}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? "Slaytı başlat" : "Slaytı duraklat"}
                className="hidden size-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white/50 hover:text-white sm:flex"
              >
                {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Önceki slayt"
                className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white/50 hover:text-white"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Sonraki slayt"
                className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white/50 hover:text-white"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
