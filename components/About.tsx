import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { getHome } from "@/lib/cms";
import { h2Responsive } from "@/lib/ui";

export default async function About() {
  const { aboutParagraphs, stats } = await getHome();
  return (
    <section id="about" className="relative bg-[radial-gradient(circle_at_100%_0,#de424a0a_0%,transparent_40%)] pt-[110px] pb-[90px]">
      <div className="pointer-events-none absolute inset-0 grid-paper-[30px] [--grid-line:#0f172a05]" />
      <div className="wrap relative grid gap-10 min-[992px]:grid-cols-[1.15fr_.85fr] min-[992px]:gap-[60px]">
        <Reveal>
          <span className="mb-[25px] inline-block bg-coral py-2 pr-[25px] pl-4 text-[.85rem] font-extrabold tracking-[1.5px] text-white shadow-[0_4px_10px_#de424a40] [clip-path:polygon(0_0,calc(100%-12px)_0,100%_100%,0_100%)]">
            ABOUT CAD DRAFTING SERVICES (CDS)
          </span>
          <h2 className={`mb-[30px] text-[3.2rem] leading-[1.15] font-black tracking-[-1px] text-slate-900 ${h2Responsive}`}>
            Precision. Compliance. <br />
            <span className="text-coral">Global Scale.</span>
          </h2>
          <div className="space-y-5 text-justify text-[1.1rem] leading-[1.8] text-slate-600">
            {aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="delay-200">
          <div className="grid h-full grid-cols-2 gap-0.5 overflow-hidden rounded-3xl border-2 border-slate-300 bg-slate-300 shadow-[0_20px_40px_-15px_#0000001a] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_#d2042d26] min-[992px]:grid-rows-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group flex flex-col items-center justify-center bg-blush px-5 py-[30px] text-center transition-all duration-300 ease-out-expo last:col-span-2 hover:z-2 hover:scale-102 hover:bg-brand hover:shadow-[0_10px_25px_-5px_#d2042d4d] min-[992px]:py-[45px]"
              >
                <div className="mb-[15px] flex size-12 items-center justify-center rounded-xl bg-coral/5 text-coral transition-all duration-300 group-hover:scale-108 group-hover:bg-white/20 group-hover:text-white">
                  <Icon name={stat.icon} size={22} strokeWidth={2.2} />
                </div>
                <h3 className="mb-2 text-[3.2rem] leading-none font-black tracking-[-1.5px] text-slate-900 transition-colors duration-300 group-hover:text-white max-[481px]:text-[2.4rem]">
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
