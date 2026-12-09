"use client";

import { CmsImage } from "@/components/ui/CmsImage";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { HeroParallax } from "@/components/ui/ScrollMotion";

const fallbackSlide = {
  id: "punakha",
  src: "/images/punakha-hero.webp",
  caption: "Punakha Dzong, Bhutan",
  alt: "Punakha Dzong beside the river",
};
const loadingMessage = "Loading photo…";

const photoSizes = "100vw";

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
  const duration = reducedMotion ? 0 : 0.4;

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
          image.sizes = photoSizes;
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

  return (
    <HeroParallax
      image={
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.id}
            className="absolute inset-0"
            initial={{ opacity: 0, zIndex: 1 }}
            animate={{ opacity: 1, zIndex: 1 }}
            transition={{ duration, ease: "easeInOut" }}
            exit={{ zIndex: 0, opacity: 0, transition: { duration: 0, delay: duration, zIndex: { duration: 0 } } }}
          >
            <CmsImage
              className="object-cover object-[62%_center] md:object-center"
              src={slide.src}
              srcSet={slide.srcSet}
              alt={slide.alt}
              fill
              sizes={photoSizes}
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
      <div aria-hidden="true" className="hero-scrim absolute inset-0" />
      <div className="relative flex min-h-[29rem] flex-col lg:min-h-[34rem]">
        {children}
        <div className="site-container relative flex min-h-14 items-center justify-between gap-3 pb-3 text-white/90 sm:min-h-15 sm:pb-4">
          <p className="min-w-0 truncate border-l border-amber-light/70 pl-2.5 text-xs font-medium" title={slide.caption}>
            {slide.caption}
          </p>
          <span aria-live="polite" className="sr-only">
            {status || (multiple ? `${slide.caption} Photo ${position} of ${availableCount}.` : slide.caption)}
          </span>
          {multiple && (
            <div className="flex shrink-0 items-center gap-1" role="group" aria-label="Hero carousel controls"
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                move(event.key === "ArrowLeft" ? -1 : 1);
              }}>
              <button type="button" className="grid size-11 place-items-center rounded-full border border-white/35 bg-ink/45 text-xl text-white hover:bg-ink focus-visible:outline-amber-light" onClick={() => move(-1)} aria-label="Previous photo">‹</button>
              <span className="text-xs tabular-nums" aria-hidden="true">{position} / {availableCount}</span>
              <button type="button" className="grid size-11 place-items-center rounded-full border border-white/35 bg-ink/45 text-xl text-white hover:bg-ink focus-visible:outline-amber-light" onClick={() => move(1)} aria-label="Next photo">›</button>
            </div>
          )}
        </div>
      </div>
    </HeroParallax>
  );
}
