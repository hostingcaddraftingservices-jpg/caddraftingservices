import type { Metadata } from "next";
import localFont from "next/font/local";
import { getContent } from "@/lib/cms";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
});


export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContent("seo");
  const { alternates: _, ...base } = buildMetadata({ title: seo.title, description: seo.description, path: "/", image: seo.ogImage });
  return {
    metadataBase: new URL(SITE_URL),
    ...base,
    verification: {
      google: seo.googleVerification || undefined,
      other: seo.bingVerification ? { "msvalidate.01": seo.bingVerification } : undefined,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-cream font-sans text-ink">{children}</body>
    </html>
  );
}
