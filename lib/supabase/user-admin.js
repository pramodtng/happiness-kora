import "server-only";

import { createClient } from "@supabase/supabase-js";
import { canManageUsers, supabaseUrl } from "@/lib/supabase/config";
import { getStaffClient } from "@/lib/supabase/staff";

export async function getUserAdmin() {
  const { user } = await getStaffClient();
  if (!canManageUsers(user)) return { error: "User management access is required." };

  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !secret) return { error: "User management is unavailable. Check the server configuration." };

  const { auth } = createClient(supabaseUrl, secret, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return { admin: auth.admin, actorId: user.id };
}
