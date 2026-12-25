"use client";

import Link from "next/link";
import { useState } from "react";
import { api, message } from "@/components/admin/api";
import { quietBtn, useNotice } from "@/components/admin/ui";

export const runTool = <T,>(body: Record<string, unknown>) => api<T>("seo-tools", { method: "POST", body });

export function AiOff() {
  return (
    <p className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-[15px]">
      <strong>The AI is off.</strong> Create a free key at aistudio.google.com/apikey and add it as GEMINI_API_KEY in .env.local and in Vercel.
    </p>
  );
}

/** Puts a finding on the task board with one click. */
export function TaskButton({ title, path = "", notes = "" }: { title: string; path?: string; notes?: string }) {
  const notify = useNotice();
  const [state, setState] = useState<"" | "busy" | "added">("");
  const add = async () => {
    setState("busy");
    try {
      await runTool({ action: "task-add", task: { title: title.slice(0, 200), path, notes: notes.slice(0, 4000) } });
      setState("added");
      notify({ type: "success", text: "Added to the task board." });
    } catch (error) {
      setState("");
      notify({ type: "error", text: message(error) });
    }
  };
  if (state === "added") return <Link href="/admin/seo/tasks" className="shrink-0 text-sm font-bold text-green-800 underline underline-offset-4">Open task</Link>;
  return <button type="button" onClick={add} disabled={state === "busy"} className={`${quietBtn} shrink-0 px-3! py-1.5! text-sm!`}>Add task</button>;
}
