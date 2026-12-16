"use client";

import { createContext, useContext } from "react";

const AltContext = createContext<Record<string, string>>({});

/** Image descriptions written under Admin > Pages SEO, by image address. */
export const useAlt = (src: string) => useContext(AltContext)[src];

export default function AltTexts({ alts, children }: { alts: Record<string, string>; children: React.ReactNode }) {
  return <AltContext.Provider value={alts}>{children}</AltContext.Provider>;
}
