"use client";

import { Highlight } from "@tiptap/extension-highlight";
import { Image as ImageExtension } from "@tiptap/extension-image";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { TableKit } from "@tiptap/extension-table";
import { TextAlign } from "@tiptap/extension-text-align";
import { Color, TextStyle } from "@tiptap/extension-text-style";
import { Youtube } from "@tiptap/extension-youtube";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect, useRef, useState } from "react";
import { MediaPicker, uploadImage } from "@/components/admin/ImageField";
import { message } from "@/components/admin/api";

const extensions = [
  StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: { openOnClick: false, defaultProtocol: "https" } }),
  TextStyle,
  Color,
  Highlight.configure({ multicolor: true }),
  Subscript,
  Superscript,
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  ImageExtension,
  TableKit.configure({ table: { resizable: false } }),
  Youtube.configure({ nocookie: true }),
];

const colors = ["#262525", "#5b5755", "#c90428", "#8f0008", "#b45309", "#15803d", "#1d4ed8", "#7e22ce"];
const marks = ["#fde68a", "#fecaca", "#bbf7d0", "#bfdbfe"];

const paths: Record<string, string> = {
  bold: "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z",
  italic: "M19 4h-9M14 20H5M15 4L9 20",
  underline: "M6 3v7a6 6 0 0 0 12 0V3M4 21h16",
  strike: "M16 4H9a3 3 0 0 0-2.8 4M14 12a4 4 0 0 1 0 8H6M4 12h16",
  bullets: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  numbers: "M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1",
  quote: "M3 21c3 0 7-1 7-8V5H3v7h4c0 4-1 5-4 5zM14 21c3 0 7-1 7-8V5h-7v7h4c0 4-1 5-4 5z",
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  left: "M3 6h18M3 12h12M3 18h15",
  center: "M3 6h18M6 12h12M5 18h14",
  right: "M3 6h18M9 12h12M6 18h15",
  justify: "M3 6h18M3 12h18M3 18h18",
  link: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19",
  image: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM21 15l-5-5L5 21M8.5 8.500h.01",
  video: "M23 7l-7 5 7 5zM3 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  table: "M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18",
  line: "M4 12h16",
  undo: "M3 7v6h6M3 13a9 9 0 1 1 3 6.7",
  redo: "M21 7v6h-6M21 13a9 9 0 1 0-3 6.7",
  clear: "M4 7V4h16v3M9 20h6M12 4v10M3 3l18 18",
  full: "M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5",
};

type ButtonProps = { icon?: string; text?: string; label: string; active?: boolean; disabled?: boolean; onClick: () => void };

const Button = ({ icon, text, label, active = false, disabled, onClick }: ButtonProps) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    aria-pressed={active}
    disabled={disabled}
    onMouseDown={(e) => e.preventDefault()}
    onClick={onClick}
    className={`flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-bold transition-colors disabled:opacity-30 ${active ? "bg-brand text-white" : "text-slate-700 hover:bg-blush hover:text-brand"}`}
  >
    {icon ? (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={paths[icon]} />
      </svg>
    ) : (
      text
    )}
  </button>
);

const Divider = () => <span aria-hidden className="mx-1 h-6 w-px bg-slate-200" />;

function Swatches({ label, colors: options, onPick, onClear, children }: { label: string; colors: string[]; onPick: (color: string) => void; onClear: () => void; children: React.ReactNode }) {
  const box = useRef<HTMLDetailsElement>(null);
  const run = (action: () => void) => {
    action();
    if (box.current) box.current.open = false;
  };
  return (
    <details ref={box} className="relative">
      <summary title={label} aria-label={label} className="flex h-9 min-w-9 cursor-pointer list-none items-center justify-center rounded-lg px-2 text-sm font-black text-slate-700 hover:bg-blush [&::-webkit-details-marker]:hidden">{children}</summary>
      <div className="absolute top-full left-0 z-20 mt-1 flex w-max gap-1.5 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
        {options.map((c) => (
          <button key={c} type="button" aria-label={`${label} ${c}`} onMouseDown={(e) => e.preventDefault()} onClick={() => run(() => onPick(c))} className="size-7 rounded-md border border-black/10" style={{ background: c }} />
        ))}
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => run(onClear)} className="px-2 text-sm font-semibold text-slate-600 hover:text-brand">None</button>
      </div>
    </details>
  );
}

