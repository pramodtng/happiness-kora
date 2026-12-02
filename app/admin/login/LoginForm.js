"use client";

import { useActionState } from "react";
import { FiLogIn } from "react-icons/fi";
import { signIn } from "../actions";

const inputClass =
  "mt-2 min-h-11 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-base font-normal text-ink";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, {});

  return (
    <form action={action} className="mt-6 grid gap-4" aria-busy={pending}>
      <label className="text-sm font-semibold">
        Email address
        <input
          className={inputClass}
          name="email"
          type="email"
          autoComplete="username"
          maxLength={254}
          required
        />
      </label>
      <label className="text-sm font-semibold">
        Password
        <input
          className={inputClass}
          name="password"
          type="password"
          autoComplete="current-password"
          maxLength={1024}
          required
        />
      </label>
      {state.error && (
        <p className="text-sm font-semibold text-maroon" role="alert">
          {state.error}
        </p>
      )}
      <button
        className="button justify-self-start"
        type="submit"
        disabled={pending}
      >
        <FiLogIn aria-hidden="true" size={16} />
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
