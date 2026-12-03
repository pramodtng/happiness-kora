"use client";

import { useId, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiMaximize2, FiX } from "react-icons/fi";
import { CmsImage } from "./CmsImage";

export function PhotoGallery({ photos }) {
  const dialog = useRef(null);
  const touchStart = useRef(null);
  const headingId = useId();
  const [index, setIndex] = useState(null);
  const photo = index === null ? null : photos[index];

  if (!photos.length) return null;

  function move(step) {
    if (photos.length < 2) return;
    setIndex((current) => (current + step + photos.length) % photos.length);
  }

  return (
    <div className="mt-8">
      <h3 className="mb-4 text-2xl">Photo gallery</h3>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {photos.map(({ src, srcSet, alt, caption }, index) => (
          <li key={`${src}-${index}`}>
            <button
              type="button"
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-paper"
              aria-label={`View ${alt || caption || `photo ${index + 1}`} full screen`}
              aria-haspopup="dialog"
              onClick={() => {
                setIndex(index);
                dialog.current.showModal();
              }}
            >
              <CmsImage src={src} srcSet={srcSet} alt={alt} fill sizes="(max-width: 639px) 50vw, 33vw" className="object-cover" unoptimized />
              <span className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-ink/75 text-white transition-colors group-hover:bg-ink"><FiMaximize2 aria-hidden="true" size={16} /></span>
            </button>
            {caption && <p className="mt-2 text-xs text-muted">{caption}</p>}
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-labelledby={headingId}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink text-white backdrop:bg-ink"
        onClose={() => { touchStart.current = null; setIndex(null); }}
        onKeyDown={(event) => {
          if (photos.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div className="grid min-h-full grid-rows-[auto_minmax(12rem,1fr)_auto] gap-3 p-4 sm:gap-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id={headingId} className="text-xl">Photo gallery</h2>
            <button type="button" aria-label="Close photo gallery" onClick={() => dialog.current.close()} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 hover:bg-white/10">
              <FiX aria-hidden="true" size={22} />
            </button>
          </div>
          <div
            className="relative min-h-[45dvh] [touch-action:pan-y_pinch-zoom]"
            onTouchStart={(event) => {
              const touch = event.touches[0];
              touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchCancel={() => { touchStart.current = null; }}
            onTouchEnd={(event) => {
              const start = touchStart.current;
              touchStart.current = null;
              if (!start || event.touches.length) return;
              const touch = event.changedTouches[0];
              const distance = touch.clientX - start.x;
              if (Math.abs(distance) >= 50 && Math.abs(distance) > Math.abs(touch.clientY - start.y)) move(distance > 0 ? -1 : 1);
            }}
          >
            {photo && <CmsImage key={photo.src} src={photo.src} srcSet={photo.srcSet} alt={photo.alt || photo.caption || ""} fill sizes="100vw" className="object-contain" unoptimized />}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="status" className="min-w-0 flex-1 text-sm text-white/85">
              {photo && <><span className="font-semibold tabular-nums">Photo {index + 1} of {photos.length}</span>{photo.caption && <p className="mt-1 wrap-anywhere">{photo.caption}</p>}</>}
            </div>
            <div className="ml-auto flex items-center gap-2">
              {photo && <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label="Open original photo in a new tab" title="Open original photo" className="grid size-11 place-items-center rounded-full border border-white/25 hover:bg-white/10"><FiExternalLink aria-hidden="true" size={18} /></a>}
              {photos.length > 1 && (
                <>
                  <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className="grid size-11 place-items-center rounded-full border border-white/25 hover:bg-white/10"><FiChevronLeft aria-hidden="true" size={22} /></button>
                  <button type="button" aria-label="Next photo" onClick={() => move(1)} className="grid size-11 place-items-center rounded-full border border-white/25 hover:bg-white/10"><FiChevronRight aria-hidden="true" size={22} /></button>
                </>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
