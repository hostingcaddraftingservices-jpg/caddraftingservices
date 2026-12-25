import { adminRoute } from "@/lib/api";
import { fillServices } from "@/lib/cms/store";

export const maxDuration = 60;

/** Adds dummy data to the empty sections of all services. */
export const POST = adminRoute(async () => ({ changed: await fillServices() }), { role: "master" });
