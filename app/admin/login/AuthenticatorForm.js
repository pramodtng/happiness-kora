"use client";

import { FiKey, FiLogOut, FiShield } from "react-icons/fi";
import { useActionState } from "react";
import { signOut } from "../actions";
import { enrollAuthenticator, verifyAuthenticator } from "./mfa-actions";

export function AuthenticatorForm({ factors, unsupportedFactor }) {
  const [setup, enroll, enrolling] = useActionState(enrollAuthenticator, {});
  const [verification, verify, verifying] = useActionState(verifyAuthenticator, {});
  const enrollment = setup.enrollment;

  return (
    <div className="mt-5 grid gap-5">
      {unsupportedFactor ? (
        <p role="alert" className="text-sm text-maroon">This account uses a different second factor. Ask your administrator to help you switch to an authenticator app.</p>
      ) : factors.length === 0 && !enrollment ? (
        <form action={enroll} className="grid gap-4">
          <p className="text-muted">Set up an authenticator app to finish signing in.</p>
          {setup.error && <p role="alert" className="text-sm text-maroon">{setup.error}</p>}
          <button type="submit" className="button justify-self-start disabled:opacity-60" disabled={enrolling}><FiKey aria-hidden="true" size={16} />{enrolling ? "Starting…" : "Set up authenticator"}</button>
        </form>
      ) : (
        <form action={verify} className="grid gap-4">
          {enrollment ? (
            <>
              <p className="text-muted">Scan this QR code with your authenticator app, then enter the six-digit code it generates.</p>
              {/* eslint-disable-next-line @next/next/no-img-element -- Supabase provides this QR as a data URL. */}
              <img src={enrollment.qrCode} alt="Authenticator setup QR code" width={176} height={176} className="rounded-lg bg-white p-2" />
              <details className="text-sm text-muted">
                <summary className="cursor-pointer font-semibold text-teal">Enter the setup key manually</summary>
                <code className="mt-2 block select-all break-all">{enrollment.secret}</code>
              </details>
              <input type="hidden" name="factorId" value={enrollment.id} />
            </>
          ) : factors.length > 1 ? (
            <label className="grid gap-1 text-sm font-semibold">
              Authenticator
              <select name="factorId" className="rounded-lg border border-line bg-surface p-3">
                {factors.map((factor, index) => <option key={factor.id} value={factor.id}>{factor.name || `Authenticator ${index + 1}`}</option>)}
              </select>
            </label>
          ) : <input type="hidden" name="factorId" value={factors[0].id} />}
          <label className="grid gap-1 text-sm font-semibold">
            Six-digit authenticator code
            <input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required className="rounded-lg border border-line bg-surface p-3" />
          </label>
          {verification.error && <p role="alert" className="text-sm text-maroon">{verification.error}</p>}
          <button type="submit" className="button justify-self-start disabled:opacity-60" disabled={verifying}><FiShield aria-hidden="true" size={16} />{verifying ? "Verifying…" : "Verify and sign in"}</button>
        </form>
      )}
      <form action={signOut}>
        <button type="submit" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline"><FiLogOut aria-hidden="true" size={16} />Sign out</button>
      </form>
    </div>
  );
}
