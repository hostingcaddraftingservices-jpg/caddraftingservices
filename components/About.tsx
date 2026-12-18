import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { getHome } from "@/lib/cms";
import { h2Responsive } from "@/lib/ui";

/** Section 3 of the home page: Warm Alabaster (#FAF7F2), set here directly.
 *  The rounded bottom curve still comes from .stack-sections on <main>. */
export default async function About() {
  const { aboutParagraphs, stats } = await getHome();
  return (
    <section id="about" data-align="left" className="relative bg-[#faf7f2] pt-[110px] pb-[90px]">
      <div className="pointer-events-none absolute inset-0 grid-paper-[30px] [--grid-line:#38383808]" />
      <div className="wrap relative grid gap-10 min-[992px]:grid-cols-[1.15fr_.85fr] min-[992px]:gap-[60px]">
        <Reveal>
          {/* Label: rounded corners (clip-path hata diya, warna radius kat jaata tha) */}
          <span className="mb-[25px] inline-block rounded-[10px] bg-brand px-5 py-2 text-[.85rem] font-extrabold tracking-[1.5px] text-white shadow-[0_4px_10px_#90000a33]">
            ABOUT CAD DRAFTING SERVICES (CDS)
          </span>
          <h2 style={{ textAlign: "left", marginInline: 0 }} className={`mb-[30px] text-left text-[3.2rem] leading-[1.15] font-black tracking-[-1px] text-ink ${h2Responsive}`}>
            Precision. Compliance. <br />
            <span className="text-brand">Global Scale.</span>
          </h2>
          <div style={{ marginInline: 0 }} className="space-y-5 text-left text-[1.1rem] leading-[1.8] text-slate-600 sm:text-justify">
            {aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="delay-200">
          <div className="grid h-full grid-cols-2 gap-0.5 overflow-hidden rounded-3xl border-2 border-line bg-line shadow-[0_20px_40px_-15px_#0000000f] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_#0000001a] min-[992px]:grid-rows-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group flex flex-col items-center justify-center bg-white px-5 py-[30px] text-center transition-all duration-300 ease-out-expo last:col-span-2 hover:z-2 hover:scale-102 hover:bg-brand hover:shadow-[0_10px_25px_-5px_#90000a40] min-[992px]:py-[45px]"
              >
                <div className="mb-[15px] flex size-12 items-center justify-center rounded-xl bg-brand/5 text-brand transition-all duration-300 group-hover:scale-108 group-hover:bg-white/20 group-hover:text-white">
                  <Icon name={stat.icon} size={22} strokeWidth={2.2} />
                </div>
                <h3 className="mb-2 text-[3.2rem] leading-none font-black tracking-[-1.5px] text-ink transition-colors duration-300 group-hover:text-white max-[481px]:text-[2.4rem]">
                  {stat.value}
                </h3>
                <p className="text-[.85rem] leading-[1.3] font-extrabold tracking-[.8px] text-slate-500 uppercase transition-colors duration-300 group-hover:text-white">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}