function Toolbar({ editor, onImage, onCode, showCode, onFull, full }: { editor: Editor; onImage: () => void; onCode: () => void; showCode: boolean; onFull: () => void; full: boolean }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      block: e.isActive("heading", { level: 2 }) ? "2" : e.isActive("heading", { level: 3 }) ? "3" : e.isActive("heading", { level: 4 }) ? "4" : "p",
      bold: e.isActive("bold"), italic: e.isActive("italic"), underline: e.isActive("underline"), strike: e.isActive("strike"),
      sub: e.isActive("subscript"), sup: e.isActive("superscript"), bullets: e.isActive("bulletList"), numbers: e.isActive("orderedList"),
      quote: e.isActive("blockquote"), code: e.isActive("codeBlock"), link: e.isActive("link"), table: e.isActive("table"),
      align: ["left", "center", "right", "justify"].find((a) => e.isActive({ textAlign: a })) ?? "left",
      undo: e.can().undo(), redo: e.can().redo(),
    }),
  });
  const run = () => editor.chain().focus();

  const setLink = () => {
    const url = window.prompt("Link address (leave empty to remove the link)", editor.getAttributes("link").href ?? "https://");
    if (url === null) return;
    if (!url.trim() || url.trim() === "https://") run().extendMarkRange("link").unsetLink().run();
    else run().extendMarkRange("link").setLink({ href: url.trim(), target: /^https?:/i.test(url) ? "_blank" : null }).run();
  };
  const addVideo = () => {
    const url = window.prompt("YouTube address");
    if (url && !editor.commands.setYoutubeVideo({ src: url.trim() })) window.alert("This is not a YouTube address.");
  };

  return (
    <div className="sticky top-0 z-10 border-b border-slate-200 bg-[#fdfcfa]">
      <div role="toolbar" aria-label="Text formatting" className="flex flex-wrap items-center gap-0.5 px-3 py-2">
        {!showCode && (
          <>
            <select
              aria-label="Text style"
              value={s.block}
              onChange={(e) => (e.target.value === "p" ? run().setParagraph().run() : run().setHeading({ level: Number(e.target.value) as 2 | 3 | 4 }).run())}
              className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-sm font-semibold"
            >
              <option value="p">Paragraph</option>
              <option value="2">Heading 2</option>
              <option value="3">Heading 3</option>
              <option value="4">Heading 4</option>
            </select>
            <Divider />
            <Button icon="bold" label="Bold" active={s.bold} onClick={() => run().toggleBold().run()} />
            <Button icon="italic" label="Italic" active={s.italic} onClick={() => run().toggleItalic().run()} />
            <Button icon="underline" label="Underline" active={s.underline} onClick={() => run().toggleUnderline().run()} />
            <Button icon="strike" label="Strikethrough" active={s.strike} onClick={() => run().toggleStrike().run()} />
            <Button text="x²" label="Superscript" active={s.sup} onClick={() => run().toggleSuperscript().run()} />
            <Button text="x₂" label="Subscript" active={s.sub} onClick={() => run().toggleSubscript().run()} />
            <Swatches label="Text color" colors={colors} onPick={(c) => run().setColor(c).run()} onClear={() => run().unsetColor().run()}>
              <span className="border-b-[3px] border-brand leading-none">A</span>
            </Swatches>
            <Swatches label="Highlight" colors={marks} onPick={(c) => run().setHighlight({ color: c }).run()} onClear={() => run().unsetHighlight().run()}>
              <span className="rounded bg-[#fde68a] px-1 leading-tight">A</span>
            </Swatches>
            <Button icon="clear" label="Clear formatting" onClick={() => run().unsetAllMarks().clearNodes().run()} />
            <Divider />
            <Button icon="bullets" label="Bulleted list" active={s.bullets} onClick={() => run().toggleBulletList().run()} />
            <Button icon="numbers" label="Numbered list" active={s.numbers} onClick={() => run().toggleOrderedList().run()} />
            <Button icon="quote" label="Quote" active={s.quote} onClick={() => run().toggleBlockquote().run()} />
            <Button icon="code" label="Code block" active={s.code} onClick={() => run().toggleCodeBlock().run()} />
            <Divider />
            {(["left", "center", "right", "justify"] as const).map((a) => (
              <Button key={a} icon={a} label={`Align ${a}`} active={s.align === a} onClick={() => run().setTextAlign(a).run()} />
            ))}
            <Divider />
            <Button icon="link" label="Link" active={s.link} onClick={setLink} />
            <Button icon="image" label="Image" onClick={onImage} />
            <Button icon="video" label="YouTube video" onClick={addVideo} />
            <Button icon="table" label="Insert table" active={s.table} onClick={() => run().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} />
            <Button icon="line" label="Divider line" onClick={() => run().setHorizontalRule().run()} />
            <Divider />
            <Button icon="undo" label="Undo" disabled={!s.undo} onClick={() => run().undo().run()} />
            <Button icon="redo" label="Redo" disabled={!s.redo} onClick={() => run().redo().run()} />
          </>
        )}
        <span className="ml-auto flex gap-0.5">
          <Button text="HTML" label="Edit HTML" active={showCode} onClick={onCode} />
          <Button icon="full" label="Full screen" active={full} onClick={onFull} />
        </span>
      </div>
      {s.table && !showCode && (
        <div role="toolbar" aria-label="Table" className="flex flex-wrap items-center gap-1 border-t border-slate-200 px-3 py-1.5">
          <Button text="+ Row" label="Add row below" onClick={() => run().addRowAfter().run()} />
          <Button text="+ Column" label="Add column on the right" onClick={() => run().addColumnAfter().run()} />
          <Button text="− Row" label="Delete row" onClick={() => run().deleteRow().run()} />
          <Button text="− Column" label="Delete column" onClick={() => run().deleteColumn().run()} />
          <Button text="Merge or split" label="Merge or split cells" onClick={() => run().mergeOrSplit().run()} />
          <Button text="Delete table" label="Delete table" onClick={() => run().deleteTable().run()} />
        </div>
      )}
    </div>
  );
}

