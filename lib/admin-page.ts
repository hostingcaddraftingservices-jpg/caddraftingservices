import "server-only";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";

/** Every admin page calls this first. Layouts are not re-checked on navigation, so pages check too. */
export async function requireAdmin(role?: "master") {
  const admin = await getAdmin();
  if (!admin.ok) redirect("/admin/login");
  if (role === "master" && admin.role !== "master") redirect("/admin");
  return admin;
}
