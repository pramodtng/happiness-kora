import { UserSettingsTable } from "./UserSettingsTable";
import { isStaff, canManageUsers } from "@/lib/supabase/config";
import { getUserAdmin } from "@/lib/supabase/user-admin";
import { AdminLoadError } from "../AdminLoadError";

export async function UsersTable() {
  const { admin, actorId, error } = await getUserAdmin();
  if (error) return <AdminLoadError message={error} />;

  const users = [];
  const perPage = 100;
  try {
    for (let page = 1; ; page += 1) {
      const result = await admin.listUsers({ page, perPage });
      if (result.error) throw result.error;
      users.push(...result.data.users);
      if (result.data.users.length < perPage) break;
    }
  } catch {
    return <AdminLoadError message="Users could not be loaded." />;
  }

  return <UserSettingsTable users={users.map((user) => ({
    id: user.id,
    email: user.email ?? "",
    protectedAccount: user.id === actorId || user.app_metadata?.manage_users === true,
    access: canManageUsers(user) ? "User manager" : isStaff(user) ? "Staff" : "No staff access",
  }))} />;
}
