"use server";

import { redirect } from "next/navigation";
import { isStaff } from "@/lib/supabase/config";
import { createSupabaseClient } from "@/lib/supabase/server";

async function getMfaSession() {
  const supabase = await createSupabaseClient({ writable: true });
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getUser();
  return !error && isStaff(data.user) ? { supabase, user: data.user } : null;
}

export async function enrollAuthenticator() {
  const session = await getMfaSession();
  if (!session) return { error: "Sign in again before setting up your authenticator." };
  const { supabase, user } = session;
  const factors = user.factors ?? [];
  if (factors.some((factor) => factor.status === "verified")) {
    return { error: "An authenticator is already enrolled. Reload to continue sign-in." };
  }

  for (const factor of factors) {
    if (factor.factor_type !== "totp" || factor.status !== "unverified") continue;
    const { error } = await supabase.auth.mfa.unenroll({ factorId: factor.id });
    if (error) return { error: "Could not restart authenticator setup. Try again." };
  }

  const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", issuer: "Happiness Kora" });
  if (error) return { error: "Could not start authenticator setup. Try again." };
  return { enrollment: { id: data.id, qrCode: data.totp.qr_code, secret: data.totp.secret } };
}

export async function verifyAuthenticator(_state, formData) {
  const code = formData.get("code");
  const factorId = formData.get("factorId");
  if (typeof code !== "string" || !/^\d{6}$/.test(code)) return { error: "Enter the six-digit code from your authenticator." };

  const session = await getMfaSession();
  if (!session) return { error: "Your session expired. Sign in again." };
  if (!session.user.factors?.some((factor) => factor.id === factorId && factor.factor_type === "totp")) {
    return { error: "This authenticator is no longer available. Reload to continue." };
  }

  const { error } = await session.supabase.auth.mfa.challengeAndVerify({ factorId, code });
  if (error) return { error: "Could not verify the code. Wait for the next code and try again." };
  redirect("/admin");
}
