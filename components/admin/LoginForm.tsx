"use client";

import { useState } from "react";
import { api, message } from "@/components/admin/api";
import { inputClass, Labeled, primaryBtn } from "@/components/admin/ui";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("login", { method: "POST", body: Object.fromEntries(new FormData(e.currentTarget)) });
      window.location.href = "/admin";
    } catch (err) {
      setError(message(err));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-7 space-y-5">
      <Labeled label="Email">{(id) => <input id={id} name="email" type="email" autoComplete="username" required autoFocus className={inputClass} />}</Labeled>
      <Labeled label="Password">{(id) => <input id={id} name="password" type="password" autoComplete="current-password" required className={inputClass} />}</Labeled>
      {error && <p role="alert" className="font-semibold text-brand">{error}</p>}
      <button type="submit" disabled={busy} className={`${primaryBtn} w-full`}>{busy ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}
