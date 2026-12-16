"use client";

import { useState } from "react";
import { inputClass } from "@/components/admin/ui";
import Icon from "@/components/Icon";

/** Keyword tags. The first one is the main keyword. */
export default function KeywordInput({ value, onChange }: { value: string[]; onChange: (value: string[]) => void }) {
  const [draft, setDraft] = useState("");

  const add = (text: string) => {
    const next = [...value];
    for (const word of text.split(/[,\n]/).map((w) => w.trim().replace(/\s+/g, " ").slice(0, 100))) {
      if (word && !next.some((k) => k.toLowerCase() === word.toLowerCase())) next.push(word);
    }
    if (next.length !== value.length) onChange(next.slice(0, 50));
    setDraft("");
  };

  return (
    <div>
      {value.length > 0 && (
        <ul className="mb-3 flex flex-wrap gap-2">
          {value.map((k, i) => (
            <li key={k} className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[15px] font-semibold ${i === 0 ? "border-brand bg-blush text-slate-900" : "border-slate-200 bg-white text-slate-700"}`}>
              {k}
              {i === 0 ? <span className="text-sm font-bold text-brand">Main</span> : <button type="button" onClick={() => onChange([k, ...value.filter((v) => v !== k)])} className="text-sm text-slate-500 underline hover:text-brand">Make main</button>}
              <button type="button" aria-label={`Remove ${k}`} onClick={() => onChange(value.filter((v) => v !== k))} className="text-slate-400 hover:text-brand"><Icon name="close" size={14} /></button>
            </li>
          ))}
        </ul>
      )}
      <input
        aria-label="Add a keyword"
        value={draft}
        onChange={(e) => (e.target.value.includes(",") ? add(e.target.value) : setDraft(e.target.value))}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            add(draft);
          }
          if (e.key === "Backspace" && !draft && value.length) onChange(value.slice(0, -1));
        }}
        onPaste={(e) => {
          const text = e.clipboardData.getData("text");
          if (!/[,\n]/.test(text)) return;
          e.preventDefault();
          add(text);
        }}
        onBlur={() => add(draft)}
        placeholder="Type a keyword and press Enter"
        className={inputClass}
      />
      <p className="mt-1.5 text-sm text-slate-500">Paste a list with commas to add many at once. Keywords are used for the checks and the Keywords page. Google reads the page text itself, so use them there too.</p>
    </div>
  );
}
