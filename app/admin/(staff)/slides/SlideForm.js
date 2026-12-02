"use client";

import { useState } from "react";

export function SlideForm({ slide }) {
  const [fields, setFields] = useState(slide ?? { caption: "", position: 0, published: false });

  function update(event) {
    const { name, value, type, checked } = event.target;
    setFields((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
  }

  return (
    <>
      <div className="grid gap-2">
        {slide && (
          /* eslint-disable-next-line @next/next/no-img-element -- Existing slides may use any HTTPS image host. */
          <img src={slide.image_url} alt="Current slide image" referrerPolicy="no-referrer" width={144} height={88} className="h-22 w-36 rounded-lg bg-paper object-cover" />
        )}
        <label className="grid gap-1 text-sm font-semibold">
          {slide ? "Replace image" : "Slide image"}
          <input
            className="w-full rounded-lg border border-line bg-surface p-3 file:mr-3 file:font-semibold file:text-maroon"
            type="file"
            name="image"
            accept="image/jpeg,image/png,image/webp,image/avif"
            required={!slide}
            aria-describedby="slide-image-hint"
            onChange={(event) => {
              const input = event.currentTarget;
              const file = input.files[0];
              input.setCustomValidity(file && file.size > 5 * 1024 * 1024 ? "Choose an image up to 5 MB." : "");
            }}
          />
        </label>
        <p id="slide-image-hint" className="text-sm text-muted">
          JPG, PNG, WebP, or AVIF, up to 5 MB. {slide && "Leave empty to keep the current image."}
        </p>
      </div>
      <label className="grid gap-1 text-sm font-semibold">
        Caption
        <input className="rounded-lg border border-line bg-surface p-3" name="caption" maxLength={200} value={fields.caption} onChange={update} />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Display order
        <input className="rounded-lg border border-line bg-surface p-3" type="number" name="position" required min={0} max={2147483647} value={fields.position} onChange={update} />
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" name="published" checked={fields.published} onChange={update} /> Published
      </label>
    </>
  );
}
