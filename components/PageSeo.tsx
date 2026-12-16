import AltTexts from "@/components/AltTexts";
import { getPageExtra } from "@/lib/cms";
import { jsonLd } from "@/lib/seo";

type Props = { path: string; schema?: object[]; children: React.ReactNode };

/** Adds structured data and image descriptions from Admin > Pages SEO to a public page. */
export default async function PageSeo({ path, schema = [], children }: Props) {
  const extra = await getPageExtra(path);
  const blocks = extra.autoSchema ? [...schema] : [];
  try {
    if (extra.schema) blocks.push(JSON.parse(extra.schema));
  } catch {
    // Only valid JSON can be saved. A value changed by hand in the database is skipped.
  }
  return (
    <>
      {blocks.map((block, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(block)} />)}
      <AltTexts alts={Object.fromEntries(extra.alts.map((a) => [a.src, a.alt]))}>{children}</AltTexts>
    </>
  );
}
