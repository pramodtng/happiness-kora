import { AdminLoadError } from "../AdminLoadError";
import { redirect } from "next/navigation";
import { getStaffClient } from "@/lib/supabase/staff";
import { DestinationsTable } from "./DestinationsTable";

export const metadata = { title: "Destinations" };

export default async function AdminDestinationsPage({ searchParams }) {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const { data, error } = await supabase.from("destinations")
    .select("id,name,slug,label,description,highlights,best_time,elevation,cover,published")
    .order("created_at").order("id");

  if (error) console.error("Admin destinations load failed", { code: error.code });
  return error ? (
    <>
      <h1 className="text-4xl sm:text-5xl">Destinations</h1>
      <AdminLoadError message="Destinations could not be loaded." />
    </>
  ) : <DestinationsTable destinations={data} saved={(await searchParams).saved === "1"} />;
}
