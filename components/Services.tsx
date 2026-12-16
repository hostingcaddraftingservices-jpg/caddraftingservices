import Link from "next/link";
import Image from "@/components/SiteImage";
import { getHome } from "@/lib/cms";
import { h2Responsive } from "@/lib/ui";

export default async function Services() {
  const { services } = await getHome();
  return (
    <section id="services" className="px-[5%] py-[100px]">
      <div className="wrap">
        <h2 className={`mb-[15px] bg-linear-135 from-[#ff4d4d] to-brand bg-clip-text text-center text-[2.6rem] font-black tracking-[-.8px] text-transparent ${h2Responsive}`}>
          Our Core Pillars of Excellence
        </h2>
        <p className="mx-auto mb-[60px] max-w-[800px] text-center text-[1.2rem] leading-[1.6] text-muted">
          Comprehensive CAD and BIM solutions tailored for the global AEC industry.
        </p>

        {/* The rotating conic gradient shows through the 3px padding as an animated border. */}
        <div className="relative overflow-hidden rounded-[19px] bg-slate-400 p-[3px]">
          <div className="pointer-events-none absolute -top-1/2 -left-1/2 size-[200%] animate-rotate-border bg-[conic-gradient(transparent_20%,#c90428_40%,#ff333d_50%,#c90428_60%,transparent_80%)]" />
          <div className="relative grid gap-[1.5px] overflow-hidden rounded-2xl bg-slate-300 min-[641px]:grid-cols-2 min-[1025px]:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group relative flex min-h-[350px] flex-col overflow-hidden bg-white px-10 py-[60px] max-[641px]:min-h-0 max-[641px]:px-[25px] max-[641px]:py-10"
              >
                <div className="absolute inset-0 scale-106 opacity-0 grayscale transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                  <Image src={s.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                  <div className="absolute inset-0 bg-linear-to-b from-black/60 to-black/95" />
                </div>
                <div className="relative flex grow flex-col">
                  <h3 className="mb-[15px] min-h-15 font-[system-ui] text-2xl leading-[1.25] font-extrabold tracking-[-.5px] text-brand uppercase transition-colors duration-400 group-hover:text-white group-focus-visible:text-white max-[641px]:min-h-0">
                    {s.title}
                  </h3>
                  <p className="mb-5 min-h-[5.1rem] text-[1.05rem] leading-[1.6] text-slate-600 transition-colors duration-400 group-hover:text-slate-300 group-focus-visible:text-slate-300 max-[641px]:min-h-0">
                    {s.description}
                  </p>
                  <div className="mt-auto max-[641px]:mt-[15px]">
                    <span className="mb-2 block text-[.85rem] font-bold tracking-[.5px] text-slate-500 uppercase transition-colors duration-400 group-hover:text-slate-300 group-focus-visible:text-slate-300">
                      Includes:
                    </span>
                    <div className="flex h-[135px] flex-wrap content-start gap-2 max-[641px]:h-auto">
                      {s.includes.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#fecaca] bg-[#fff5f5] px-3.5 py-[5px] text-[.76rem] font-bold text-[#c90327] transition-all duration-300 group-hover:border-brand/55 group-hover:bg-brand/20 group-hover:text-[#ffcbd0] group-hover:shadow-[0_0_8px_#c9042840] group-focus-visible:border-brand/55 group-focus-visible:bg-brand/20 group-focus-visible:text-[#ffcbd0] min-[481px]:whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
