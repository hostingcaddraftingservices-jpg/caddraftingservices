import Link from "next/link";
import QuoteForm from "@/components/service/exact/QuoteForm";
import { BlueprintCta, ExactPage } from "@/components/service/exact/sections";
import Image from "@/components/SiteImage";
import type { engagement } from "@/lib/cms/default-content";
import { engagementPages, engagementUrl } from "@/lib/engagement-pages";
import { telHref } from "@/lib/ui";

/* DESIGN of the engagement pages. Every section is one function below. Change the order at the bottom of this file, in EngagementView.
   The texts are not here: they are in Admin > Engagement Models. */

type Content = typeof engagement;
type Key = (typeof engagementPages)[number]["key"];

const grid = "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";
const h2 = "text-[30px]/[1.18] font-extrabold text-slate-900! lg:text-[40px]/[1.15]";
/** Two people, building, document, and clock: one for each model. */
const icons: Record<Key, string> = {
  cadTeams: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.3a6.5 6.5 0 0 1 3.5 5.7",
  bimTeams: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
  projectBased: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  hourlyBased: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2",
};
/** Pulls a block up over the dark section. Set as a style, because the "wrap" class resets margins. */
const overlap = { marginTop: "clamp(-150px, -11vw, -96px)" };
const tick = "M5 12.5l4.5 4.5L19 7.5";
const number = (i: number) => String(i + 1).padStart(2, "0");
const arrow = "M5 12h14M13 6l6 6-6 6";

