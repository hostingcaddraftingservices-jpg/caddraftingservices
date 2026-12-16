import SectionHeader from "@/components/SectionHeader";
import { getHome } from "@/lib/cms";

const starPath =
  "M12 .587l3.668 7.431 8.2 1.191-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.209l8.2-1.191L12 .587z";

function Stars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="mb-5 flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width="18" height="18" viewBox="0 0 24 24" aria-hidden>
          <path d={starPath} fill={rating >= n ? "#fbbf24" : rating > n - 1 ? "url(#half-star)" : "#c0bfbf"} />
        </svg>
      ))}
    </div>
  );
}

export default async function Testimonials() {
  const { testimonials } = await getHome();
  return (
    <section className="overflow-hidden bg-blush py-[100px]">
      <div className="wrap">
        <SectionHeader
          eyebrow="Testimonials"
          title="What Our"
          accent="Clients Say"
          subtitle="Hear from leading architects, engineers, and general contractors who rely on our high-precision CAD and BIM outsourcing solutions."
        />
      </div>

      <svg className="absolute size-0" aria-hidden>
        <linearGradient id="half-star">
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#e2e8f0" />
        </linearGradient>
      </svg>

      <div className="group mt-[35px] overflow-hidden py-[15px] [mask-image:linear-gradient(90deg,transparent_0%,#000_12%_88%,transparent_100%)]">
        <div className="flex w-max animate-marquee-fast group-hover:[animation-play-state:paused]">
          {[0, 1].map((group) => (
            <div key={group} aria-hidden={group > 0} className="flex shrink-0 gap-[30px] pr-[30px]">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="flex w-[420px] flex-col rounded-[20px] border border-black/5 bg-white p-[35px] shadow-[0_10px_30px_#00000008] transition-all duration-300 ease-out-expo hover:-translate-y-[5px] hover:border-brand/15 hover:shadow-[0_20px_40px_#d2042d0f] max-[481px]:w-[85vw] max-[481px]:p-6"
                >
                  <blockquote className="mb-[25px] grow text-[.98rem] leading-[1.75] text-slate-600 italic">
                    &quot;{t.quote}&quot;
                  </blockquote>
                  <Stars rating={Number(t.rating) || 5} />
                  <figcaption className="border-t border-slate-100 pt-[15px]">
                    <div className="border-l-3 border-brand pl-3">
                      <div className="mb-0.5 text-[.95rem] leading-[1.2] font-bold text-slate-900">{t.name}</div>
                      <div className="text-[.8rem] text-slate-500">{t.role}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
