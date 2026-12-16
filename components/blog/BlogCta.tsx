import Link from "next/link";
import Image from "@/components/SiteImage";
import { blogWrap, btnPrimary, lead, sectionTitle } from "@/lib/ui";

export default function BlogCta() {
  return (
    <section className="relative isolate overflow-hidden bg-brand py-20 text-white">
      <Image
        src="/images/services/cad.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[50%_35%] opacity-35 mix-blend-screen grayscale invert"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand via-brand/80 to-transparent" />
      <div className={blogWrap}>
        <h2 className={`max-w-[640px] ${sectionTitle}`}>Looking for custom VDC resources?</h2>
        <p className={`mt-4 max-w-[560px] text-white/90 ${lead}`}>
          Get in touch with our team to secure dedicated BIM coordinators or request custom case study packages.
        </p>
        <Link href="/#contact" className={`${btnPrimary} mt-8 bg-night bg-none`}>Connect with VDC leads</Link>
      </div>
    </section>
  );
}
