"use client";

import { useState } from "react";
import { message } from "@/components/admin/api";
import { useIsMaster } from "@/components/admin/role";
import { runTool } from "@/components/admin/seo/tools";
import { inputClass, Labeled, PageTitle, primaryBtn, quietBtn, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { priorities, type Task, taskStates } from "@/lib/seo-tools";

type Draft = Omit<Task, "id" | "created_by" | "created_at">;
const empty: Draft = { title: "", notes: "", path: "", status: "todo", priority: "normal", assignee: "", due: null };
const states = Object.keys(taskStates) as Task["status"][];
const order = { high: 0, normal: 1, low: 2 };
const today = () => new Date().toLocaleDateString("en-CA");

export default function TaskBoard({ initial, problem, pages }: { initial: Task[]; problem: string; pages: { url: string; label: string }[] }) {
  const notify = useNotice();
  const isMaster = useIsMaster();
  const [tasks, setTasks] = useState(initial);
  const [form, setForm] = useState<(Draft & { id?: string }) | null>(null);
  const [busy, setBusy] = useState(false);
  const [person, setPerson] = useState("");
  const people = [...new Set(tasks.map((t) => t.assignee).filter(Boolean))].sort();
  const shown = tasks.filter((t) => !person || t.assignee === person);

  const save = async (id: string | undefined, draft: Draft) => {
    setBusy(true);
    try {
      const { title, notes, path, status, priority, assignee, due } = draft;
      const saved = await runTool<Task>({ action: id ? "task-edit" : "task-add", id, task: { title, notes, path, status, priority, assignee, due: due || null } });
      setTasks((old) => (id ? old.map((t) => (t.id === id ? saved : t)) : [saved, ...old]));
      setForm(null);
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setBusy(false);
  };
  const remove = async (id: string) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await runTool({ action: "task-delete", id });
      setTasks((old) => old.filter((t) => t.id !== id));
      setForm(null);
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
  };
  const set = (value: Partial<Draft>) => setForm((old) => old && { ...old, ...value });

  return (
    <>
      <PageTitle title="SEO tasks" note="Who does what, and until when. The link tool and the content brief can add tasks too.">
        {people.length > 0 && <select aria-label="Person" value={person} onChange={(e) => setPerson(e.target.value)} className={`${inputClass} w-auto!`}><option value="">Everyone</option>{people.map((p) => <option key={p}>{p}</option>)}</select>}
        <button type="button" disabled={Boolean(problem)} onClick={() => setForm(empty)} className={primaryBtn}><Icon name="plus" size={16} /> New task</button>
      </PageTitle>
      {problem && <p className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-[15px]"><strong>Tasks are off.</strong> {problem}</p>}
      {form && (
        <form onSubmit={(e) => { e.preventDefault(); save(form.id, form); }} className="mb-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-4">
          <div className="md:col-span-4"><Labeled label="Task">{(id) => <input id={id} autoFocus required maxLength={200} value={form.title} onChange={(e) => set({ title: e.target.value })} className={inputClass} />}</Labeled></div>
          <Labeled label="Assigned to">{(id) => <><input id={id} list={`${id}-people`} maxLength={100} value={form.assignee} onChange={(e) => set({ assignee: e.target.value })} className={inputClass} /><datalist id={`${id}-people`}>{people.map((p) => <option key={p} value={p} />)}</datalist></>}</Labeled>
          <Labeled label="Due date">{(id) => <input id={id} type="date" value={form.due ?? ""} onChange={(e) => set({ due: e.target.value || null })} className={inputClass} />}</Labeled>
          <Labeled label="Priority">{(id) => <select id={id} value={form.priority} onChange={(e) => set({ priority: e.target.value as Task["priority"] })} className={inputClass}>{Object.entries(priorities).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>}</Labeled>
          <Labeled label="Status">{(id) => <select id={id} value={form.status} onChange={(e) => set({ status: e.target.value as Task["status"] })} className={inputClass}>{states.map((s) => <option key={s} value={s}>{taskStates[s]}</option>)}</select>}</Labeled>
          <div className="md:col-span-4"><Labeled label="Page">{(id) => <select id={id} value={form.path} onChange={(e) => set({ path: e.target.value })} className={inputClass}><option value="">No page</option>{form.path && !pages.some((p) => p.url === form.path) && <option>{form.path}</option>}{pages.map((p) => <option key={p.url} value={p.url}>{p.label} ({p.url})</option>)}</select>}</Labeled></div>
          <div className="md:col-span-4"><Labeled label="Notes">{(id) => <textarea id={id} rows={5} maxLength={4000} value={form.notes} onChange={(e) => set({ notes: e.target.value })} className={inputClass} />}</Labeled></div>
          <div className="flex flex-wrap gap-3 md:col-span-4">
            <button type="submit" disabled={busy} className={primaryBtn}>{busy ? "Saving..." : "Save task"}</button>
            <button type="button" onClick={() => setForm(null)} className={quietBtn}>Cancel</button>
            {form.id && isMaster && <button type="button" onClick={() => remove(form.id!)} className={`${quietBtn} ml-auto text-brand!`}>Delete</button>}
          </div>
        </form>
      )}
      <div className="grid items-start gap-4 lg:grid-cols-3">
        {states.map((state, column) => {
          const list = shown.filter((t) => t.status === state).sort((a, b) => order[a.priority] - order[b.priority] || (a.due ?? "9999").localeCompare(b.due ?? "9999"));
          return (
            <section key={state} className="rounded-2xl bg-slate-100 p-4">
              <h2 className="mb-3 font-extrabold">{taskStates[state]} <span className="font-normal text-slate-600">{list.length}</span></h2>
              <ul className="space-y-3">
                {list.map((t) => {
                  const late = t.status !== "done" && t.due && t.due < today();
                  return (
                    <li key={t.id} className="rounded-xl border border-slate-200 bg-white p-4">
                      <button type="button" onClick={() => { setForm(t); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="block w-full text-left font-bold break-words hover:text-brand">{t.title}</button>
                      {t.path && <a href={t.path} target="_blank" rel="noopener" className="mt-1 block truncate text-sm text-slate-500 underline">{t.path}</a>}
                      <p className="mt-2 flex flex-wrap gap-2 text-sm font-semibold">
                        {t.priority !== "normal" && <span className={`rounded-md px-2 py-0.5 ${t.priority === "high" ? "bg-amber-100 text-amber-900" : "bg-slate-100 text-slate-600"}`}>{priorities[t.priority]}</span>}
                        {t.assignee && <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">{t.assignee}</span>}
                        {t.due && <span className={`rounded-md px-2 py-0.5 ${late ? "bg-red-100 text-red-900" : "bg-slate-100 text-slate-700"}`}>{late ? "Late: " : "Due "}{t.due}</span>}
                      </p>
                      <div className="mt-3 flex gap-3 text-sm font-bold">
                        {column > 0 && <button type="button" disabled={busy} onClick={() => save(t.id, { ...t, status: states[column - 1] })} className="text-slate-600 underline underline-offset-4">Move back</button>}
                        {column < 2 && <button type="button" disabled={busy} onClick={() => save(t.id, { ...t, status: states[column + 1] })} className="text-brand underline underline-offset-4">{column === 0 ? "Start" : "Mark as done"}</button>}
                      </div>
                    </li>
                  );
                })}
                {!list.length && <li className="py-4 text-sm text-slate-600">No tasks.</li>}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
