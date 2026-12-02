import { cache } from "react";
import { isStaff } from "./config";
import { createSupabaseClient } from "./server";

export const getStaffClient = cache(async () => {
  const supabase = await createSupabaseClient();
  if (!supabase) return { error: "Staff access is unavailable." };

  const { data, error } = await supabase.auth.getUser();
  if (error || !isStaff(data.user)) return { error: "Staff access is required." };

  const { data: session, error: claimsError } = await supabase.auth.getClaims();
  if (claimsError || session?.claims.aal !== "aal2") {
    return { error: "Verify your authenticator code to continue." };
  }

  return { supabase, user: data.user };
});
