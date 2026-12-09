import { filterContentList } from "../content-list-query.mjs";
import { AdminLoadError } from "../AdminLoadError";
import { redirect } from "next/navigation";
import { getStaffClient } from "@/lib/supabase/staff";
import { DestinationsTable } from "./DestinationsTable";

export const metadata = { title: "Destinations" };

export default async function AdminDestinationsPage({ searchParams }) {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const params = await searchParams;
  const query = supabase
    .from("destinations")
    .select("id,name,slug,cover,published")
    .order("created_at")
    .order("id");
  const filters = filterContentList(query, "name", params);
  const { data, error } = await query;

  if (error)
    console.error("Admin destinations load failed", { code: error.code });
  return error ? (
    <>
      <h1 className="text-4xl sm:text-5xl">Destinations</h1>
      <AdminLoadError message="Destinations could not be loaded." />
    </>
  ) : (
    <DestinationsTable
      destinations={data.map(({ cover, ...destination }) => ({
        ...destination,
        photoCount: cover.length,
      }))}
      filters={filters}
      saved={params.saved === "1"}
    />
  );
}
