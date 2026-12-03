import { AdminLoadError } from "../AdminLoadError";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getStaffClient } from "@/lib/supabase/staff";

import { EnquiryStatusForm } from "./EnquiryStatusForm";
import { enquiryStatuses } from "./statuses";

export const metadata = { title: "Travel enquiries" };

const pageSize = 25;
const filters = { all: "All", open: "Open", ...enquiryStatuses };

function inboxHref(status, page = 1) {
  const params = new URLSearchParams();
  if (status !== "all") params.set("status", status);
  if (page > 1) params.set("page", String(page));
  return params.size ? `/admin/enquiries?${params}` : "/admin/enquiries";
}
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Thimphu",
});

export default async function EnquiriesPage({ searchParams }) {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const { page: requestedPage, status: requestedStatus } = await searchParams;
  const status =
    typeof requestedStatus === "string" &&
    Object.hasOwn(filters, requestedStatus)
      ? requestedStatus
      : "all";
  const page =
    typeof requestedPage === "string" && /^[1-9]\d{0,7}$/.test(requestedPage)
      ? Number(requestedPage)
      : 1;
  const offset = (page - 1) * pageSize;
  const query = supabase
    .from("travel_enquiries")
    .select(
      "id,name,email,tour,nights,adults,children_count,message,created_at,status",
    )
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(offset, offset + pageSize);
  if (status === "open") query.in("status", ["new", "in_progress"]);
  else if (status !== "all") query.eq("status", status);
  const { data, error } = await query;
  if (error) console.error("Admin enquiries load failed", { code: error.code });
  const enquiries = data?.slice(0, pageSize) ?? [];
  const hasNextPage = data?.length > pageSize;

  return (
    <>
      <h1 id="enquiries-heading" className="text-4xl sm:text-5xl">
        Travel enquiries
      </h1>
      <nav
        aria-label="Filter enquiries by status"
        className="mt-5 flex flex-wrap gap-2"
      >
        {Object.entries(filters).map(([value, label]) => (
          <Link
            key={value}
            href={inboxHref(value)}
            aria-current={status === value ? "page" : undefined}
            className="rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold text-muted hover:text-ink aria-[current=page]:border-teal/30 aria-[current=page]:bg-teal/10 aria-[current=page]:text-teal"
          >
            {label}
          </Link>
        ))}
      </nav>
      {error ? (
        <AdminLoadError message="Travel enquiries could not be loaded." />
      ) : (
        <div
          className="admin-table-frame"
          role="region"
          aria-labelledby="enquiries-heading"
          tabIndex={0}
        >
          <table className="admin-table min-w-232">
            <thead>
              <tr>
                <th scope="col">Traveller</th>
                <th scope="col">Requested tour</th>
                <th scope="col">Trip size</th>
                <th scope="col">Submitted</th>
                <th scope="col">Message</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-muted">
                    {page === 1 && status !== "all"
                      ? "No enquiries match this filter."
                      : "No enquiries on this page."}
                  </td>
                </tr>
              )}
              {enquiries.map((enquiry) => (
                <tr key={enquiry.id} data-record className="align-top">
                  <th
                    scope="row"
                    className="max-w-60 font-semibold wrap-anywhere"
                  >
                    {enquiry.name}
                    <span className="mt-1 block font-normal text-muted">
                      {enquiry.email}
                    </span>
                  </th>
                  <td className="max-w-56 wrap-anywhere">
                    {enquiry.tour || "Help me choose a tour"}
                  </td>
                  <td>
                    <span className="whitespace-nowrap">
                      {enquiry.nights} nights
                    </span>
                    <span className="mt-1 block text-muted">
                      {enquiry.adults} adults, {enquiry.children_count} children
                    </span>
                  </td>
                  <td className="whitespace-nowrap">
                    <time dateTime={enquiry.created_at}>
                      {dateFormat.format(new Date(enquiry.created_at))}
                    </time>
                  </td>
                  <td>
                    {enquiry.message ? (
                      <details>
                        <summary className="cursor-pointer font-semibold whitespace-nowrap text-teal">
                          View message
                        </summary>
                        <p className="mt-2 max-w-80 wrap-anywhere whitespace-pre-wrap text-muted">
                          {enquiry.message}
                        </p>
                      </details>
                    ) : (
                      <span className="text-muted">No message</span>
                    )}
                  </td>
                  <td>
                    <EnquiryStatusForm
                      key={enquiry.status}
                      id={enquiry.id}
                      status={enquiry.status}
                      name={enquiry.name}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {(page > 1 || hasNextPage) && (
        <nav
          aria-label="Enquiry pages"
          className="mt-5 flex items-center gap-4 text-sm"
        >
          {page > 1 && (
            <Link
              className="inline-flex items-center gap-1 font-semibold text-teal"
              href={inboxHref(status, page - 1)}
            >
              <FiChevronLeft aria-hidden="true" size={16} /> Previous
            </Link>
          )}
          <span className="text-muted">Page {page}</span>
          {hasNextPage && (
            <Link
              className="inline-flex items-center gap-1 font-semibold text-teal"
              href={inboxHref(status, page + 1)}
            >
              Next <FiChevronRight aria-hidden="true" size={16} />
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
