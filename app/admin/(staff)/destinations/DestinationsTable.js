"use client";

import { FiPlus } from "react-icons/fi";
import Link from "next/link";
import { useRef, useState } from "react";
import { contentListHref } from "../content-list-query.mjs";
import { ContentListFilters } from "../ContentListFilters";
import { ContentDialog } from "../ContentDialog";
import { TableActionIcon } from "../TableActionIcon";
import { saveDestination } from "./actions";

export function DestinationsTable({ destinations, saved, filters }) {
  const [dialog, setDialog] = useState(null);
  const [status, setStatus] = useState(saved ? "Destination saved." : "");
  const addButton = useRef(null);
  const confirmDelete = (destination) => {
    setStatus("");
    setDialog(destination);
  };

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 id="destinations-heading" className="text-4xl sm:text-5xl">
          Destinations
        </h1>
        <Link
          ref={addButton}
          href={contentListHref("/admin/destinations/new", filters)}
          className="button text-sm"
        >
          <FiPlus aria-hidden="true" size={16} />
          Add destination
        </Link>
      </div>
      <ContentListFilters
        key={JSON.stringify(filters)}
        href="/admin/destinations"
        {...filters}
      />
      <p
        role="status"
        className={status ? "mt-3 text-sm text-teal" : "sr-only"}
      >
        {status}
      </p>
      <div
        className="admin-table-frame"
        role="region"
        aria-labelledby="destinations-heading"
        tabIndex={0}
      >
        <table className="admin-table min-w-lg">
          <thead>
            <tr>
              {["Destination", "Photos", "Status", "Actions"].map((heading) => (
                <th key={heading} scope="col" className="last:text-right">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {destinations.length === 0 && (
              <tr>
                <td colSpan={4} className="py-10 text-center text-muted">
                  {filters.search || filters.publication
                    ? "No destinations match these filters."
                    : "No destinations yet."}
                </td>
              </tr>
            )}
            {destinations.map((destination) => (
              <tr key={destination.id} data-record>
                <th scope="row" className="font-semibold wrap-anywhere">
                  {destination.name}
                  <span className="block font-normal text-muted">
                    {destination.slug}
                  </span>
                </th>
                <td>{destination.photoCount}</td>
                <td>
                  <span
                    className="admin-table-status"
                    data-published={destination.published}
                  >
                    {destination.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td>
                  <div className="flex justify-end gap-2">
                    <Link
                      href={contentListHref(
                        `/admin/destinations/${destination.id}/edit`,
                        filters,
                      )}
                      className="admin-table-action"
                      data-action="edit"
                      title="Edit"
                      aria-label={`Edit ${destination.name}`}
                    >
                      <TableActionIcon action="edit" />
                    </Link>
                    <button
                      type="button"
                      className="admin-table-action"
                      data-action="delete"
                      title="Delete"
                      aria-label={`Delete ${destination.name}`}
                      onClick={() => confirmDelete(destination)}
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
          title="Delete destination"
          deleting
          submit={() => saveDestination("delete", dialog.id)}
          onClose={() => setDialog(null)}
          onSuccess={() => {
            setStatus("Destination deleted.");
            addButton.current?.focus();
          }}
        >
          <p className="wrap-anywhere text-muted">
            Permanently delete “{dialog.name}”?
          </p>
        </ContentDialog>
      )}
    </>
  );
}
