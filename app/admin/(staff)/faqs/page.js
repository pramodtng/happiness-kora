import { AdminLoadError } from "../AdminLoadError";
import { redirect } from "next/navigation";
import { getStaffClient } from "@/lib/supabase/staff";
import { FaqsTable } from "./FaqsTable";

export const metadata = { title: "FAQs" };

export default async function FaqsPage() {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const { data: faqs, error } = await supabase.from("faqs")
    .select("id, question, answer, published")
    .order("created_at")
    .order("id");

  if (error) console.error("Admin faqs load failed", { code: error.code });
  return error ? (
    <>
      <h1 className="text-4xl sm:text-5xl">FAQs</h1>
      <AdminLoadError message="FAQs could not be loaded." />
    </>
  ) : <FaqsTable faqs={faqs} />;
}
