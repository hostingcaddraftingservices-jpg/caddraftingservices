import { z } from "zod";
import { adminRoute } from "@/lib/api";
import { logEvent, userError } from "@/lib/cms/activity";
import { StoreError } from "@/lib/cms/store";
import { adminClient, canCreateLogins, serviceClient } from "@/lib/supabase";

type Params = { id: string };
const input = z.object({
  name: z.string().trim().max(120).optional(),
  role: z.enum(["master", "marketing"]).optional(),
  active: z.boolean().optional(),
  password: z.string().min(10, "use at least 10 characters").max(72).optional(),
});

const asId = (id: string) => {
  if (!z.uuid().safeParse(id).success) throw new StoreError("Not found.", 404);
  return id;
};

/** Changes the name, role, access, or password of one person. */
export const POST = adminRoute<Params>(async (request, params, admin) => {
  const id = asId(params.id);
  const { password, ...values } = input.parse(await request.json());
  if (id === admin.id && (values.role !== undefined || values.active !== undefined)) throw new StoreError("You cannot change your own role or access. Ask another master admin.", 400);
  const db = await adminClient();
  // Only people of this panel: never any other account of the project.
  const { data: person, error: readError } = await db.from("admins").select("email").eq("user_id", id).maybeSingle();
  if (readError) userError(readError);
  if (!person) throw new StoreError("This person no longer has access.", 404);

  if (Object.keys(values).length) {
    const { error } = await db.from("admins").update(values).eq("user_id", id);
    if (error) userError(error);
  }
  if (password) {
    if (!canCreateLogins) throw new StoreError("Add SUPABASE_SERVICE_ROLE_KEY to set passwords here.", 503);
    const { error } = await serviceClient().auth.admin.updateUserById(id, { password });
    if (error) throw new StoreError(`The password was not changed: ${error.message}`, 400);
    await logEvent("password", person.email ?? "");
  }
}, { role: "master" });

/** Takes the access away. The login itself stays in Supabase, but it opens nothing. */
export const DELETE = adminRoute<Params>(async (_request, params, admin) => {
  const id = asId(params.id);
  if (id === admin.id) throw new StoreError("You cannot remove yourself.", 400);
  const { error } = await (await adminClient()).from("admins").delete().eq("user_id", id);
  if (error) userError(error);
}, { role: "master" });
