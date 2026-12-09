"use client";

import { useId, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiTrash2 } from "react-icons/fi";
import { CmsImage } from "@/components/ui/CmsImage";
import { getCmsImages } from "@/utils/cms-image.mjs";

export function GalleryFields({ photos, title }) {
  const hintId = useId();
  const [order, setOrder] = useState(() => photos.map((_, index) => index));

  function move(from, to) {
    setOrder((current) => {
      const next = [...current];
      const [photo] = next.splice(from, 1);
      next.splice(to, 0, photo);
      return next;
    });
  }

  return (
    <div className="grid gap-3">
      <input type="hidden" name="gallery_order" value={JSON.stringify(order)} />
      {order.length > 0 && (
        <ul
          aria-label="Saved photos"
          className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
        >
          {order.map((savedIndex, position) => {
            const [photo] = getCmsImages(photos[savedIndex]);
            return (
              <li
                key={savedIndex}
                className="overflow-hidden rounded-lg border border-line bg-paper"
              >
                <div className="relative aspect-4/3">
                  {photo && (
                    <CmsImage
                      src={photo.src}
                      srcSet={photo.srcSet}
                      alt={photo.alt || `${title} photo ${position + 1}`}
                      fill
                      sizes="(max-width: 639px) 50vw, 25vw"
                      className="object-cover"
                      unoptimized
                    />
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1 p-2">
                  {position === 0 ? (
                    <span className="mr-auto text-xs font-semibold text-teal">
                      Cover photo
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="mr-auto min-h-11 px-1 text-xs font-semibold text-teal hover:underline"
                      aria-label={`Set photo ${position + 1} as cover`}
                      onClick={() => move(position, 0)}
                    >
                      Set as cover
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={position === 0}
                    onClick={() => move(position, position - 1)}
                    aria-label={`Move photo ${position + 1} earlier`}
                    title="Move earlier"
                    className="admin-table-action text-teal hover:bg-teal/10 disabled:opacity-35"
                  >
                    <FiArrowLeft aria-hidden="true" size={16} />
                  </button>
                  <button
                    type="button"
                    disabled={position === order.length - 1}
                    onClick={() => move(position, position + 1)}
                    aria-label={`Move photo ${position + 1} later`}
                    title="Move later"
                    className="admin-table-action text-teal hover:bg-teal/10 disabled:opacity-35"
                  >
                    <FiArrowRight aria-hidden="true" size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setOrder((current) =>
                        current.filter((key) => key !== savedIndex),
                      )
                    }
                    aria-label={`Remove photo ${position + 1}`}
                    title="Remove photo"
                    className="admin-table-action text-maroon hover:bg-maroon/10"
                  >
                    <FiTrash2 aria-hidden="true" size={16} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {(photos.length !== order.length ||
        order.some((savedIndex, position) => savedIndex !== position)) && (
        <button
          type="button"
          className="justify-self-start text-sm font-semibold text-teal hover:underline"
          onClick={() => setOrder(photos.map((_, index) => index))}
        >
          Restore saved gallery order
        </button>
      )}
      <label className="grid gap-1 text-sm font-semibold">
        Add photos
        <input
          className="w-full rounded-lg border border-line bg-surface p-3 file:mr-3 file:font-semibold file:text-maroon"
          type="file"
          name="images"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          aria-describedby={hintId}
          onChange={({ currentTarget: input }) =>
            input.setCustomValidity(
              Array.from(input.files).reduce(
                (total, file) => total + file.size,
                0,
              ) > 5242880
                ? "Choose images totalling up to 5 MB."
                : "",
            )
          }
        />
      </label>
      <p id={hintId} className="text-sm text-muted">
        JPG, PNG, WebP, or AVIF, up to 5 MB total. New photos go at the end. The
        first photo is the cover.
      </p>
    </div>
  );
}
