"use client";

import { useEffect, useRef, useState } from "react";
import { api, message } from "@/components/admin/api";
import { inputClass, primaryBtn, quietBtn } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import type { MediaFile } from "@/lib/cms/media";

export async function uploadImage(file: File) {
  const body = new FormData();
  body.append("file", file);
  return api<MediaFile>("media", { method: "POST", body });
}

/** Window with every uploaded image, plus upload. */
export function MediaPicker({ onPick, onClose }: { onPick: (url: string) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [files, setFiles] = useState<MediaFile[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
    api<MediaFile[]>("media").then(setFiles, (e) => setError(message(e)));
  }, []);

  const upload = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onPick((await uploadImage(file)).url);
    } catch (e) {
      setError(message(e));
      setBusy(false);
    }
  };

  return (
    <dialog ref={dialog} onClose={onClose} className="m-auto h-[80vh] w-[min(960px,94vw)] rounded-2xl bg-cream p-0 text-slate-900 shadow-2xl backdrop:bg-black/50">
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 p-5">
          <h2 className="text-xl font-black">Choose an image</h2>
          <div className="flex gap-3">
            <label className={`${primaryBtn} cursor-pointer`}>
              <Icon name="upload" size={16} /> {busy ? "Uploading..." : "Upload new"}
              <input type="file" accept="image/*" disabled={busy} className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
            </label>
            <button type="button" onClick={() => dialog.current?.close()} className={quietBtn}>Cancel</button>
          </div>
        </header>
        <div className="grow overflow-y-auto p-5">
          {error && <p role="alert" className="mb-4 font-semibold text-brand">{error}</p>}
          {!files && !error && <p className="text-slate-500">Loading images...</p>}
          {files?.length === 0 && <p className="text-slate-500">No uploads yet. Use “Upload new” to add the first image.</p>}
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {files?.map((f) => (
              <li key={f.name}>
                <button type="button" onClick={() => onPick(f.url)} className="block w-full overflow-hidden rounded-xl border-2 border-transparent bg-white hover:border-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.url} alt={f.name} loading="lazy" className="aspect-4/3 w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  );
}

export default function ImageField({ value, onChange, label }: { value: string; onChange: (url: string) => void; label: string }) {
  const [picking, setPicking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const drop = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange((await uploadImage(file)).url);
    } catch (e) {
      setError(message(e));
    }
    setBusy(false);
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        void drop(e.dataTransfer.files[0]);
      }}
    >
      {value ? (
        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[repeating-conic-gradient(#eee_0_25%,#fff_0_50%)] bg-size-[18px_18px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="max-h-[260px] w-full object-contain" />
          <div className="absolute top-2.5 right-2.5 flex gap-2">
            <button type="button" onClick={() => setPicking(true)} className={`${quietBtn} px-3! py-1.5! text-sm!`}><Icon name="upload" size={14} /> Replace</button>
            <button type="button" onClick={() => onChange("")} className={`${quietBtn} px-3! py-1.5! text-sm! text-brand!`}><Icon name="trash" size={14} /> Remove</button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setPicking(true)} className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 py-8 text-slate-600 hover:border-brand hover:text-brand">
          <Icon name="image" size={26} strokeWidth={1.8} />
          <span className="font-bold">{busy ? "Uploading..." : "Choose or drop an image"}</span>
        </button>
      )}
      <input aria-label={`${label}: image address`} value={value} onChange={(e) => onChange(e.target.value)} placeholder="or paste an image address" className={`${inputClass} mt-2 py-1.5! text-sm!`} />
      {error && <p role="alert" className="mt-1.5 text-sm font-semibold text-brand">{error}</p>}
      {picking && (
        <MediaPicker
          onPick={(url) => {
            onChange(url);
            setPicking(false);
          }}
          onClose={() => setPicking(false)}
        />
      )}
    </div>
  );
}
