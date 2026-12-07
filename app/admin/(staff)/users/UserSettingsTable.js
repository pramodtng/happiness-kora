"use client";

import { useRef, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { ContentDialog } from "../ContentDialog";
import { TableActionIcon } from "../TableActionIcon";
import { createUser, deleteUser, updateUser } from "./actions";

const inputClass = "min-h-11 w-full rounded-lg border border-line bg-surface px-3";

export function UserSettingsTable({ users }) {
  const [dialog, setDialog] = useState(null);
  const [status, setStatus] = useState("");
  const addButton = useRef(null);

  function openDialog(value) {
    setStatus("");
    setDialog(value);
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="existing-users" className="text-2xl">Existing users</h2>
        <button ref={addButton} type="button" className="button text-sm" onClick={() => openDialog({})}>
          <FiPlus aria-hidden="true" size={16} /> Add user
        </button>
      </div>
      <p role="status" className={status ? "mt-3 text-sm text-teal" : "sr-only"}>{status}</p>
      <div className="admin-table-frame" role="region" aria-labelledby="existing-users" tabIndex={0}>
        <table className="admin-table min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col">Email</th>
              <th scope="col">Access</th>
              <th scope="col">User ID</th>
              <th scope="col" className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(({ id, email, access, protectedAccount }) => (
              <tr key={id} data-record>
                <th scope="row" className="font-semibold wrap-anywhere">{email || "No email"}</th>
                <td><span className="admin-table-status" data-published={access !== "No staff access"}>{access}</span></td>
                <td className="font-mono text-xs">{id}</td>
                <td>
                  <div className="flex justify-end gap-2">
                    {["edit", "delete"].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        className="admin-table-action disabled:opacity-40"
                        data-action={mode}
                        disabled={protectedAccount}
                        title={protectedAccount ? "Managed in Supabase" : mode === "edit" ? "Edit user" : "Delete user"}
                        aria-label={`${mode === "edit" ? "Edit" : "Delete"} ${email || id}`}
                        onClick={() => openDialog({ mode, id, email, access })}
                      >
                        <TableActionIcon action={mode} />
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && <tr><td colSpan={4} className="py-10 text-center text-muted">No users found.</td></tr>}
          </tbody>
        </table>
      </div>
      {dialog && (
        <ContentDialog
          title={dialog.mode === "delete" ? "Delete user" : dialog.id ? "Edit user" : "Add user"}
          deleting={dialog.mode === "delete"}
          submit={async (formData) => {
            let result;
            if (dialog.mode === "delete") result = await deleteUser(dialog.id);
            else if (dialog.id) result = await updateUser(dialog.id, formData);
            else result = await createUser(formData);
            if (result.saved || result.deleted) setStatus(result.message);
            return result;
          }}
          onClose={() => setDialog(null)}
          onSuccess={() => {
            setDialog(null);
            addButton.current?.focus();
          }}
        >
          {dialog.mode === "delete" ? (
            <p className="wrap-anywhere text-muted">Permanently delete <strong>{dialog.email || dialog.id}</strong>? They will lose access to their account.</p>
          ) : (
            <>
              <p className="text-sm text-muted">{dialog.id ? "Verify the new email before changing it. Staff must complete MFA at sign-in." : "Verify the recipient’s email before creating their account. Creating an account confirms the email in Supabase."}</p>
              <label className="grid gap-1.5 text-sm font-semibold">
                Email
                <input name="email" type="email" autoComplete="off" maxLength={254} defaultValue={dialog.email} required={!dialog.id || Boolean(dialog.email)} className={inputClass} />
              </label>
              {dialog.id ? (
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input type="checkbox" name="staff" defaultChecked={dialog.access === "Staff"} />
                  Staff portal access
                </label>
              ) : <label className="grid gap-1.5 text-sm font-semibold">
                Password
                <input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={72} required className={inputClass} />
              </label>}
            </>
          )}
        </ContentDialog>
      )}
    </>
  );
}
