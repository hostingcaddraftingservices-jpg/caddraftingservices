import FillButton from "@/components/admin/FillButton";
import ItemList from "@/components/admin/ItemList";
import { requireAdmin } from "@/lib/admin-page";
import { listRows } from "@/lib/cms/store";

export default async function ServicesPage() {
  await requireAdmin();
  const services = await listRows("services", "admin");
  return (
    <>
    <ItemList
      title="Services"
      intro="Edit each service page and choose one of nineteen designs for it."
      table="services"
      newLabel="New service"
      items={services.map((s) => ({ id: s.id, title: s.title, slug: s.slug, category: s.category, image: s.image, status: s.status, scheduled: false, note: `design ${s.design}` }))}
    />
    {services.length > 0 && <FillButton />}
    </>
  );
}
