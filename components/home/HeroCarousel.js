"use client";

import { CmsImage } from "@/components/ui/CmsImage";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { HeroParallax } from "@/components/ui/ScrollMotion";

const fallbackSlide = {
  id: "punakha",
  src: "/punakha.jpg",
  caption: "Punakha Dzong, Bhutan",
  alt: "Punakha Dzong beside the river",
};
const loadingMessage = "Loading photo…";

export function HeroCarousel({ slides, children }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState([]);
  const [status, setStatus] = useState("");
  const request = useRef(0);
  const reducedMotion = useReducedMotion();
  const slide = failed.includes(index) ? fallbackSlide : slides[index] ?? fallbackSlide;
  const availableCount = slides.length - failed.length;
  const multiple = availableCount > 1;
  const position = index + 1 - failed.filter((failedIndex) => failedIndex < index).length;
  const playing = multiple && !reducedMotion;
  const duration = reducedMotion ? 0 : 0.55;

  const move = useCallback(
    async (step) => {
      const currentRequest = ++request.current;
      setStatus(loadingMessage);

      for (let offset = 1; offset < slides.length; offset += 1) {
        const next = (index + offset * step + slides.length) % slides.length;
        if (failed.includes(next)) continue;
        const image = new window.Image();
        const candidate = slides[next];
        if (candidate.srcSet) {
          image.sizes = "100vw";
          image.srcset = candidate.srcSet;
        } else {
          image.src = candidate.src;
        }
        try {
          await image.decode();
        } catch {
          if (currentRequest !== request.current) return;
          setFailed((current) => [...new Set([...current, next])]);
          continue;
        }
        if (currentRequest !== request.current) return;
        setIndex(next);
        break;
      }
      setStatus("");
    },
    [failed, index, slides],
  );

  useEffect(() => {
    if (!playing || status === loadingMessage) return;
    const timer = window.setTimeout(() => move(1), 10000);
    return () => window.clearTimeout(timer);
  }, [playing, status, move]);

  return (
    <HeroParallax
      image={
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 1.035 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: {
                opacity: { duration, ease: "easeOut" },
                scale: {
                  duration: reducedMotion ? 0 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            exit={{ opacity: 0, transition: { duration: 0, delay: duration } }}
          >
            <CmsImage
              className="object-cover object-[62%_center] md:object-center"
              src={slide.src}
              srcSet={slide.srcSet}
              alt={slide.alt}
              fill
              sizes="100vw"
              preload={index === 0}
              unoptimized={slide !== fallbackSlide}
              onError={slide === fallbackSlide ? undefined : () => {
                setFailed((current) => [...new Set([...current, index])]);
                move(1);
              }}
            />
          </motion.div>
        </AnimatePresence>
      }
    >
      <div className="relative flex min-h-112 flex-col sm:min-h-128 lg:min-h-144">
        <div className="relative z-10 h-16 shrink-0 sm:h-20">
          <p
            className="absolute inset-x-4 top-4 text-right text-xs font-medium sm:inset-x-auto sm:top-6 sm:right-6 sm:max-w-sm lg:right-8"
            aria-live={playing ? "off" : "polite"}
          >
            {(status || slide.caption) && (
              <span className="inline-block max-w-full rounded-full border border-white/25 bg-ink/70 px-3 py-1.5 leading-relaxed text-white">
                <span className="line-clamp-2 wrap-break-word" title={status || slide.caption}>{status || slide.caption}</span>
              </span>
            )}
            {multiple && (
              <span className="sr-only">
                {" "}
                Photo {position} of {availableCount}.
              </span>
            )}
          </p>
        </div>
        {children}
        <div className="site-container relative flex h-15 shrink-0 justify-end pb-4 sm:h-16 sm:pb-5">
          {multiple && (
            <div
              className="flex shrink-0 items-center gap-2"
              role="group"
              aria-label="Hero carousel controls"
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
                  return;
                event.preventDefault();
                move(event.key === "ArrowLeft" ? -1 : 1);
              }}
            >
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full border border-white/50 bg-ink/70 text-xl hover:bg-ink focus-visible:outline-amber-light"
                onClick={() => move(-1)}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <span
                className="text-xs font-semibold tabular-nums"
                aria-hidden="true"
              >
                {position} / {availableCount}
              </span>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full border border-white/50 bg-ink/70 text-xl hover:bg-ink focus-visible:outline-amber-light"
                onClick={() => move(1)}
                aria-label="Next photo"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </HeroParallax>
  );
}
