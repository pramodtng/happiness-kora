import { filterContentList } from "../content-list-query.mjs";
import { AdminLoadError } from "../AdminLoadError";
import { redirect } from "next/navigation";
import { getStaffClient } from "@/lib/supabase/staff";
import { ItinerariesTable } from "./ItinerariesTable";

export const metadata = { title: "Itineraries" };

export default async function AdminItinerariesPage({ searchParams }) {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const params = await searchParams;
  const query = supabase.from("itineraries")
    .select("id,title,slug,image,published")
    .order("created_at").order("id");
  const filters = filterContentList(query, "title", params);
  const { data, error } = await query;

  if (error) console.error("Admin itineraries load failed", { code: error.code });
  return error ? (
    <>
      <h1 className="text-4xl sm:text-5xl">Itineraries</h1>
      <AdminLoadError message="Itineraries could not be loaded." />
    </>
  ) : <ItinerariesTable itineraries={data.map(({ image, ...itinerary }) => ({ ...itinerary, photoCount: image.length }))} filters={filters} saved={params.saved === "1"} />;
}
