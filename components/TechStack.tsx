import Image from "@/components/SiteImage";
import { getHome } from "@/lib/cms";
import { h2Responsive } from "@/lib/ui";

/** Section 2 of the home page: Limestone Cream (#EFEAE1), set here directly.
 *  The rounded bottom curve still comes from .stack-sections on <main>. */
export default async function TechStack() {
  const { tools } = await getHome();
  return (
    <section className="relative overflow-hidden bg-[#efeae1] bg-[url(/images/software-bg.webp)] bg-cover bg-center py-20 text-center bg-blend-overlay">
      <div className="absolute inset-0 bg-linear-to-b from-[#efeae1]/93 to-[#efeae1]/86" />
      <div className="wrap relative">
        <h2 className={`mb-[15px] text-[2.8rem] font-extrabold text-ink ${h2Responsive}`}>Industry-Standard Technology Stack</h2>
        <p className="mx-auto mb-[50px] max-w-[850px] text-[1.15rem] leading-[1.6] text-slate-600">
          CAD Drafting Services provides BIM Services, BIM Coordination, Scan to BIM, Revit modeling, clash detection, and
          Dedicated BIM Resources for architects, engineers, contractors, and construction firms.
        </p>
      </div>
      <div className="relative overflow-hidden py-[15px] [mask-image:linear-gradient(90deg,transparent_0%,#000_15%_85%,transparent_100%)]">
        {/* Four identical groups: the track moves by half its width, so wide screens never show a gap. */}
        <div className="flex w-max animate-marquee [animation-duration:90s]">
          {[0, 1, 2, 3].map((group) => (
            <div key={group} aria-hidden={group > 0} className="flex shrink-0 gap-10 pr-10">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex h-[95px] w-[180px] items-center justify-center rounded-[20px] border-2 border-line bg-white px-3 py-1.5 shadow-[0_8px_25px_#0000000f] transition-all duration-300 hover:-translate-y-1 hover:scale-102 hover:border-brand hover:shadow-[0_12px_30px_#90000a26]"
                >
                  <Image src={tool.image} alt={group ? "" : tool.name} width={600} height={149} sizes="180px" className="size-full object-contain" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}