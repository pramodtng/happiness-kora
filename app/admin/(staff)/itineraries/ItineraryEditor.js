"use client";

import { FiSave } from "react-icons/fi";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { formatDestinationSlug } from "@/utils/destination-slug.mjs";
import { itineraryCategories } from "@/utils/itineraries.mjs";
import { saveItinerary } from "./actions";
import { contentListHref, readContentListFilters } from "../content-list-query.mjs";
import { GalleryFields } from "../GalleryFields";

const fields = [
  ["title", "Title"],
  ["slug", "Slug"],
  ["description", "Description", 4],
  ["highlights", "Highlights (one per line)", 4],
  ["duration", "Duration"],
];

function ItineraryFields({ itinerary, slugError }) {
  const [values, setValues] = useState(itinerary ?? {});
  const slug = values.slug ?? formatDestinationSlug(values.title ?? "");
  const update = ({ target }) => {
    const { name, type, value, checked } = target;
    setValues((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(([name, label, rows]) => {
          const props = {
            name,
            required: name !== "duration",
            value: name === "slug" ? slug : (values[name] ?? ""),
            onChange: update,
            className: "min-w-0 rounded-lg border border-line bg-surface p-3",
          };
          const fullWidth = Boolean(rows) || name === "duration";
          return (
            <label
              key={name}
              className={`grid min-w-0 gap-1 text-sm font-semibold ${fullWidth ? "sm:col-span-2" : ""}`}
            >
              {label}
              {rows ? (
                <textarea {...props} rows={rows} />
              ) : (
                <input
                  {...props}
                  readOnly={name === "slug" && Boolean(itinerary)}
                  aria-invalid={name === "slug" && slugError ? true : undefined}
                  aria-describedby={
                    name === "slug" && slugError ? "slug-error" : undefined
                  }
                  onBlur={
                    name === "slug" && !itinerary
                      ? ({ target }) => {
                          const formatted = formatDestinationSlug(target.value);
                          if (formatted !== target.value)
                            setValues((previous) => ({
                              ...previous,
                              slug: formatted,
                            }));
                        }
                      : undefined
                  }
                />
              )}
              {name === "slug" && itinerary && (
                <span className="text-xs font-normal text-muted">
                  The slug is fixed to keep existing tour links working.
                </span>
              )}
              {name === "slug" && slugError && (
                <span
                  id="slug-error"
                  role="alert"
                  className="text-sm text-maroon"
                >
                  {slugError}
                </span>
              )}
            </label>
          );
        })}
      </div>
      <label className="grid gap-1 text-sm font-semibold">
        Category
        <select
          name="categories"
          required
          value={values.categories ?? ""}
          onChange={update}
          className="rounded-lg border border-line bg-surface p-3"
        >
          <option value="">Select a category</option>
          {itineraryCategories.map((key) => (
            <option key={key} value={key}>
              {key}
            </option>
          ))}
        </select>
      </label>
      <GalleryFields photos={itinerary?.image ?? []} title={itinerary?.title ?? ""} />
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input
          type="checkbox"
          name="published"
          checked={values.published ?? false}
          onChange={update}
        />{" "}
        Published
      </label>
    </>
  );
}

export function ItineraryEditor({ itinerary }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = readContentListFilters({ q: searchParams.get("q"), status: searchParams.get("status") });
  const listHref = contentListHref("/admin/itineraries", filters);
  const [revision] = useState(itinerary?.revision);
  const [state, action, pending] = useActionState(
    async (_previous, formData) => {
      const result = await saveItinerary(
        itinerary ? "edit" : "add",
        itinerary?.id ?? null,
        formData,
        revision,
      );
      if (result.saved) router.replace(contentListHref("/admin/itineraries", filters, true));
      return result;
    },
    {},
  );

  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link
          href={listHref}
          className="font-semibold text-teal hover:underline"
        >
          Itineraries
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span aria-current="page">{itinerary ? "Edit" : "Add"}</span>
      </nav>
      <h1 className="mt-3 text-4xl sm:text-5xl">
        {itinerary ? "Edit itinerary" : "Add itinerary"}
      </h1>
      <form
        action={action}
        onReset={(event) => event.preventDefault()}
        className="panel mt-6 grid w-full gap-5 p-5 sm:p-8"
      >
        <ItineraryFields
          itinerary={itinerary}
          slugError={state.field === "slug" ? state.error : undefined}
        />
        {state.error && !state.field && (
          <p role="alert" className="text-sm text-maroon">
            {state.error}
          </p>
        )}
        <div className="flex flex-wrap justify-end gap-3">
          <Link
            href={listHref}
            className="inline-flex items-center rounded-xl border border-line px-4 py-2 text-sm font-semibold hover:bg-paper"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={pending || state.saved}
            className="button text-sm disabled:opacity-60"
          >
            <FiSave aria-hidden="true" size={16} />
            {pending ? "Saving…" : state.saved ? "Saved" : "Save itinerary"}
          </button>
        </div>
      </form>
    </>
  );
}
