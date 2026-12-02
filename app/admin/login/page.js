import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isStaff } from "@/lib/supabase/config";
import { createSupabaseClient } from "@/lib/supabase/server";
import { AuthenticatorForm } from "./AuthenticatorForm";
import { LoginForm } from "./LoginForm";

async function StaffLogin() {
  const supabase = await createSupabaseClient();
  if (!supabase) return <p className="mt-4 text-muted" role="status">Staff sign-in is unavailable.</p>;

  const { data, error } = await supabase.auth.getUser();
  if (error || !isStaff(data.user)) return <LoginForm />;

  const { data: session, error: claimsError } = await supabase.auth.getClaims();
  if (!claimsError && session?.claims.aal === "aal2") redirect("/admin");

  const verifiedFactors = (data.user.factors ?? []).filter((factor) => factor.status === "verified");
  const factors = verifiedFactors.filter((factor) => factor.factor_type === "totp")
    .map((factor) => ({ id: factor.id, name: factor.friendly_name }));
  return <AuthenticatorForm factors={factors} unsupportedFactor={verifiedFactors.length > 0 && factors.length === 0} />;
}

export default function AdminLoginPage() {
  return (
    <div className="section site-container">
      <div className="panel mx-auto max-w-xl p-6 sm:p-10">
        <h1 className="text-4xl sm:text-5xl">Staff sign-in</h1>
        <Suspense fallback={null}>
          <StaffLogin />
        </Suspense>
      </div>
    </div>
  );
}
