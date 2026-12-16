import MediaLibrary from "@/components/admin/MediaLibrary";
import { requireAdmin } from "@/lib/admin-page";
import { listMedia } from "@/lib/cms/media";

export default async function MediaPage() {
  await requireAdmin();
  return <MediaLibrary initial={await listMedia()} />;
}
