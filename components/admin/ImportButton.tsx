"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, message } from "@/components/admin/api";
import { primaryBtn } from "@/components/admin/ui";

export default function ImportButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const run = async () => {
    setBusy(true);
    setError("");
    try {
      await api("import", { method: "POST" });
      router.refresh();
    } catch (e) {
      setError(message(e));
    }
    setBusy(false);
  };
  return (
    <div>
      <button type="button" onClick={run} disabled={busy} className={primaryBtn}>{busy ? "Importing..." : "Import starter content"}</button>
      {error && <p role="alert" className="mt-2 font-semibold text-brand">{error}</p>}
    </div>
  );
}
