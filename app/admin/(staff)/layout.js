import { FiLogOut } from "react-icons/fi";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { BrandMark } from "@/components/layout/Brand";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { getStaffClient } from "@/lib/supabase/staff";
import { canManageUsers } from "@/lib/supabase/config";
import { signOut } from "../actions";
import { StaffNav } from "./StaffNav";

async function StaffShell({ children }) {
  const { user } = await getStaffClient();
  if (!user) redirect("/admin/login");

  return (
    <div className="min-h-dvh bg-paper lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="border-b border-line bg-surface px-5 py-4 lg:sticky lg:top-0 lg:min-h-dvh lg:self-start lg:border-r lg:border-b-0 lg:p-6">
        <div className="flex items-center gap-3">
          <BrandMark />
          <div>
            <p className="font-semibold text-ink">Happiness Kora</p>
            <p className="text-sm text-muted">Staff portal</p>
          </div>
        </div>
        <StaffNav showUserSettings={canManageUsers(user)} />
      </aside>
      <div className="min-w-0">
        <header
          aria-label="Staff account"
          className="flex items-center justify-between gap-4 border-b border-line bg-surface px-5 py-3 sm:px-8"
        >
          <p className="min-w-0 wrap-anywhere text-sm text-muted">
            {user.email}
          </p>
          <form action={signOut} className="shrink-0">
            <button className="button text-sm" type="submit">
              <FiLogOut aria-hidden="true" size={16} />
              Sign out
            </button>
          </form>
        </header>
        <div className="px-5 py-8 sm:px-8 sm:py-12">{children}</div>
      </div>
    </div>
  );
}

export default function StaffLayout({ children }) {
  return (
    <Suspense fallback={<LoadingIndicator label="Checking staff access…" />}>
      <StaffShell>{children}</StaffShell>
    </Suspense>
  );
}
