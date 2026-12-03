"use client";

import { FiPlus } from "react-icons/fi";
import Link from "next/link";
import { useRef, useState } from "react";
import { contentListHref } from "../content-list-query.mjs";
import { ContentListFilters } from "../ContentListFilters";
import { ContentDialog } from "../ContentDialog";
import { TableActionIcon } from "../TableActionIcon";
import { saveItinerary } from "./actions";

export function ItinerariesTable({ itineraries, saved, filters }) {
  const [dialog, setDialog] = useState(null);
  const [status, setStatus] = useState(saved ? "Itinerary saved." : "");
  const addButton = useRef(null);
  const confirmDelete = (itinerary) => {
    setStatus("");
    setDialog(itinerary);
  };

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 id="itineraries-heading" className="text-4xl sm:text-5xl">
          Itineraries
        </h1>
        <Link
          ref={addButton}
          href={contentListHref("/admin/itineraries/new", filters)}
          className="button text-sm"
        >
          <FiPlus aria-hidden="true" size={16} />
          Add itinerary
        </Link>
      </div>
      <ContentListFilters key={JSON.stringify(filters)} href="/admin/itineraries" {...filters} />
      <p
        role="status"
        className={status ? "mt-3 text-sm text-teal" : "sr-only"}
      >
        {status}
      </p>
      <div
        className="admin-table-frame"
        role="region"
        aria-labelledby="itineraries-heading"
        tabIndex={0}
      >
        <table className="admin-table min-w-lg">
          <thead>
            <tr>
              {["Itinerary", "Photos", "Status", "Actions"].map((heading) => (
                <th key={heading} scope="col" className="last:text-right">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {itineraries.length === 0 && (
              <tr>
                <td colSpan={4} className="py-10 text-center text-muted">
                  {filters.search || filters.publication ? "No itineraries match these filters." : "No itineraries yet."}
                </td>
              </tr>
            )}
            {itineraries.map((itinerary) => (
              <tr key={itinerary.id} data-record>
                <th scope="row" className="font-semibold wrap-anywhere">
                  {itinerary.title}
                  <span className="block font-normal text-muted">
                    {itinerary.slug}
                  </span>
                </th>
                <td>{itinerary.photoCount}</td>
                <td>
                  <span
                    className="admin-table-status"
                    data-published={itinerary.published}
                  >
                    {itinerary.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td>
                  <div className="flex justify-end gap-2">
                    <Link
                      href={contentListHref(`/admin/itineraries/${itinerary.id}/edit`, filters)}
                      className="admin-table-action"
                      data-action="edit"
                      title="Edit"
                      aria-label={`Edit ${itinerary.title}`}
                    >
                      <TableActionIcon action="edit" />
                    </Link>
                    <button
                      type="button"
                      className="admin-table-action"
                      data-action="delete"
                      title="Delete"
                      aria-label={`Delete ${itinerary.title}`}
                      onClick={() => confirmDelete(itinerary)}
                    >
                      <TableActionIcon action="delete" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {dialog && (
        <ContentDialog
          title="Delete itinerary"
          deleting
          submit={() => saveItinerary("delete", dialog.id)}
          onClose={() => setDialog(null)}
          onSuccess={() => {
            setStatus("Itinerary deleted.");
            addButton.current?.focus();
          }}
        >
          <p className="wrap-anywhere text-muted">
            Permanently delete “{dialog.title}”?
          </p>
        </ContentDialog>
      )}
    </>
  );
}
