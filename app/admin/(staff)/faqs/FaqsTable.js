"use client";

import { FiPlus } from "react-icons/fi";
import { useRef, useState } from "react";
import { ContentDialog } from "../ContentDialog";
import { TableActionIcon } from "../TableActionIcon";
import { saveFaq } from "./actions";

function FaqFields({ faq }) {
  const [question, setQuestion] = useState(faq?.question ?? "");
  const [answer, setAnswer] = useState(faq?.answer ?? "");
  const [published, setPublished] = useState(faq?.published ?? false);

  return (
    <>
      <label className="grid gap-1 text-sm font-semibold">
        Question
        <input
          name="question"
          required
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className="rounded-lg border border-line bg-surface p-3"
        />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Answer
        <textarea
          name="answer"
          required
          rows={6}
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          className="rounded-lg border border-line bg-surface p-3"
        />
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input
          type="checkbox"
          name="published"
          checked={published}
          onChange={(event) => setPublished(event.target.checked)}
        />{" "}
        Published
      </label>
    </>
  );
}

export function FaqsTable({ faqs }) {
  const [dialog, setDialog] = useState(null);
  const [status, setStatus] = useState("");
  const addButton = useRef(null);

  function openDialog(mode, faq) {
    setStatus("");
    setDialog({ mode, faq });
  }

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 id="faqs-heading" className="text-4xl sm:text-5xl">
          FAQs
        </h1>
        <button
          ref={addButton}
          type="button"
          className="button text-sm"
          onClick={() => openDialog("add")}
        >
          <FiPlus aria-hidden="true" size={16} />
          Add FAQ
        </button>
      </div>
      <p
        role="status"
        className={status ? "mt-3 text-sm text-teal" : "sr-only"}
      >
        {status}
      </p>
      <div
        className="admin-table-frame"
        role="region"
        aria-labelledby="faqs-heading"
        tabIndex={0}
      >
        <table className="admin-table min-w-md">
          <thead>
            <tr>
              <th scope="col">Question</th>
              <th scope="col">Status</th>
              <th scope="col" className="text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {faqs.length === 0 && (
              <tr>
                <td colSpan={3} className="py-10 text-center text-muted">
                  No FAQs yet.
                </td>
              </tr>
            )}
            {faqs.map((faq) => (
              <tr key={faq.id} data-record>
                <th scope="row" className="w-full font-semibold wrap-anywhere">
                  {faq.question}
                </th>
                <td>
                  <span
                    className="admin-table-status"
                    data-published={faq.published}
                  >
                    {faq.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      className="admin-table-action"
                      data-action="edit"
                      title="Edit"
                      aria-label={`Edit ${faq.question}`}
                      onClick={() => openDialog("edit", faq)}
                    >
                      <TableActionIcon action="edit" />
                    </button>
                    <button
                      type="button"
                      className="admin-table-action"
                      data-action="delete"
                      title="Delete"
                      aria-label={`Delete ${faq.question}`}
                      onClick={() => openDialog("delete", faq)}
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
          title={
            { add: "Add FAQ", edit: "Edit FAQ", delete: "Delete FAQ" }[
              dialog.mode
            ]
          }
          deleting={dialog.mode === "delete"}
          submit={(formData) =>
            saveFaq(dialog.mode, dialog.faq?.id ?? null, formData)
          }
          onClose={() => setDialog(null)}
          onSuccess={() => {
            setStatus(dialog.mode === "delete" ? "FAQ deleted." : "FAQ saved.");
            if (dialog.mode === "delete") addButton.current?.focus();
          }}
        >
          {dialog.mode === "delete" ? (
            <p className="wrap-anywhere text-muted">
              Permanently delete “{dialog.faq.question}”?
            </p>
          ) : (
            <FaqFields faq={dialog.faq} />
          )}
        </ContentDialog>
      )}
    </>
  );
}
