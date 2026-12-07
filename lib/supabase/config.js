export const supabaseUrl = process.env.SUPABASE_URL;
export const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;
export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export function isStaff(user) {
  return user?.app_metadata?.role === "staff";
}

export function canManageUsers(user) {
  return isStaff(user) && user.app_metadata.manage_users === true;
}
