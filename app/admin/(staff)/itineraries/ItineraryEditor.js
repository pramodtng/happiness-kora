"use client";

import { FiSave } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useState } from "react";
import { CmsImage } from "@/components/ui/CmsImage";
import { getCmsImages } from "@/utils/cms-image.mjs";
import { formatDestinationSlug } from "@/utils/destination-slug.mjs";
import { itineraryCategories } from "@/utils/itineraries.mjs";
import { saveItinerary } from "./actions";

const fields = [
  ["title", "Title"], ["slug", "Slug"],
  ["description", "Description", 4], ["highlights", "Highlights (one per line)", 4],
  ["duration", "Duration"],
];

function ItineraryFields({ itinerary, slugError }) {
  const [values, setValues] = useState(itinerary ?? {});
  const savedPhotos = getCmsImages(itinerary?.image);
  const slug = values.slug ?? formatDestinationSlug(values.title ?? "");
  const update = ({ target }) => {
    const { name, type, value, checked } = target;
    setValues((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
  };

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(([name, label, rows]) => {
          const props = { name, required: name !== "duration", value: name === "slug" ? slug : (values[name] ?? ""), onChange: update, className: "min-w-0 rounded-lg border border-line bg-surface p-3" };
          const fullWidth = Boolean(rows) || name === "duration";
          return (
            <label key={name} className={`grid min-w-0 gap-1 text-sm font-semibold ${fullWidth ? "sm:col-span-2" : ""}`}>
              {label}
              {rows ? <textarea {...props} rows={rows} /> : <input {...props} readOnly={name === "slug" && Boolean(itinerary)} aria-invalid={name === "slug" && slugError ? true : undefined} aria-describedby={name === "slug" && slugError ? "slug-error" : undefined} onBlur={name === "slug" && !itinerary ? ({ target }) => {
                const formatted = formatDestinationSlug(target.value);
                if (formatted !== target.value) setValues((previous) => ({ ...previous, slug: formatted }));
              } : undefined} />}
              {name === "slug" && itinerary && <span className="text-xs font-normal text-muted">The slug is fixed to keep existing tour links working.</span>}
              {name === "slug" && slugError && <span id="slug-error" role="alert" className="text-sm text-maroon">{slugError}</span>}
            </label>
          );
        })}
      </div>
      <label className="grid gap-1 text-sm font-semibold">
        Category
        <select name="categories" required value={values.categories ?? ""} onChange={update} className="rounded-lg border border-line bg-surface p-3">
          <option value="">Select a category</option>
          {itineraryCategories.map((key) => <option key={key} value={key}>{key}</option>)}
        </select>
      </label>
      {savedPhotos.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-semibold">Current photos</p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {savedPhotos.map(({ src, srcSet, alt }, index) => (
              <li key={`${src}-${index}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-paper">
                  <CmsImage src={src} srcSet={srcSet} alt={alt || `${itinerary.title} photo ${index + 1}`} fill sizes="(max-width: 639px) 50vw, 25vw" className="object-cover" unoptimized />
                </div>
                <p className="mt-1 text-xs text-muted">{index === 0 ? "Cover photo" : `Gallery photo ${index}`}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <label className="grid gap-1 text-sm font-semibold">
        {itinerary?.image.length ? `Replace photos (${itinerary.image.length} current)` : "Photos"}
        <input
          className="w-full rounded-lg border border-line bg-surface p-3 file:mr-3 file:font-semibold file:text-maroon"
          type="file" name="images" accept="image/jpeg,image/png,image/webp,image/avif" multiple aria-describedby="itinerary-photos-hint"
          onChange={({ currentTarget: input }) => input.setCustomValidity(Array.from(input.files).reduce((total, file) => total + file.size, 0) > 5242880 ? "Choose images totalling up to 5 MB." : "")}
        />
      </label>
      <p id="itinerary-photos-hint" className="text-sm text-muted">JPG, PNG, WebP, or AVIF, up to 5 MB total. The first photo is the cover. Leave empty to keep existing photos.</p>
      {itinerary?.image.length > 0 && (
        <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="clear_gallery" checked={values.clear_gallery ?? false} onChange={update} /> Remove current photos if no replacements are selected</label>
      )}
      <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="published" checked={values.published ?? false} onChange={update} /> Published</label>
    </>
  );
}

export function ItineraryEditor({ itinerary }) {
  const router = useRouter();
  const [revision] = useState(itinerary?.revision);
  const [state, action, pending] = useActionState(async (_previous, formData) => {
    const result = await saveItinerary(itinerary ? "edit" : "add", itinerary?.id ?? null, formData, revision);
    if (result.saved) router.replace("/admin/itineraries?saved=1");
    return result;
  }, {});

  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/admin/itineraries" className="font-semibold text-teal hover:underline">Itineraries</Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page">{itinerary ? "Edit" : "Add"}</span>
      </nav>
      <h1 className="mt-3 text-4xl sm:text-5xl">{itinerary ? "Edit itinerary" : "Add itinerary"}</h1>
      <form action={action} onReset={(event) => event.preventDefault()} className="panel mt-6 grid w-full gap-5 p-5 sm:p-8">
        <ItineraryFields itinerary={itinerary} slugError={state.field === "slug" ? state.error : undefined} />
        {state.error && !state.field && <p role="alert" className="text-sm text-maroon">{state.error}</p>}
        <div className="flex flex-wrap justify-end gap-3">
          <Link href="/admin/itineraries" className="inline-flex items-center rounded-xl border border-line px-4 py-2 text-sm font-semibold hover:bg-paper">Cancel</Link>
          <button type="submit" disabled={pending || state.saved} className="button text-sm disabled:opacity-60">
            <FiSave aria-hidden="true" size={16} />{pending ? "Saving…" : state.saved ? "Saved" : "Save itinerary"}
          </button>
        </div>
      </form>
    </>
  );
}
