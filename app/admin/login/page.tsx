import Image from "@/components/SiteImage";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { getAdmin } from "@/lib/auth";
import { supabaseReady } from "@/lib/supabase";

export default async function LoginPage() {
  if ((await getAdmin()).ok) redirect("/admin");
  return (
    <main className="flex min-h-screen items-center justify-center bg-blush p-5 text-slate-900">
      <div className="w-full max-w-[420px] rounded-3xl border border-slate-200 bg-cream p-9">
        <Image src="/images/logo.webp" alt="CAD Drafting Services" width={834} height={310} sizes="150px" className="h-14 w-auto" />
        <h1 className="mt-7 text-[1.75rem] font-black tracking-[-0.03em]">Admin sign in</h1>
        {supabaseReady ? <LoginForm /> : <p className="mt-4 leading-[1.6] text-slate-600">The database is not connected yet. Add the Supabase keys to <code>.env.local</code>, as described in the README, and restart the website.</p>}
      </div>
    </main>
  );
}
