"use client";

import { FiSave } from "react-icons/fi";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { formatDestinationSlug } from "@/utils/destination-slug.mjs";
import { destinationKeys } from "@/utils/destinations.mjs";
import { saveDestination } from "./actions";
import {
  contentListHref,
  readContentListFilters,
} from "../content-list-query.mjs";
import { GalleryFields } from "../GalleryFields";

const fields = [
  ["name", "Name"],
  ["slug", "Slug"],
  ["label", "Short label"],
  ["description", "Description", 4],
  ["highlights", "Highlights (one per line)", 4],
  ["best_time", "Best time to visit"],
  ["elevation", "Elevation"],
];

function DestinationFields({ destination, slugError }) {
  const [values, setValues] = useState(destination ?? {});
  const slug = values.slug ?? formatDestinationSlug(values.name ?? "");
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
            required: name !== "elevation",
            value: name === "slug" ? slug : (values[name] ?? ""),
            onChange: update,
            className: "min-w-0 rounded-lg border border-line bg-surface p-3",
          };
          const fullWidth = Boolean(rows) || name === "label";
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
                  aria-invalid={name === "slug" && slugError ? true : undefined}
                  aria-describedby={
                    name === "slug" && slugError ? "slug-error" : undefined
                  }
                  onBlur={
                    name === "slug"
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
        Destination key
        <select
          name="image_key"
          value={values.image_key ?? ""}
          onChange={update}
          className="rounded-lg border border-line bg-surface p-3"
        >
          <option value="">Select a destination key</option>
          {destinationKeys.map((key) => (
            <option key={key} value={key}>
              {key}
            </option>
          ))}
        </select>
      </label>
      <GalleryFields
        photos={destination?.cover ?? []}
        title={destination?.name ?? ""}
      />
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

export function DestinationEditor({ destination }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = readContentListFilters({
    q: searchParams.get("q"),
    status: searchParams.get("status"),
  });
  const listHref = contentListHref("/admin/destinations", filters);
  const [revision] = useState(destination?.revision);
  const [state, action, pending] = useActionState(
    async (_previous, formData) => {
      const result = await saveDestination(
        destination ? "edit" : "add",
        destination?.id ?? null,
        formData,
        revision,
      );
      if (result.saved)
        router.replace(contentListHref("/admin/destinations", filters, true));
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
          Destinations
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span aria-current="page">{destination ? "Edit" : "Add"}</span>
      </nav>
      <h1 className="mt-3 text-4xl sm:text-5xl">
        {destination ? "Edit destination" : "Add destination"}
      </h1>
      <form
        action={action}
        onReset={(event) => event.preventDefault()}
        className="panel mt-6 grid w-full gap-5 p-5 sm:p-8"
      >
        <DestinationFields
          destination={destination}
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
            {pending ? "Saving…" : state.saved ? "Saved" : "Save destination"}
          </button>
        </div>
      </form>
    </>
  );
}
