import Image from "@/components/SiteImage";
import { blogWrap } from "@/lib/ui";

type Props = { image: string; alt?: string; whole?: boolean; children: React.ReactNode };

/**
 * Text on the left, picture on the right. Used by both blog pages.
 * Normally the picture is slanted and runs to the edge of the screen. With `whole` it is shown uncropped, so text inside a cover stays readable.
 */
export default function BlogHero({ image, alt = "", whole = false, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-linear-120 from-cream to-blush text-slate-900">
      <div className="pointer-events-none absolute inset-0 grid-paper-[40px] [--grid-line:#c904280d]" />
      {whole && image && <span aria-hidden className="absolute inset-y-0 right-0 w-[30%] bg-brand [clip-path:polygon(34%_0,100%_0,100%_100%,0_100%)] max-lg:hidden" />}
      <div className={`${blogWrap} relative py-12 lg:min-h-[420px] lg:py-14 ${whole && image ? "grid items-center gap-9 lg:grid-cols-2 lg:gap-14" : "flex flex-col justify-center"}`}>
        <div className={whole ? "" : "lg:w-[54%]"}>{children}</div>
        {whole && image && (
          <div className="relative aspect-[1.91] overflow-hidden rounded-xl bg-white shadow-[0_24px_50px_-18px_#26252580]">
            <Image src={image} alt={alt} fill priority sizes="(max-width: 1024px) 100vw, 660px" className="object-cover" />
          </div>
        )}
      </div>
      {!whole && image && (
        <div className="relative h-[230px] sm:h-[340px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%]">
          <span aria-hidden className="absolute inset-0 bg-brand [clip-path:polygon(0_14%,100%_0,100%_100%,0_100%)] lg:-left-4 lg:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 [clip-path:polygon(0_17%,100%_3%,100%_100%,0_100%)] lg:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]">
            <Image src={image} alt={alt} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </div>
      )}
    </section>
  );
}
