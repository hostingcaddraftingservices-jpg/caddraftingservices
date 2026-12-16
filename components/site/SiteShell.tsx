import Footer from "@/components/Footer";
import Header from "@/components/site/Header";
import SiteProvider from "@/components/site/SiteProvider";
import SmoothScroll from "@/components/SmoothScroll";
import { getContent } from "@/lib/cms";

/** Header, footer, and shared content around every public page. */
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const [site, menu, home] = await Promise.all([getContent("site"), getContent("menu"), getContent("home")]);
  return (
    <SiteProvider value={{ site, menu, home }}>
      <SmoothScroll />
      <Header />
      {children}
      <Footer />
    </SiteProvider>
  );
}
