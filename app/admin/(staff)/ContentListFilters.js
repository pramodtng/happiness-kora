import Form from "next/form";
import Link from "next/link";
import { FiSearch } from "react-icons/fi";

export function ContentListFilters({ href, search, publication }) {
  return (
    <Form action={href} className="mt-5 flex flex-wrap items-end gap-3" role="search" aria-label="Filter content">
      <label className="grid min-w-0 flex-1 gap-1 text-sm font-semibold sm:max-w-xs">
        Search
        <input name="q" type="search" defaultValue={search} maxLength={100} className="min-h-11 min-w-0 rounded-lg border border-line bg-surface px-3" />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Status
        <select name="status" defaultValue={publication} className="min-h-11 rounded-lg border border-line bg-surface px-3">
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </label>
      <button type="submit" className="button text-sm"><FiSearch aria-hidden="true" size={16} /> Apply filters</button>
      {(search || publication) && <Link href={href} className="inline-flex min-h-11 items-center text-sm font-semibold text-teal hover:underline">Clear filters</Link>}
    </Form>
  );
}
