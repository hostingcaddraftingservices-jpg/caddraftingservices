import Link from "next/link";
import Image from "@/components/SiteImage";
import { h2Responsive } from "@/lib/ui";

// Change the links to match your service pages.
const services = [
  {
    title: "Architectural BIM Services",
    description: "Detailed Revit models that bring design intent, documentation and coordination together in one data-rich model.",
    image: "/images/cad-to-bim-conversion-reduces-risk-5658e4b9.webp",
    href: "/services/architectural-bim-services",
  },
  {
    title: "MEP BIM Services",
    description: "Clash-free mechanical, electrical and plumbing models, coordinated with the structure for smooth installation on site.",
    image: "/images/mep-systems.webp",
    href: "/services/mep-bim-services",
  },
  {
    title: "Scan to BIM Services",
    description: "Point cloud laser scans converted into intelligent 3D BIM models for renovation, retrofit and as-built records.",
    image: "/images/scan-split.webp",
    href: "/services/scan-to-bim-services",
  },
  {
    title: "Architectural Drafting Services",
    description: "Precise 2D plans, elevations, sections and construction documents drafted to your standards and local codes.",
    image: "/images/draw-floor-plan.webp",
    href: "/services/architectural-drafting-services",
  },
  {
    title: "Shop Drawing Services",
    description: "Accurate, fabrication-ready shop drawings taken from BIM models, so contractors can build right the first time.",
    image: "/images/draw-rebar.webp",
    href: "/services/shop-drawing-services",
  },
  {
    title: "3D Rendering Services",
    description: "Photorealistic interior and exterior renders that help clients see, approve and sell a design before it is built.",
    image: "/images/render-dusk.webp",
    href: "/services/3d-rendering-services",
  },
];

export default function Services() {
  return (
    <section id="services" className="px-[5%] py-[100px]">
      <div className="wrap">
        <span className="mx-auto mb-4 block w-fit rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-xs font-bold tracking-[.15em] text-brand uppercase">
          What we do
        </span>
        <h2 className={`mb-5 bg-linear-135 from-brand to-brand-dark bg-clip-text text-center text-5xl leading-[1.3] font-extrabold text-transparent ${h2Responsive}`}>
          Our Core Pillars of Excellence
        </h2>
        <p className="mx-auto mb-[60px] max-w-[800px] text-center text-[1.2rem] leading-[1.6] text-muted">
          Comprehensive CAD and BIM solutions tailored for the global AEC industry.
        </p>

        <div className="grid gap-8 min-[641px]:grid-cols-2 min-[1025px]:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group relative flex flex-col rounded-[28px] border border-line bg-white p-3 shadow-[0_1px_2px_#0f172a08,0_8px_24px_-12px_#0f172a14] transition-all duration-500 ease-out-expo hover:border-brand/25 hover:shadow-[0_30px_60px_-20px_#d2042d40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {/* Red accent bar that grows along the top edge on hover */}
              <span className="pointer-events-none absolute top-0 left-1/2 z-10 h-[3px] w-0 -translate-x-1/2 rounded-full bg-linear-to-r from-brand-dark via-brand to-brand-dark transition-all duration-500 ease-out-expo group-hover:w-2/3 group-focus-visible:w-2/3" />

              {/* Image: the whole picture is shown (object-contain), with a blurred copy filling any empty space */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-limestone">
                <Image
                  src={s.image}
                  alt=""
                  aria-hidden
                  fill
                  sizes="60px"
                  className="scale-125 object-cover opacity-70 blur-2xl"
                />
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-contain transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                />

                {/* Soft shine that sweeps across on hover */}
                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 ease-out group-hover:left-[150%]" />

                {/* Red tint + "View details" pill that slide in on hover */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-brand/55 via-brand/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 rounded-full border border-white/40 bg-white/85 px-4 py-1.5 text-xs font-bold tracking-wide whitespace-nowrap text-brand opacity-0 shadow-lg backdrop-blur-md transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  View details
                </span>
              </div>

              {/* Text */}
              <div className="flex grow flex-col px-4 pt-5 pb-4">
                <span className="mb-3 h-[3px] w-8 rounded-full bg-brand/80 transition-all duration-500 ease-out-expo group-hover:w-14" />
                <h3 className="mb-3 text-[1.3rem] leading-[1.25] font-extrabold tracking-[-.4px] text-ink transition-colors duration-300 group-hover:text-brand">
                  {s.title}
                </h3>
                <p className="mb-7 text-[.98rem] leading-[1.65] text-slate-600">
                  {s.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
                  <span className="text-sm font-bold text-ink transition-colors duration-300 group-hover:text-brand">
                    Explore service
                  </span>
                  {/* Arrow circle: grid + place-items-center keeps the icon exactly in the middle */}
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white leading-none text-brand transition-all duration-500 ease-out-expo group-hover:border-brand group-hover:bg-brand group-hover:text-white group-hover:shadow-[0_0_0_6px_#d2042d1a] group-focus-visible:border-brand group-focus-visible:bg-brand group-focus-visible:text-white [&_svg]:block [&_svg]:shrink-0">
                    <span className="grid size-5 place-items-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}