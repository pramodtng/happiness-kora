"use client";

import { FiRefreshCw } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function AdminLoadError({ message }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="panel mt-5 flex flex-wrap items-center justify-between gap-3 p-5">
      <p role="alert" className="text-sm text-maroon">
        {message}
      </p>
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => router.refresh())}
        className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-teal hover:bg-paper disabled:opacity-60"
      >
        <FiRefreshCw aria-hidden="true" size={16} />
        {pending ? "Retrying…" : "Try again"}
      </button>
    </div>
  );
}
