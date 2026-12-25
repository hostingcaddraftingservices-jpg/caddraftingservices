"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { api } from "@/components/admin/api";
import { RoleProvider } from "@/components/admin/role";
import { NoticeProvider } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { masterPages, roleName, type Role } from "@/lib/roles";

const allGroups = [
  { title: "", links: [{ label: "Dashboard", href: "/admin", icon: "grid" }, { label: "Enquiries", href: "/admin/enquiries", icon: "inbox" }] },
  {
    title: "Content",
    links: [
      { label: "Services", href: "/admin/services", icon: "layers" },
      { label: "Blog posts", href: "/admin/posts", icon: "file" },
      { label: "Home page", href: "/admin/content/home", icon: "home" },
      { label: "About page", href: "/admin/content/about", icon: "users" },
      { label: "Engagement Models", href: "/admin/content/engagement", icon: "layers" },
      { label: "Contact page", href: "/admin/content/contact", icon: "send" },
      { label: "Pricing page", href: "/admin/content/pricing", icon: "list" },
      { label: "News page", href: "/admin/content/news", icon: "megaphone" },
      { label: "Privacy policy", href: "/admin/content/privacy", icon: "clipboard" },
      { label: "Images", href: "/admin/media", icon: "image" },
    ],
  },
  {
    title: "SEO",
    links: [
      { label: "Pages SEO", href: "/admin/seo", icon: "globe" },
      { label: "SEO Audit", href: "/admin/seo/audit", icon: "check" },
      { label: "Keywords", href: "/admin/seo/keywords", icon: "key" },
      { label: "Redirects", href: "/admin/content/redirects", icon: "swap" },
      { label: "Tracking & Sitemap", href: "/admin/content/seo", icon: "code" },
    ],
  },
  {
    title: "SEO tools",
    links: [
      { label: "SEO to leads", href: "/admin/seo/leads", icon: "inbox" },
      { label: "Clusters and links", href: "/admin/seo/links", icon: "layers" },
      { label: "AI meta writer", href: "/admin/seo/writer", icon: "code" },
      { label: "AI content brief", href: "/admin/seo/brief", icon: "file" },
      { label: "SEO tasks", href: "/admin/seo/tasks", icon: "clipboard" },
    ],
  },
  { title: "Master admin", links: [{ label: "Users", href: "/admin/users", icon: "users" }, { label: "Activity log", href: "/admin/logs", icon: "clock" }] },
  { title: "Settings", links: [{ label: "Mega menu", href: "/admin/content/menu", icon: "menu" }, { label: "Company details", href: "/admin/content/site", icon: "settings" }] },
];
const extraLinks = [{ label: "New blog post", href: "/admin/posts/new", icon: "plus" }, { label: "New service", href: "/admin/services/new", icon: "plus" }];

type Props = { email: string; role: Role; local: boolean; logo: string; newEnquiries: number; children: React.ReactNode };

export default function AdminShell({ email, role, local, logo, newEnquiries, children }: Props) {
  // A marketing admin does not see pages that would not open.
  const groups = allGroups.map((g) => ({ ...g, links: g.links.filter((l) => role === "master" || !masterPages.includes(l.href)) })).filter((g) => g.links.length > 0);
  const allLinks = [...groups.flatMap((g) => g.links), ...extraLinks];
  const pathname = usePathname();
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const results = query.trim() ? allLinks.filter((l) => l.label.toLowerCase().includes(query.trim().toLowerCase())) : [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !(e.target as Element).closest?.("[contenteditable]")) {
        e.preventDefault();
        search.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setQuery("");
    router.push(href);
  };
  const signOut = async () => {
    await api("logout", { method: "POST" }).catch(() => {});
    window.location.href = "/admin/login";
  };
  // The most exact match wins, so /admin/seo/audit does not also mark /admin/seo.
  const current = groups
    .flatMap((g) => g.links.map((l) => l.href))
    .filter((href) => pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`)))
    .sort((a, b) => b.length - a.length)[0];
  const isCurrent = (href: string) => href === current;

  return (
    <div className="min-h-screen bg-cream text-slate-900 lg:pl-[264px]">
      {drawer && <button type="button" aria-label="Close menu" onClick={() => setDrawer(false)} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col bg-night text-white transition-transform ${drawer ? "" : "max-lg:-translate-x-full"}`}>
        <Link href="/admin" className="m-4 rounded-xl bg-white px-4 py-3" aria-label="Dashboard">
          {logo && <Image src={logo} alt="" width={834} height={310} sizes="130px" className="h-10 w-auto" />}
        </Link>
        <nav aria-label="Admin" className="grow overflow-y-auto px-3 pb-4">
          {groups.map((g) => (
            <div key={g.title} className="mt-4 first:mt-0">
              {g.title && <p className="px-3 pb-1.5 text-sm font-bold text-white/55">{g.title}</p>}
              <ul className="space-y-0.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setDrawer(false)}
                      aria-current={isCurrent(l.href) ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-colors ${isCurrent(l.href) ? "bg-brand text-white" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
                    >
                      <Icon name={l.icon} size={17} strokeWidth={2} />
                      {l.label}
                      {l.href === "/admin/enquiries" && newEnquiries > 0 && <span className="ml-auto rounded-full bg-white px-2 text-sm font-black text-brand">{newEnquiries}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3 border-t border-white/15 p-4">
          <span className="min-w-0 grow text-sm">
            <span className="block truncate text-white/80">{email}</span>
            {!local && <span className="block truncate font-bold text-white">{roleName(role)}</span>}
          </span>
          {!local && (
            <button type="button" onClick={signOut} aria-label="Sign out" title="Sign out" className="text-white/80 hover:text-white">
              <Icon name="logout" size={18} />
            </button>
          )}
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b border-slate-200 bg-cream px-5 lg:px-8">
        <button type="button" aria-label="Open menu" onClick={() => setDrawer(true)} className="lg:hidden"><Icon name="menu" size={24} /></button>
        <div className="relative ml-auto w-full max-w-[300px]">
          <Icon name="search" size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
          <input
            ref={search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) go(results[0].href);
              if (e.key === "Escape") setQuery("");
            }}
            placeholder="Go to page (Ctrl K)"
            aria-label="Go to page"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-[15px] focus:border-brand focus:outline-none"
          />
          {results.length > 0 && (
            <ul className="absolute inset-x-0 top-full mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
              {results.map((l) => (
                <li key={l.href}>
                  <button type="button" onClick={() => go(l.href)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left font-semibold hover:bg-blush hover:text-brand"><Icon name={l.icon} size={16} /> {l.label}</button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Link href="/" target="_blank" className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[15px] font-bold hover:border-slate-400 sm:inline-flex"><Icon name="external" size={15} /> View site</Link>
        <Link href="/admin/posts/new" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-[15px] font-bold text-white hover:bg-brand-dark"><Icon name="plus" size={16} /> New post</Link>
      </header>

      {local && (
        <p className="border-b border-brand/20 bg-blush px-5 py-3 text-[15px] lg:px-8">
          <strong>Test mode.</strong> Changes are saved only on this computer. Connect Supabase (see README) to use the admin panel on your live site.
        </p>
      )}
      <main className="mx-auto max-w-[1280px] overflow-visible! px-5 py-8 lg:px-8"><NoticeProvider><RoleProvider value={role}>{children}</RoleProvider></NoticeProvider></main>
    </div>
  );
}
