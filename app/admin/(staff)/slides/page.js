import { AdminLoadError } from "../AdminLoadError";
import { redirect } from "next/navigation";
import { getStaffClient } from "@/lib/supabase/staff";
import { SlidesTable } from "./SlidesTable";

export const metadata = { title: "Landing slider" };

export default async function SlidesPage() {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const { data: slides, error } = await supabase
    .from("slides")
    .select("id, image_url, caption, position, published")
    .order("position")
    .order("created_at")
    .order("id");

  if (error) console.error("Admin slides load failed", { code: error.code });
  if (error) {
    return (
      <>
        <h1 className="text-4xl sm:text-5xl">Landing slider</h1>
        <AdminLoadError message="Slides could not be loaded." />
      </>
    );
  }

  return <SlidesTable slides={slides} />;
}
