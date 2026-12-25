import { adminRoute } from "@/lib/api";
import { importDefaults } from "@/lib/cms/store";

export const POST = adminRoute(async () => importDefaults(), { role: "master" });
