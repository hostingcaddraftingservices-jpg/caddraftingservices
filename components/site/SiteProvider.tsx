"use client";

import { createContext, useContext } from "react";
import type { SiteContent } from "@/lib/cms/types";

type Value = Pick<SiteContent, "site" | "menu" | "home">;

const SiteContext = createContext<Value | null>(null);

export default function SiteProvider({ value, children }: { value: Value; children: React.ReactNode }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

/** Content from the admin panel, for client components. Server components use getHome() and getSite(). */
export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used inside SiteProvider");
  return value;
}
