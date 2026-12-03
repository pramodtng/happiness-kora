"use client";

import { useActionState, useState } from "react";
import { FiCheck } from "react-icons/fi";
import { updateEnquiryStatus } from "./actions";
import { enquiryStatuses } from "./statuses";

export function EnquiryStatusForm({ id, status, name }) {
  const [selected, setSelected] = useState(status);
  const [state, action, pending] = useActionState(
    updateEnquiryStatus.bind(null, id, status),
    {},
  );

  return (
    <form action={action} className="grid gap-1.5">
      <div className="flex items-center gap-1.5">
        <select
          name="status"
          aria-label={`Enquiry status for ${name}`}
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          disabled={pending}
          className="min-h-11 rounded-lg border border-line bg-surface px-2 text-sm"
        >
          {Object.entries(enquiryStatuses).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={pending || selected === status}
          aria-label={`Save status for ${name}`}
          title="Save status"
          className="admin-table-action border border-line text-teal hover:bg-teal/10 disabled:opacity-40"
        >
          <FiCheck aria-hidden="true" size={18} />
        </button>
      </div>
      {pending && (
        <p role="status" className="text-xs text-muted">
          Saving…
        </p>
      )}
      {state.error && (
        <p role="alert" className="max-w-44 text-xs text-maroon">
          {state.error}
        </p>
      )}
    </form>
  );
}
