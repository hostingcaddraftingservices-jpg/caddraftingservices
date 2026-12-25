import { notFound } from "next/navigation";
import ContentEditor from "@/components/admin/ContentEditor";
import { requireAdmin } from "@/lib/admin-page";
import { getContent } from "@/lib/cms";
import { contentForms } from "@/lib/cms/schemas";
import type { ContentKey } from "@/lib/cms/types";
import { masterContent } from "@/lib/roles";

export default async function ContentPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  await requireAdmin(masterContent.includes(key) ? "master" : undefined);
  if (!Object.hasOwn(contentForms, key)) notFound();
  return <ContentEditor key={key} section={key as ContentKey} initial={await getContent(key as ContentKey)} />;
}