type Props = { value: string; onChange: (html: string) => void; tall?: boolean; label: string };

export default function RichEditor({ value, onChange, tall = false, label }: Props) {
  const [picking, setPicking] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [full, setFull] = useState(false);
  const [error, setError] = useState("");
  const latest = useRef(value);

  const editor = useEditor({
    extensions,
    content: value,
    immediatelyRender: false,
    editorProps: {
      attributes: { class: "rich focus:outline-none px-6 py-5", "aria-label": label, role: "textbox", "aria-multiline": "true" },
      // Images that are pasted or dropped are uploaded first.
      handlePaste: (_view, event) => insertFiles(event.clipboardData?.files),
      handleDrop: (_view, event, _slice, moved) => !moved && insertFiles(event.dataTransfer?.files),
    },
    onUpdate: ({ editor: e }) => {
      latest.current = e.isEmpty ? "" : e.getHTML();
      onChange(latest.current);
    },
  });
  const editorRef = useRef<Editor | null>(null);
  useEffect(() => {
    editorRef.current = editor;
  }, [editor]);

  function insertFiles(list?: FileList | null) {
    const images = [...(list ?? [])].filter((f) => f.type.startsWith("image/"));
    if (!images.length) return false;
    setError("");
    images.forEach((f) =>
      uploadImage(f).then(
        ({ url }) => editorRef.current?.chain().focus().setImage({ src: url }).run(),
        (e) => setError(message(e)),
      ),
    );
    return true;
  }

  // Take over content that changed outside the editor, such as a restored version.
  useEffect(() => {
    if (editor && value !== latest.current) {
      latest.current = value;
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [editor, value]);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [full]);

  if (!editor) return <div className={`rounded-xl border border-slate-200 bg-white ${tall ? "h-[560px]" : "h-[260px]"}`} />;

  return (
    <div className={full ? "fixed inset-0 z-[1100] flex flex-col bg-white" : `flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-brand ${tall ? "h-[640px]" : "h-[340px]"}`}>
      <Toolbar
        editor={editor}
        showCode={showCode}
        full={full}
        onImage={() => setPicking(true)}
        onFull={() => setFull(!full)}
        onCode={() => setShowCode(!showCode)}
      />
      {error && <p role="alert" className="px-6 pt-3 text-sm font-semibold text-brand">{error}</p>}
      {showCode ? (
        <textarea
          aria-label={`${label} HTML`}
          value={value}
          spellCheck={false}
          onChange={(e) => onChange(e.target.value)}
          className="grow resize-none p-5 font-mono text-sm leading-[1.6] focus:outline-none"
        />
      ) : (
        <div className="grow overflow-y-auto">
          <EditorContent editor={editor} className={full ? "mx-auto max-w-[820px]" : ""} />
        </div>
      )}
      {picking && (
        <MediaPicker
          onPick={(url) => {
            const alt = window.prompt("Describe the image for search engines and screen readers", "") ?? "";
            editor.chain().focus().setImage({ src: url, alt }).run();
            setPicking(false);
          }}
          onClose={() => setPicking(false)}
        />
      )}
    </div>
  );
}
