"use client";

import { FiCheck, FiTrash2 } from "react-icons/fi";
import { useActionState, useEffect, useRef } from "react";

export function ContentDialog({
  title,
  deleting,
  submit,
  onClose,
  onSuccess,
  children,
}) {
  const dialog = useRef(null);
  const [state, action, pending] = useActionState(
    async (_previous, formData) => {
      const result = await submit(formData);
      if (result.saved || result.deleted) {
        dialog.current?.close();
        onSuccess();
      }
      return result;
    },
    {},
  );

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="content-dialog-title"
      onClose={onClose}
      onCancel={(event) => {
        if (pending) event.preventDefault();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-6 text-ink shadow-xl backdrop:bg-ink/55 sm:p-8"
    >
      <h2 id="content-dialog-title" className="mb-5 text-3xl">
        {title}
      </h2>
      {/* Keep file selections on validation errors. Successful saves close the dialog. */}
      <form
        action={action}
        onReset={(event) => event.preventDefault()}
        className="grid gap-4"
      >
        {children}
        {state.error && (
          <p role="alert" className="text-sm text-maroon">
            {state.error}
          </p>
        )}
        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <button
            type="button"
            autoFocus={deleting}
            disabled={pending}
            onClick={() => dialog.current.close()}
            className="rounded-xl border border-line px-4 py-2 text-sm font-semibold hover:bg-paper"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending}
            className="button text-sm disabled:opacity-60"
          >
            {deleting ? (
              <FiTrash2 aria-hidden="true" size={16} />
            ) : (
              <FiCheck aria-hidden="true" size={16} />
            )}
            {deleting
              ? pending
                ? "Deleting…"
                : title
              : pending
                ? "Saving…"
                : "Save changes"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
