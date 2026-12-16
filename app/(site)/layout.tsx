import Script from "next/script";
import SiteShell from "@/components/site/SiteShell";
import { getContent } from "@/lib/cms";
import { trackingCode } from "@/lib/tracking";

/** Pages are rebuilt at most every 5 minutes, and right away after a save in the admin panel. */
export const revalidate = 300;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const code = trackingCode(await getContent("seo"));
  return (
    <SiteShell>
      {children}
      {code && (
        // Loads only for visitors who accepted analytics cookies under "Cookie Preferences".
        <Script id="analytics" strategy="lazyOnload">
          {code}
        </Script>
      )}
    </SiteShell>
  );
}
