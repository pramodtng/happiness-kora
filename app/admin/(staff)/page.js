import { FiArrowRight } from "react-icons/fi";
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { getStaffClient } from "@/lib/supabase/staff";

const content = [
  { table: "slides", label: "Landing slides", href: "/admin/slides" },
  { table: "destinations", label: "Destinations", href: "/admin/destinations" },
  { table: "itineraries", label: "Itineraries", href: "/admin/itineraries" },
  { table: "faqs", label: "FAQs", href: "/admin/faqs" },
];

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Thimphu",
});

async function DashboardOverview() {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const [counts, enquiries, newEnquiries] = await Promise.all([
    Promise.all(
      content.map(({ table }) =>
        supabase
          .from(table)
          .select("id", { count: "exact", head: true })
          .eq("published", true),
      ),
    ),
    supabase
      .from("travel_enquiries")
      .select("id,name,nights,created_at")
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(5),
    supabase.from("travel_enquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
  ]);

  return (
    <div className="mt-8 grid gap-10">
      <section aria-labelledby="published-content-heading">
        <h2 id="published-content-heading" className="mb-4 text-3xl">
          Published content
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {content.map(({ table, label, href }, index) => {
            const { count, error } = counts[index];
            return (
              <li key={table}>
                <Link
                  href={href}
                  className="panel group block h-full p-5 transition-colors hover:border-maroon/40"
                >
                  <span className="flex items-start justify-between gap-3 text-sm font-semibold text-muted">
                    {label}
                    <FiArrowRight
                      aria-hidden="true"
                      size={16}
                      className="shrink-0 text-teal group-hover:text-maroon"
                    />
                  </span>
                  <span className="mt-3 block text-2xl font-semibold tabular-nums text-ink">
                    {error || count === null ? "Unavailable" : count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="recent-enquiries-heading">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
          <h2 id="recent-enquiries-heading" className="text-3xl">
            Recent enquiries
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            {!newEnquiries.error && newEnquiries.count !== null && (
              <Link href="/admin/enquiries?status=new" className="rounded-full border border-teal/20 bg-teal/10 px-3 py-1 text-sm font-semibold text-teal hover:underline">
                {newEnquiries.count} new {newEnquiries.count === 1 ? "enquiry" : "enquiries"}
              </Link>
            )}
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal underline-offset-4 hover:underline"
            >
              Open inbox <FiArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
        <div className="panel">
          {enquiries.error ? (
            <p role="alert" className="p-5 text-sm text-maroon">
              Recent enquiries could not be loaded.
            </p>
          ) : enquiries.data.length ? (
            <ul className="divide-y divide-line">
              {enquiries.data.map(
                ({ id, name, nights, created_at: createdAt }) => (
                  <li
                    key={id}
                    className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 px-5 py-4 text-sm"
                  >
                    <span className="font-semibold wrap-anywhere text-ink">
                      {name}
                    </span>
                    <span className="flex flex-wrap gap-x-4 text-muted">
                      <span>{nights} nights</span>
                      <time dateTime={createdAt}>
                        {dateFormat.format(new Date(createdAt))}
                      </time>
                    </span>
                  </li>
                ),
              )}
            </ul>
          ) : (
            <p className="p-5 text-sm text-muted">No travel enquiries yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <>
      <h1 className="text-4xl sm:text-5xl">Dashboard</h1>
      <Suspense
        fallback={
          <div className="panel mt-8 grid min-h-56 place-items-center p-6">
            <LoadingIndicator label="Loading dashboard…" />
          </div>
        }
      >
        <DashboardOverview />
      </Suspense>
    </>
  );
}
