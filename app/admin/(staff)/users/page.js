import { Suspense } from "react";
import { UsersTable } from "./UsersTable";
import { notFound } from "next/navigation";
import { canManageUsers } from "@/lib/supabase/config";
import { getStaffClient } from "@/lib/supabase/staff";
import { AdminTableLoading } from "../AdminTableLoading";

export const metadata = { title: "User settings" };

async function AuthorizedUserSettings() {
  const { user } = await getStaffClient();
  if (!canManageUsers(user)) notFound();

  return (
    <>
      <h1 className="text-4xl sm:text-5xl">User settings</h1>
      <p className="mt-2 text-muted">Create accounts and grant access to the staff portal.</p>
      <section className="mt-8">
        <UsersTable />
      </section>
    </>
  );
}

export default function UserSettingsPage() {
  return (
    <Suspense fallback={
      <AdminTableLoading
        title="User settings"
        addLabel="Add user"
        columns={["Email", "Access", "User ID", "Actions"]}
        minWidth="min-w-[40rem]"
        label="Loading users…"
      />
    }>
      <AuthorizedUserSettings />
    </Suspense>
  );
}
