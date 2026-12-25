"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, message } from "@/components/admin/api";
import { Card, inputClass, Labeled, PageTitle, primaryBtn, quietBtn, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import type { AdminUser } from "@/lib/cms/activity";
import { roles } from "@/lib/roles";

type Props = { users: AdminUser[]; error?: string; me: string; canCreateLogins: boolean };

/** Master admin only: who may use the admin panel, and with which role. */
export default function UsersPanel({ users, error, me, canCreateLogins }: Props) {
  const router = useRouter();
  const notify = useNotice();
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [passwordFor, setPasswordFor] = useState("");

  const run = async (task: () => Promise<unknown>, done: string) => {
    setBusy(true);
    try {
      await task();
      notify({ type: "success", text: done });
      setAdding(false);
      setPasswordFor("");
      router.refresh();
    } catch (e) {
      notify({ type: "error", text: message(e) });
    }
    setBusy(false);
  };
  const save = (user: AdminUser, values: object, done: string) => run(() => api(`users/${user.user_id}`, { method: "POST", body: values }), done);
  const values = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
  };

  if (error) return <><PageTitle title="Users" /><Card><p role="alert" className="font-semibold text-brand">{error}</p></Card></>;
  return (
    <>
      <PageTitle title="Users" note="Who may use this admin panel, and what each person may do.">
        <button type="button" onClick={() => setAdding(!adding)} className={primaryBtn}><Icon name="plus" size={16} /> Add user</button>
      </PageTitle>

      {adding && (
        <div className="mb-6">
          <Card title="New user">
            <form onSubmit={(e) => { const v = values(e); void run(() => api("users", { method: "POST", body: { password: "", ...v } }), "User added."); }} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Labeled label="Name">{(id) => <input id={id} name="name" required maxLength={120} autoComplete="off" className={inputClass} />}</Labeled>
                <Labeled label="Email">{(id) => <input id={id} name="email" type="email" required maxLength={200} autoComplete="off" className={inputClass} />}</Labeled>
                <Labeled label="Role">{(id) => <select id={id} name="role" defaultValue="marketing" className={inputClass}>{roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>}</Labeled>
                {canCreateLogins && <Labeled label="Password" help="At least 10 characters. Not needed when this email already has a login in Supabase.">{(id) => <input id={id} name="password" type="password" maxLength={72} autoComplete="new-password" className={inputClass} />}</Labeled>}
              </div>
              {!canCreateLogins && <p className="rounded-xl bg-blush px-4 py-3 text-[15px]">First create the login in Supabase &gt; Authentication &gt; Users &gt; Add user. Then add the same email here.</p>}
              <button type="submit" disabled={busy} className={primaryBtn}>{busy ? "Adding..." : "Add user"}</button>
            </form>
          </Card>
        </div>
      )}

      <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {users.map((u) => {
          const self = u.user_id === me;
          return (
            <li key={u.user_id} className="px-5 py-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-black uppercase ${u.active ? "bg-brand text-white" : "bg-slate-200 text-slate-500"}`}>{(u.name || u.email || "?")[0]}</span>
                <span className="min-w-[200px] grow">
                  <span className="block font-bold">{u.name || u.email} {self && <span className="text-sm font-normal text-slate-500">(you)</span>} {!u.active && <span className="ml-1 rounded-lg bg-slate-100 px-2 py-0.5 text-sm text-slate-600">Access off</span>}</span>
                  {u.name && <span className="block text-sm text-slate-500">{u.email}</span>}
                </span>
                <select aria-label={`Role of ${u.email}`} value={u.role} disabled={busy || self} onChange={(e) => save(u, { role: e.target.value }, "Role changed.")} className={`${inputClass} w-auto!`}>
                  {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
                {!self && <button type="button" disabled={busy} onClick={() => save(u, { active: !u.active }, u.active ? "Access switched off." : "Access switched on.")} className={quietBtn}>{u.active ? "Switch off" : "Switch on"}</button>}
                {canCreateLogins && <button type="button" disabled={busy} onClick={() => setPasswordFor(passwordFor === u.user_id ? "" : u.user_id)} className={quietBtn}>New password</button>}
                {!self && (
                  <button type="button" disabled={busy} aria-label={`Remove ${u.email}`} onClick={() => window.confirm(`Remove the access of ${u.name || u.email}? Their entries in the activity log stay.`) && run(() => api(`users/${u.user_id}`, { method: "DELETE" }), "User removed.")} className={`${quietBtn} text-brand!`}>
                    <Icon name="trash" size={16} />
                  </button>
                )}
              </div>
              {passwordFor === u.user_id && (
                <form onSubmit={(e) => { const v = values(e); void save(u, v, "Password changed. Tell it to the person in private."); }} className="mt-4 flex flex-wrap gap-3">
                  <input name="password" type="password" aria-label={`New password for ${u.email}`} placeholder="New password, at least 10 characters" minLength={10} maxLength={72} required autoComplete="new-password" className={`${inputClass} max-w-[360px]`} />
                  <button type="submit" disabled={busy} className={primaryBtn}>Save password</button>
                </form>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {roles.map((r) => (
          <div key={r.id} className="rounded-2xl border border-slate-200 bg-[#fdfcfa] p-5"><h2 className="font-extrabold">{r.name}</h2><p className="mt-1 text-[15px] text-slate-600">{r.note}</p></div>
        ))}
      </div>
    </>
  );
}
