import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import { getHome } from "@/lib/cms";
import { h2Responsive } from "@/lib/ui";

export default async function Standards() {
  const { standards } = await getHome();
  return (
    <section className="relative overflow-hidden bg-[#060913] pt-[100px] pb-[110px] max-[769px]:pt-[70px] max-[769px]:pb-20">
      <div className="pointer-events-none absolute inset-0 grid-paper-[50px] [--grid-line:#ffffff03]" />
      <div className="pointer-events-none absolute -top-[100px] -right-[100px] size-[700px] bg-[radial-gradient(circle,#de424a12_0%,transparent_65%)]" />
      <div className="wrap relative">
        <Reveal className="mx-auto mb-[65px] max-w-[700px] text-center">
          <Eyebrow className="text-[.8rem]">Trusted Frameworks</Eyebrow>
          <h2 className={`mb-[18px] text-[2.9rem] leading-[1.15] font-black tracking-[-1px] text-white ${h2Responsive}`}>
            Our Standards &amp; Compliance
          </h2>
          <p className="text-[1.1rem] leading-[1.75] text-slate-400">
            We build every project to meet the highest industry benchmarks, ensuring seamless alignment with required
            regulatory frameworks.
          </p>
        </Reveal>
        <Reveal className="delay-200">
          <ul className="grid gap-3.5 min-[401px]:grid-cols-2 min-[641px]:grid-cols-3">
            {standards.map((name) => (
              <li
                key={name}
                className="flex cursor-default items-center justify-center rounded-xl border border-white/10 bg-linear-135 from-brand to-brand-dark px-5 py-3.5 text-center text-[.88rem] font-semibold text-white shadow-[0_4px_14px_#d2042d4d] transition-all duration-300 hover:-translate-y-1 hover:border-coral/45 hover:scale-102 hover:bg-white hover:bg-none hover:text-coral hover:shadow-[0_12px_28px_#de424a2e] max-[1025px]:px-4 max-[1025px]:py-[11px] max-[1025px]:text-[.83rem]"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
