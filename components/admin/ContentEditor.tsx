"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, message, useUnsavedWarning } from "@/components/admin/api";
import SchemaForm from "@/components/admin/SchemaForm";
import { Card, PageTitle, primaryBtn, quietBtn, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { contentForms } from "@/lib/cms/schemas";
import type { ContentKey } from "@/lib/cms/types";

export default function ContentEditor({ section, initial }: { section: ContentKey; initial: Record<string, unknown> }) {
  const form = contentForms[section];
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const setNotice = useNotice();
  useUnsavedWarning(dirty);

  const save = async () => {
    setBusy(true);
    setNotice(null);
    try {
      await api(`content/${section}`, { method: "POST", body: Object.fromEntries(form.fields.map((f) => [f.name, value[f.name]])) });
      setDirty(false);
      setNotice({ type: "success", text: "Saved. The website is updated." });
      router.refresh();
    } catch (error) {
      setNotice({ type: "error", text: message(error) });
    }
    setBusy(false);
  };

  return (
    <>
      <PageTitle title={form.title} note={form.intro}>
        <a href={form.view} target="_blank" className={quietBtn}><Icon name="external" size={15} /> View</a>
        <button type="button" onClick={save} disabled={busy || !dirty} className={primaryBtn}>{busy ? "Saving..." : "Save changes"}</button>
      </PageTitle>
      <Card>
        <div className="space-y-8">
          <SchemaForm
            fields={form.fields}
            value={value}
            onChange={(v) => {
              setValue(v);
              setDirty(true);
            }}
          />
        </div>
      </Card>
    </>
  );
}
