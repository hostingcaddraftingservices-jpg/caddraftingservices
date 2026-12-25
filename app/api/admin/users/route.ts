import { z } from "zod";
import { adminRoute } from "@/lib/api";
import { userError } from "@/lib/cms/activity";
import { StoreError } from "@/lib/cms/store";
import { adminClient, canCreateLogins, serviceClient, supabaseReady } from "@/lib/supabase";

const input = z.object({
  email: z.email("enter a valid email address").max(200).transform((v) => v.toLowerCase()),
  name: z.string().trim().max(120),
  role: z.enum(["master", "marketing"]),
  password: z.string().max(72),
});

/** Gives a person access. The login is created here, or taken from Supabase > Authentication when it exists already. */
export const POST = adminRoute(async (request) => {
  if (!supabaseReady) throw new StoreError("Supabase is not connected.", 503);
  const { password, ...person } = input.parse(await request.json());
  const db = await adminClient();
  const found = await db.rpc("admin_user_id", { p_email: person.email });
  if (found.error) userError(found.error);

  let id = found.data as string | null;
  let created = false;
  if (!id) {
    if (!canCreateLogins) throw new StoreError("This email has no login yet. Add it in Supabase > Authentication > Users > Add user, then try again here.", 400);
    if (password.length < 10) throw new StoreError("Password: use at least 10 characters.", 400);
    const { data, error } = await serviceClient().auth.admin.createUser({ email: person.email, password, email_confirm: true });
    if (error || !data.user) throw new StoreError(`The login was not created: ${error?.message ?? "unknown reason"}`, 400);
    id = data.user.id;
    created = true;
  }
  const { error } = await db.from("admins").insert({ user_id: id, ...person });
  if (error) {
    if (created) await serviceClient().auth.admin.deleteUser(id);
    userError(error);
  }
  return { created };
}, { role: "master" });
