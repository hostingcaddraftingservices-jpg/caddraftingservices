import Link from "next/link";
import { btnPrimary, lead, pageTitle } from "@/lib/ui";

export default function NotFound() {
  return (
    <main className="wrap min-h-[60vh] py-24 text-slate-900">
      <h1 className={pageTitle}>This page is not on the drawing</h1>
      <p className={`mt-5 max-w-[50ch] text-slate-600 ${lead}`}>The address may have changed, or the page was removed. Start from the home page or search for what you need.</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link href="/" className={btnPrimary}>Go to home page</Link>
        <Link href="/search" className="font-bold text-brand underline underline-offset-4">Search the site</Link>
      </div>
    </main>
  );
}