const Svg = ({ d, size = 26, width = 1.8 }: { d: string; size?: number; width?: number }) => (
  <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const Bar = () => <span aria-hidden className="mt-5 block h-[3px] w-14 rounded-full bg-brand" />;

/* ---------- 1. Top section: dark, with a picture ---------- */
function Hero({ top, crumb, children }: { top: Content["overview"]; crumb: string; children?: React.ReactNode }) {
  return (
    <section className="bg-white">
      <div
        className={`pt-12 text-white lg:pt-16 ${children ? "pb-36 lg:pb-52" : "pb-16 lg:pb-24"}`}
        style={{ backgroundColor: "#0f172a", backgroundImage: `radial-gradient(60% 90% at 0% 100%, rgba(210,4,45,.5), transparent 65%), radial-gradient(45% 80% at 100% 0%, rgba(210,4,45,.28), transparent 65%), ${grid}`, backgroundSize: "auto, auto, 48px 48px, 48px 48px" }}
      >
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
            <ol className="flex flex-wrap [&>li+li]:before:mx-2 [&>li+li]:before:content-['/']">
              <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
              {crumb && <li><Link href="/engagement-models" className="hover:text-white hover:underline">Engagement Models</Link></li>}
              <li aria-current="page">{crumb || "Engagement Models"}</li>
            </ol>
          </nav>
          <div className={`mt-8 grid items-center gap-10 lg:gap-16 ${top.image ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" : ""}`}>
            <div>
              {top.label && <p className="text-[14px] font-bold tracking-[1.6px] uppercase">{top.label}</p>}
              <h1 className="mt-3 text-[34px]/[1.12] font-extrabold text-white! md:text-[44px]/[1.1] lg:text-[54px]/[1.08]">{top.title}</h1>
              <Bar />
              <p className="mt-5 max-w-[600px] text-[17px]/[29px] whitespace-pre-line text-white/85 lg:text-[18px]/[30px]">{top.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {top.buttons.map((b, i) => (
                  <Link key={i} href={b.href || "#contact"} className={`inline-flex h-13 items-center gap-2.5 rounded-full px-7 text-[16px] font-bold text-white! transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white ${i === 0 ? "bg-brand hover:bg-brand-dark" : "border border-white/40 hover:border-white hover:bg-white/10"}`}>
                    {b.label} {i === 0 && <Svg d={arrow} size={18} width={2.4} />}
                  </Link>
                ))}
              </div>
            </div>
            {top.image && (
              <div className="relative">
                <span aria-hidden className="absolute -top-3 -right-3 h-2/3 w-2/3 rounded-tr-[32px] border-t-[3px] border-r-[3px] border-brand" />
                <div className="relative aspect-16/10 overflow-hidden rounded-[24px] bg-white/10">
                  <Image src={top.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {children && <div className="relative pb-14 lg:pb-20" style={overlap}><div className="wrap">{children}</div></div>}
    </section>
  );
}

/* ---------- 2. "When it fits": three numbered cards that overlap the top section ---------- */
const WhenItFits = ({ title, points }: { title: string; points: string[] }) => (
  <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
    <div className="relative bg-linear-to-br from-brand to-brand-dark p-7 lg:flex lg:flex-col lg:justify-center lg:p-10">
      <span aria-hidden className="absolute inset-0" style={{ backgroundImage: grid, backgroundSize: "40px 40px" }} />
      <h2 className="relative text-[28px]/[1.2] font-extrabold text-white! lg:text-[36px]/[1.15]">{title}</h2>
      <span aria-hidden className="relative mt-4 block h-[3px] w-14 rounded-full bg-white" />
    </div>
    <ul className="grid divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
      {points.map((point, i) => (
        <li key={i} className="group p-7 transition-colors duration-300 hover:bg-slate-100 lg:p-9">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white"><Svg d={tick} size={22} width={2.8} /></span>
          <p className="mt-5 text-[18px]/[27px] font-bold text-slate-900">{point}</p>
        </li>
      ))}
    </ul>
  </div>
);

/* ---------- 3. "How it works": picture on the left, steps along a red line on the right ---------- */
const HowItWorks = ({ title, image, steps }: { title: string; image: string; steps: { title: string; text: string }[] }) => (
  <section id="steps" className="scroll-mt-8 bg-slate-100 py-14 lg:py-[88px]">
    <div className="wrap">
      <div className={`grid gap-10 lg:gap-16 ${image ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" : ""}`}>
        {image && (
          <div className="relative min-h-[320px] overflow-hidden rounded-[28px] bg-slate-300">
            <Image src={image} alt="" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
            <span aria-hidden className="absolute inset-0 bg-linear-to-t from-[#0f172a] via-[#0f172a]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 lg:p-10">
              <h2 className="text-[32px]/[1.15] font-extrabold text-white! lg:text-[46px]/[1.1]">{title}</h2>
              <Bar />
            </div>
          </div>
        )}
        <div>
          {!image && <><h2 className={h2}>{title}</h2><Bar /></>}
          <ol className={image ? "" : "mt-9"}>
            {steps.map((step, i) => (
              <li key={i} className="group relative flex gap-5 pb-5 last:pb-0 lg:gap-7">
                {i < steps.length - 1 && <span aria-hidden className="absolute top-14 bottom-0 left-[27px] w-0.5 bg-brand/25" />}
                <span aria-hidden className="relative flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-brand bg-white text-[18px] font-extrabold text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">{number(i)}</span>
                <div className="grow rounded-[20px] border border-slate-200 bg-white p-6 transition-colors duration-300 group-hover:border-brand lg:p-7">
                  <h3 className="text-[20px]/[1.3] font-extrabold text-slate-900! lg:text-[22px]/[1.3]">{step.title}</h3>
                  <p className="mt-2 text-[16px]/[26px] text-slate-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);

/* ---------- 4. Cards of the engagement models, with their picture ---------- */
const ModelCards = ({ content, keys }: { content: Content; keys: Key[] }) => (
  <ul className={`grid gap-6 md:grid-cols-2 lg:gap-8 ${keys.length === 3 ? "lg:grid-cols-3" : ""}`}>
    {engagementPages.filter((p) => keys.includes(p.key)).map(({ key, slug }) => (
      <li key={key}>
        <Link href={engagementUrl(slug)} className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white transition-[border-color,translate] duration-500 hover:-translate-y-1.5 hover:border-brand motion-reduce:transition-none">
          <span className="relative block aspect-16/8 overflow-hidden bg-slate-300">
            {content[key].image && <Image src={content[key].image} alt="" fill sizes="(max-width: 768px) 100vw, 680px" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />}
            <span aria-hidden className="absolute inset-0 bg-linear-to-t from-[#0f172a]/70 to-transparent" />
          </span>
          <span className="flex grow flex-col px-7 pb-8 lg:px-9 lg:pb-9">
            <span className="relative -mt-8 flex size-16 items-center justify-center rounded-2xl border-4 border-white bg-brand text-white"><Svg d={icons[key]} /></span>
            <strong className="mt-5 text-[24px]/[1.25] font-extrabold text-slate-900">{content[key].title}</strong>
            <span className="mt-3 mb-7 text-[16px]/[27px] text-slate-600">{content[key].excerpt}</span>
            <span className="mt-auto inline-flex items-center gap-2 font-bold text-brand">View details <span className="transition-transform duration-300 group-hover:translate-x-1"><Svg d={arrow} size={18} width={2.4} /></span></span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

/* ---------- 5. Overview page only: when each model fits, side by side ---------- */
const Compare = ({ content }: { content: Content }) => (
  <section
    // The site gives every section a light colour. "data-keep-bg" and the dark last layer of the picture keep this one dark.
    data-keep-bg="ink"
    className="relative overflow-hidden py-14 lg:py-[88px]"
    style={{ backgroundColor: "#0f172a", backgroundImage: `radial-gradient(60% 90% at 100% 100%, rgba(210,4,45,.4), transparent 65%), ${grid}, linear-gradient(#0f172a, #0f172a)`, backgroundSize: "auto, 48px 48px, 48px 48px, auto" }}
  >
    <div className="wrap">
      <h2 className={`${h2} text-white!`}>{content.cadTeams.fitsTitle}</h2>
      <Bar />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {engagementPages.map(({ key }) => (
          <li key={key} className="rounded-[24px] border border-white/15 bg-white/5 p-6 transition-colors duration-300 hover:border-brand hover:bg-white/10 lg:p-7">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-brand text-white"><Svg d={icons[key]} size={22} /></span>
            <h3 className="mt-5 text-[20px]/[1.3] font-extrabold text-white!">{content[key].title}</h3>
            <ul className="mt-5 space-y-3.5 border-t border-white/15 pt-5">
              {content[key].goodFor.map((point, i) => (
                <li key={i} className="flex gap-3 text-[16px]/[24px] text-white/85"><span className="mt-1 shrink-0 text-white"><Svg d={tick} size={16} width={3} /></span>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ---------- 6. Form, with phone and email from Admin > Company details ---------- */
const FormSection = ({ title, text, contacts }: { title: string; text: string; contacts: { label: string; value: string; href: string; icon: string }[] }) => (
  <section id="contact" className="scroll-mt-24 bg-slate-100 py-14 lg:py-[88px]">
    <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
      <div className="lg:pt-6">
        <h2 className={h2}>{title}</h2>
        <Bar />
        <p className="mt-5 max-w-[520px] text-[17px]/[29px] whitespace-pre-line text-slate-600">{text}</p>
        <ul className="mt-8 space-y-4">
          {contacts.filter((c) => c.value).map((c) => (
            <li key={c.label}>
              <a href={c.href} className="group flex items-center gap-4 rounded-[20px] border border-slate-200 bg-white p-5 transition-colors duration-300 hover:border-brand">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white"><Svg d={c.icon} size={22} /></span>
                <span className="min-w-0"><span className="block text-[14px] text-slate-600">{c.label}</span><span className="block text-[17px] font-bold break-words text-slate-900 transition-colors group-hover:text-brand">{c.value}</span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white [&_form]:min-h-0! [&_form]:rounded-none!"><QuoteForm /></div>
    </div>
  </section>
);

/* ---------- The page. Without `current` it is the overview of all models. ---------- */
export default function EngagementView({ content, current, phone, email }: { content: Content; current?: Key; phone: string; email: string }) {
  const page = current && content[current];
  const others = engagementPages.map((p) => p.key).filter((key) => key !== current);
  const { closing } = content;
  const contacts = [
    { label: "Call us", value: phone, href: telHref(phone), icon: "M5 4h4l1.5 4.5L8 10.5a12 12 0 0 0 5.5 5.5l2-2.5L20 15v4a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4z" },
    { label: "Email us", value: email, href: `mailto:${email}`, icon: "M3.5 5.5h17v13h-17zM4 6.5l8 6.5 8-6.5" },
  ];

  return (
    <ExactPage flat>
      {page ? (
        <Hero top={page} crumb={page.title}>{page.goodFor.length > 0 && <WhenItFits title={page.fitsTitle} points={page.goodFor} />}</Hero>
      ) : (
        <Hero top={content.overview} crumb=""><div id="models" className="scroll-mt-8"><h2 className="sr-only">Our models</h2><ModelCards content={content} keys={others} /></div></Hero>
      )}

      {!page && <Compare content={content} />}
      {page && page.steps.length > 0 && <HowItWorks title={page.stepsTitle} image={page.stepsImage} steps={page.steps} />}

      {page && (
        <section className="bg-white py-14 lg:py-[88px]">
          <div className="wrap">
            <h2 className={h2}>{content.othersTitle}</h2>
            <Bar />
            <div className="mt-10"><ModelCards content={content} keys={others} /></div>
          </div>
        </section>
      )}

      <FormSection title={content.formTitle} text={content.formText} contacts={contacts} />
      {/* Always shown. An empty title falls back to a short one. */}
      <BlueprintCta closing={{ ...closing, title: closing.title || "Let's Talk About Your Project" }} buttons={closing.buttons.length ? closing.buttons : [{ label: "Get a Quote", href: "#contact" }]} />
    </ExactPage>
  );
}
