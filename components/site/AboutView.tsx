import Icon from "@/components/Icon";
import { AdvantageCards, BlueprintCta, ExactPage, HeroWide, Intro, Steps } from "@/components/service/exact/sections";
import type { about as aboutContent, home } from "@/lib/cms/default-content";

type About = typeof aboutContent;
/** The same page width as the service pages. */
const wrap = "wrap";
const grid = "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";

/** The About Us page, made from the sections of the service pages so both look the same. */
export default function AboutView({ about, stats, phone }: { about: About; stats: typeof home.stats; phone: string }) {
  const { hero, story, mission, vision, values, process, closing } = about;
  const goals = [{ ...mission, d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 12h.01" }, { ...vision, d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" }].filter((g) => g.title);

  return (
    <ExactPage flat>
      <HeroWide hero={{ eyebrow: hero.label, title: hero.title, text: hero.text, image: hero.image, points: [], inputsLabel: "", inputs: [], before: "", beforeLabel: "", afterLabel: "" }} service="About Us" trail={[{ label: "Home", href: "/" }]} phone={phone} buttons={hero.buttons} />

      {stats.length > 0 && (
        <section data-keep-bg="ink" className="py-12 text-white lg:py-16" style={{ backgroundColor: "#0f172a", backgroundImage: `radial-gradient(70% 140% at 100% 100%, rgba(210,4,45,.45), transparent 60%), ${grid}, linear-gradient(#0f172a, #0f172a)`, backgroundSize: "auto, 48px 48px, 48px 48px, auto" }}>
          <h2 className="sr-only">Our numbers</h2>
          <ul className={`${wrap} flex flex-wrap justify-center gap-x-6 gap-y-10`}>
            {stats.map((s, i) => (
              <li key={i} className="flex min-w-[150px] flex-1 flex-col items-center text-center">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white"><Icon name={s.icon} size={22} /></span>
                <strong className="mt-4 text-[34px] leading-none font-extrabold text-white lg:text-[44px]">{s.value}</strong>
                <span className="mt-2 text-[15px] text-white/80">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Intro intro={{ title: story.title, text: story.text, image: story.image }} label={story.label} buttons={story.buttons} />

      {goals.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className={`${wrap} grid gap-6 ${goals.length > 1 ? "md:grid-cols-2" : ""}`}>
            {goals.map((g, i) => (
              <div key={i} className={`relative overflow-hidden rounded-[22px] p-8 lg:p-11 ${i === 0 ? "bg-linear-to-br from-brand to-brand-dark" : "bg-[#0f172a]"}`}>
                <span aria-hidden className="absolute inset-0" style={{ backgroundImage: grid, backgroundSize: "40px 40px" }} />
                <div className="relative">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-brand">
                    <svg aria-hidden width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={g.d} /></svg>
                  </span>
                  <h2 className="mt-6 text-[26px]/[1.25] font-extrabold text-white! lg:text-[32px]/[1.2]">{g.title}</h2>
                  <p className="mt-3 text-[16px]/[27px] whitespace-pre-line text-white/90 lg:text-[17px]/[29px]">{g.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <AdvantageCards benefits={{ ...values, items: values.items.map((v) => ({ ...v, image: v.image || undefined })) }} label={values.label} />
      <Steps process={process} />
      {/* Always shown. An empty title falls back to a short one. */}
      <BlueprintCta closing={{ ...closing, title: closing.title || "Let's Talk About Your Project" }} buttons={closing.buttons.length ? closing.buttons : [{ label: "Contact Us", href: "/contact-us" }]} />
    </ExactPage>
  );
}
