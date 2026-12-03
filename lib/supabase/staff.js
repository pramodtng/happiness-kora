import { cache } from "react";
import { verifyStaffSession } from "./verify-staff-session.mjs";
import { createSupabaseClient } from "./server";

export const getStaffClient = cache(async () => {
  const supabase = await createSupabaseClient();
  if (!supabase) return { error: "Staff access is unavailable." };

  const result = await verifyStaffSession(supabase.auth);
  if (result.error) return result;
  return { supabase, user: result.user };
});
