import Image from "@/components/SiteImage";
import { getHome } from "@/lib/cms";
import { h2Responsive } from "@/lib/ui";

export default async function GlobalPresence() {
  const { countries, trustItems } = await getHome();
  return (
    <section className="bg-cream px-[5%] py-[100px]">
      <div className="wrap">
        <div className="relative flex min-h-[500px] overflow-hidden rounded-3xl bg-[url(/images/world.avif)] bg-cover bg-center shadow-[0_20px_40px_#0000000f]">
          <div className="flex w-full flex-col items-center justify-center bg-mist/85 px-[30px] py-[50px] text-center text-ink">
            <h2 className={`mb-4 text-[2.8rem] font-bold tracking-[-.02em] ${h2Responsive}`}>Global Presence. Local Expertise.</h2>
            <p className="max-w-[650px] text-[1.15rem] leading-[1.6] text-slate-700 opacity-95 max-[769px]:text-base">
              We work while you sleep. Leverage our global time-zone advantage to accelerate your project delivery cycles
              seamlessly.
            </p>

            <ul className="mt-[35px] flex max-w-[950px] flex-wrap justify-center gap-3 max-[769px]:mt-[25px] max-[769px]:gap-2">
              {countries.map((country) => (
                <li
                  key={country.name}
                  className="flex items-center gap-2.5 rounded-full border border-line bg-white px-[18px] py-2 text-[.95rem] font-semibold tracking-[-.01em] text-ink shadow-[0_4px_15px_#0000000a] transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_8px_25px_#0000001a] max-[769px]:gap-2 max-[769px]:px-3.5 max-[769px]:py-1.5 max-[769px]:text-[.85rem]"
                >
                  <Image
                    src={country.flag}
                    alt=""
                    width={24}
                    height={24}
                    unoptimized
                    className="size-6 rounded-full object-cover shadow-[0_1px_3px_#00000026] max-[769px]:size-5"
                  />
                  {country.name}
                </li>
              ))}
            </ul>

            <ul className="mt-[25px] flex w-full max-w-[1000px] justify-evenly gap-6 rounded-2xl border border-line bg-white px-6 py-4 shadow-[0_12px_36px_#0000000f] max-[992px]:flex-col max-[992px]:gap-5 max-[992px]:p-6">
              {trustItems.map((item) => (
                <li key={item} className="flex flex-1 items-center justify-center gap-3 text-[1.3rem] font-semibold">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" aria-hidden>
                    <circle cx="12" cy="12" r="10" fill="#22c55e" />
                    <path d="M8 12L11 15L16 9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}