import { getContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { pageTitle } from "@/lib/ui";

export const generateMetadata = () => pageMetadata("/privacy-policy");

export default async function PrivacyPage() {
  const privacy = await getContent("privacy");
  return (
    <main className="wrap py-16 text-slate-900 lg:py-24">
      <h1 className={pageTitle}>{privacy.title}</h1>
      <div className="rich mt-10 max-w-[70ch]" dangerouslySetInnerHTML={{ __html: privacy.html }} />
    </main>
  );
}
