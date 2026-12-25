"use client";

import { useState } from "react";
import { api, message } from "@/components/admin/api";
import { uploadImage } from "@/components/admin/ImageField";
import { useIsMaster } from "@/components/admin/role";
import { PageTitle, primaryBtn, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import type { MediaFile } from "@/lib/cms/media";

export default function MediaLibrary({ initial }: { initial: MediaFile[] }) {
  const [files, setFiles] = useState(initial);
  const [busy, setBusy] = useState(false);
  const setNotice = useNotice();
  const isMaster = useIsMaster();

  const upload = async (list: FileList | null) => {
    if (!list?.length) return;
    setBusy(true);
    let count = 0;
    try {
      for (const file of list) {
        const saved = await uploadImage(file);
        setFiles((old) => [saved, ...old]);
        count++;
      }
      setNotice({ type: "success", text: `${count} image${count === 1 ? "" : "s"} uploaded.` });
    } catch (error) {
      setNotice({ type: "error", text: message(error) });
    }
    setBusy(false);
  };
  const remove = async (file: MediaFile) => {
    if (!window.confirm(`Delete “${file.name}”? Pages that use it will lose the image.`)) return;
    try {
      await api(`media?name=${encodeURIComponent(file.name)}`, { method: "DELETE" });
      setFiles((old) => old.filter((f) => f.name !== file.name));
    } catch (error) {
      setNotice({ type: "error", text: message(error) });
    }
  };

  return (
    <>
      <PageTitle title="Images" note="Uploads are resized and saved as WebP, so pages stay fast.">
        <label className={`${primaryBtn} cursor-pointer`}>
          <Icon name="upload" size={16} /> {busy ? "Uploading..." : "Upload images"}
          <input type="file" accept="image/*" multiple disabled={busy} className="sr-only" onChange={(e) => upload(e.target.files)} />
        </label>
      </PageTitle>
      {files.length ? (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {files.map((f) => (
            <li key={f.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.url} alt="" loading="lazy" className="aspect-4/3 w-full object-cover" />
              <div className="p-3">
                <p className="truncate text-sm font-semibold">{f.name}</p>
                <div className="mt-1.5 flex justify-between text-sm">
                  <span className="text-slate-500">{Math.max(1, Math.round(f.size / 1024))} KB</span>
                  <span className="flex gap-3 font-bold">
                    <button type="button" onClick={() => navigator.clipboard.writeText(f.url).then(() => setNotice({ type: "success", text: "Address copied." }))} className="hover:text-brand">Copy</button>
                    {isMaster && <button type="button" onClick={() => remove(f)} className="text-brand">Delete</button>}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-slate-200 bg-white p-10 text-slate-500">No uploads yet. Images you add in any editor also appear here.</p>
      )}
    </>
  );
}
