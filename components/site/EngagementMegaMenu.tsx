"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";
import { MenuPointer, blueprint, drawerStyle, dropdownCard, dropdownPlace, useMegaMenu } from "@/components/site/ServicesMenu";

const base = "/engagement-models";
const cadTeams = `${base}/dedicated-cad-teams`;
const bimTeams = `${base}/dedicated-bim-teams`;

/** To give a role its own page later, change only its href here. */
const models = [
  {
    number: "01",
    title: "Dedicated Offshore Resources",
    text: "Dedicated production professionals allocated to support a client's ongoing CAD and BIM requirements.",
    href: base,
    roles: [
      { label: "Dedicated Offshore CAD Architect", href: cadTeams },
      { label: "Dedicated Offshore BIM Architect", href: bimTeams },
      { label: "Dedicated Offshore MEP Engineer", href: bimTeams },
      { label: "Dedicated Offshore CAD Drafter", href: cadTeams },
    ],
  },
  {
    number: "02",
    title: "Project-Based Engagement",
    text: "A defined project scope, deliverables, milestones and agreed commercial terms.",
    href: `${base}/project-based`,
    roles: [],
  },
  {
    number: "03",
    title: "Hourly-Based Engagement",
    text: "Production support charged on an approved hourly basis, with defined task authorisation and time reporting.",
    href: `${base}/hourly-based`,
    roles: [],
  },
];

/** A dropdown with three cards on desktop, an accordion inside the drawer on mobile. */
export default function EngagementMegaMenu({ label, onNavigate }: { label: string; onNavigate: () => void }) {
  const pathname = usePathname();
  const { open, close, rootProps, onButtonClick } = useMegaMenu("engagement");
  const prefetch = open ? undefined : false;
  const navigate = () => {
    close();
    onNavigate();
  };

  return (
    <div {...rootProps} className="max-lg:border-b max-lg:border-[#eaeaea] lg:py-[27px]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="engagement-menu"
        onClick={onButtonClick}
        className={`relative inline-flex items-center gap-1 transition-colors duration-300 hover:text-brand max-lg:w-full max-lg:justify-between max-lg:py-4 max-lg:text-[16.5px] max-lg:font-semibold ${open || pathname.startsWith(base) ? "text-brand" : ""}`}
      >
        {label}
        <span aria-hidden className={`ml-1 text-[11px] transition-transform duration-300 ${open ? "rotate-180" : ""}`}>▾</span>
        <MenuPointer open={open} />
      </button>

      <div id="engagement-menu">
        <div className="grid motion-reduce:transition-none! lg:hidden" style={drawerStyle(open)}>
          <div className="min-h-0 overflow-hidden pl-4">
            {models.map((m) => (
              <div key={m.number} className="pb-3">
                <Link href={m.href} prefetch={prefetch} onClick={navigate} className="flex gap-2.5 py-1.5 text-[15px] font-semibold text-ink hover:text-brand">
                  <span className="text-brand">{m.number}</span>
                  {m.title}
                </Link>
                {m.roles.length > 0 && (
                  <ul className="border-l-2 border-brand/25 pl-4 text-[14.5px] text-muted">
                    {m.roles.map((r) => (
                      <li key={r.label}><Link href={r.href} prefetch={prefetch} onClick={navigate} className="block py-1.5 hover:text-brand">{r.label}</Link></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        <div data-lenis-prevent className="motion-reduce:transition-none! max-lg:hidden" style={dropdownPlace(open, 900)}>
          <div style={{ ...dropdownCard, display: "grid", gridTemplateColumns: "minmax(0, 1.55fr) minmax(0, 1fr)", gridTemplateRows: "1fr 1fr", gap: 10, padding: 10 }}>
            {models.map((m) => {
              const dark = m.roles.length > 0;
              return (
                <div
                  key={m.number}
                  style={dark ? { ...blueprint, gridRow: "1 / span 2" } : undefined}
                  className={`flex flex-col rounded-[18px] p-5 ${dark ? "text-white" : "border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_18px_34px_-20px_#90000a99]"}`}
                >
                  <Link href={m.href} prefetch={prefetch} onClick={navigate} className={`group block ${dark ? "" : "flex-1"}`}>
                    <span className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-[14px] font-extrabold text-white">{m.number}</span>
                      <span className={`flex-1 text-[16.5px] leading-[1.3] font-bold transition-colors ${dark ? "" : `group-hover:text-brand ${pathname === m.href ? "text-brand" : "text-ink"}`}`}>{m.title}</span>
                      <Icon name="chevron" size={13} strokeWidth={4} className={`shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${dark ? "text-white" : "text-brand"}`} />
                    </span>
                    <span className={`mt-3 block text-[13.5px] leading-[1.55] font-medium ${dark ? "text-white/80" : "text-muted"}`}>{m.text}</span>
                  </Link>
                  {dark && (
                    <ul className="mt-4" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, flexGrow: 1 }}>
                      {m.roles.map((r) => (
                        <li key={r.label}>
                          <Link href={r.href} prefetch={prefetch} onClick={navigate} className="group flex h-full items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-3.5 text-[13.5px] leading-[1.35] font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-brand">
                            {r.label}
                            <Icon name="chevron" size={11} strokeWidth={4} className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}