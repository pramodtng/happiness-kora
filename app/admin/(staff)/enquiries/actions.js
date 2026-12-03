"use server";

import { revalidatePath } from "next/cache";
import { getStaffClient } from "@/lib/supabase/staff";
import { saveEnquiryStatus } from "./save-status.mjs";

export async function updateEnquiryStatus(
  id,
  previousStatus,
  _state,
  formData,
) {
  const { supabase, error: staffError } = await getStaffClient();
  if (staffError) return { error: staffError };

  const result = await saveEnquiryStatus(supabase, id, previousStatus, formData.get("status"));
  if (result.error) return result;

  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { saved: true };
}
