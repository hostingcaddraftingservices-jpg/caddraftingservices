import Script from "next/script";
import SiteShell from "@/components/site/SiteShell";
import { getContent } from "@/lib/cms";

/** Pages are rebuilt at most every 5 minutes, and right away after a save in the admin panel. */
export const revalidate = 300;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { googleAnalyticsId } = await getContent("seo");
  const id = /^G-[A-Z0-9]+$/.test(googleAnalyticsId) ? googleAnalyticsId : "";
  return (
    <SiteShell>
      {children}
      {id && (
        // Loads only for visitors who accepted analytics cookies under "Cookie Preferences".
        <Script id="analytics" strategy="lazyOnload">
          {`try{if(localStorage.getItem("analytics-consent")==="yes"){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${id}";document.head.appendChild(s);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${id}")}}catch(e){}`}
        </Script>
      )}
    </SiteShell>
  );
}
