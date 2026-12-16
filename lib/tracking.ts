import type { SiteContent } from "@/lib/cms/types";

/** Script that loads the tracking tools set in the admin panel, only after the visitor accepted analytics cookies. */
export function trackingCode({ googleAnalyticsId, tagManagerId, metaPixelId, clarityId }: SiteContent["seo"]) {
  // Only well-formed IDs are used, so nothing else can get into the script.
  const valid = (id: string, format: RegExp) => (format.test(id.trim()) ? id.trim() : "");
  const ga = valid(googleAnalyticsId, /^G-[A-Z0-9]+$/);
  const gtm = valid(tagManagerId, /^GTM-[A-Z0-9]+$/);
  const pixel = valid(metaPixelId, /^\d{5,20}$/);
  const clarity = valid(clarityId, /^[a-z0-9]{5,20}$/);
  const parts = [
    ga && `load("https://www.googletagmanager.com/gtag/js?id=${ga}");window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${ga}");`,
    gtm && `dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});load("https://www.googletagmanager.com/gtm.js?id=${gtm}");`,
    pixel && `if(!window.fbq){var f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)};window._fbq=f;f.push=f;f.loaded=true;f.version="2.0";f.queue=[];load("https://connect.facebook.net/en_US/fbevents.js")}fbq("init","${pixel}");fbq("track","PageView");`,
    clarity && `window.clarity=window.clarity||function(){(clarity.q=clarity.q||[]).push(arguments)};load("https://www.clarity.ms/tag/${clarity}");`,
  ].filter(Boolean);
  if (!parts.length) return "";
  return `try{if(localStorage.getItem("analytics-consent")==="yes"){window.dataLayer=window.dataLayer||[];var load=function(u){var s=document.createElement("script");s.async=true;s.src=u;document.head.appendChild(s)};${parts.join("")}}}catch(e){}`;
}
