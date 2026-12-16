import Icon from "@/components/Icon";

/** Icons for the starter topics. Other topics get a folder. */
const icons: Record<string, string> = {
  All: "grid",
  MEP: "settings",
  BIM: "cube",
  "Scan to BIM": "eye",
  Façade: "building",
  Rendering: "image",
  "CAD drafting": "ruler",
  "Shop drawings": "clipboard",
};

type Props = { topics: { name: string; count: number }[]; active: string; onSelect: (topic: string) => void };

/** Category filter in one line. It scrolls sideways when the screen is too narrow. */
export default function CategoryPanel({ topics, active, onSelect }: Props) {
  return (
    <ul className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] max-lg:pr-8 max-lg:[mask-image:linear-gradient(90deg,#000_calc(100%-36px),transparent)]">
      {topics.map(({ name, count }) => {
        const on = name === active;
        return (
          <li key={name} className="shrink-0">
            <button
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(name)}
              className={`group flex items-center gap-2 rounded-lg px-3 py-2 text-[.95rem] font-semibold whitespace-nowrap transition-colors duration-200 ${on ? "bg-brand text-white" : "text-slate-700 hover:bg-blush hover:text-brand"}`}
            >
              <Icon name={icons[name] ?? "folder"} size={17} className={`shrink-0 ${on ? "" : "text-slate-400 group-hover:text-brand"}`} />
              {name}
              <span className={`text-sm tabular-nums ${on ? "text-white/85" : "text-slate-500"}`}>{count}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
