"use client";

import { FiPlus } from "react-icons/fi";
import { useRef, useState } from "react";
import { ContentDialog } from "../ContentDialog";
import { TableActionIcon } from "../TableActionIcon";
import { deleteSlide, saveSlide } from "../../actions";
import { SlideForm } from "./SlideForm";

function SlideDialog({ mode, slide, onClose, onSuccess }) {
  const deleting = mode === "delete";
  const title = { add: "Add slide", edit: "Edit slide", delete: "Delete slide" }[mode];

  return (
    <ContentDialog
      title={title}
      deleting={deleting}
      submit={(formData) => deleting ? deleteSlide(slide.id) : saveSlide(slide?.id ?? null, null, formData)}
      onClose={onClose}
      onSuccess={() => onSuccess(deleting ? "Slide deleted." : "Slide saved.", deleting)}
    >
      {deleting ? (
        <p className="wrap-anywhere text-muted">Permanently delete “{slide.caption || "Untitled slide"}” from Supabase?</p>
      ) : <SlideForm slide={slide} />}
    </ContentDialog>
  );
}

export function SlidesTable({ slides }) {
  const [dialog, setDialog] = useState(null);
  const [status, setStatus] = useState("");
  const addButton = useRef(null);

  function openDialog(mode, slide) {
    setStatus("");
    setDialog({ mode, slide });
  }

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 id="slider-heading" className="text-4xl sm:text-5xl">Landing slider</h1>
          <p className="mt-2 text-sm text-muted">Published slides appear on the homepage in display order.</p>
        </div>
        <button ref={addButton} type="button" className="button text-sm" onClick={() => openDialog("add")}>
          <FiPlus aria-hidden="true" size={16} />Add slide
        </button>
      </div>
      <p role="status" className={status ? "mt-3 text-sm text-teal" : "sr-only"}>{status}</p>
      <div className="admin-table-frame" role="region" aria-labelledby="slider-heading" tabIndex={0}>
        <table className="admin-table min-w-[34rem]">
          <thead>
            <tr>
              <th scope="col">Slide</th>
              <th scope="col">Order</th>
              <th scope="col">Status</th>
              <th scope="col" className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slides.length === 0 && (
              <tr><td colSpan={4} className="py-10 text-center text-muted">No slides yet.</td></tr>
            )}
            {slides.map((slide) => (
              <tr key={slide.id} data-record>
                <th scope="row" className="font-semibold">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element -- Existing slides may use any HTTPS image host. */}
                    <img src={slide.image_url} alt="" loading="lazy" referrerPolicy="no-referrer" width={72} height={44} className="h-11 w-[72px] shrink-0 rounded-md bg-paper object-cover" />
                    <span className="wrap-anywhere">{slide.caption || "Untitled slide"}</span>
                  </div>
                </th>
                <td className="tabular-nums">{slide.position}</td>
                <td>
                  <span className="admin-table-status" data-published={slide.published}>
                    {slide.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td>
                  <div className="flex justify-end gap-2">
                    <button type="button" className="admin-table-action" data-action="edit" title="Edit" aria-label={`Edit ${slide.caption || "untitled slide"}`} onClick={() => openDialog("edit", slide)}><TableActionIcon action="edit" /></button>
                    <button type="button" className="admin-table-action" data-action="delete" title="Delete" aria-label={`Delete ${slide.caption || "untitled slide"}`} onClick={() => openDialog("delete", slide)}><TableActionIcon action="delete" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {dialog && <SlideDialog {...dialog} onClose={() => setDialog(null)} onSuccess={(message, deleted) => {
        setStatus(message);
        if (deleted) addButton.current?.focus();
      }} />}
    </>
  );
}
