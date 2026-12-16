import Image from "@/components/SiteImage";
import Link from "next/link";
import CompareSlider from "@/components/CompareSlider";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import type { IconItem, PostSummary, Service, ServiceContent, SiteContent } from "@/lib/cms/types";
import { formatDate } from "@/lib/format";
import { btnPrimary, btnQuiet, itemTitle, lead, sectionPad, sectionTitle, telHref } from "@/lib/ui";

/** Everything a service layout needs. */
export type ServiceData = {
  service: Service;
  c: ServiceContent;
  home: SiteContent["home"];
  site: SiteContent["site"];
  trail: { label: string; href: string }[];
  posts: PostSummary[];
};

const darkBtn = "inline-block rounded-lg bg-night px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-black";

export const Paragraphs = ({ text, className = "" }: { text: string; className?: string }) => (
  <div className={`space-y-4 ${lead} ${className}`}>
    {text.split(/\n\s*\n/).filter(Boolean).map((p) => (
      <p key={p} className="whitespace-pre-line">{p}</p>
    ))}
  </div>
);

export const Rule = ({ center = false }: { center?: boolean }) => (
  <span aria-hidden className={`mt-5 block h-[3px] w-14 bg-brand ${center ? "mx-auto" : ""}`} />
);

/** Heading with a red bar on its left side. */
export const BarTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className={`border-l-4 border-brand pl-5 ${sectionTitle}`}>{children}</h2>
);

export const Trail = ({ trail, current }: { trail: ServiceData["trail"]; current: string }) => (
  <nav aria-label="Breadcrumb" className="mb-6 text-[.95rem] text-slate-500">
    <ol className="flex flex-wrap gap-y-1">
      {trail.map((t) => (
        <li key={t.href} className="after:mx-2.5 after:text-slate-400 after:content-['/']">
          <Link href={t.href} className="hover:text-brand hover:underline">{t.label}</Link>
        </li>
      ))}
      <li aria-current="page" className="text-slate-700">{current}</li>
    </ol>
  </nav>
);

export const HeroButtons = ({ phone }: { phone: string }) => (
  <div className="mt-8 flex flex-wrap gap-4">
    <a href="#contact" className={btnPrimary}>Get a free quote in 24 hours</a>
    <a href={telHref(phone)} className={`${btnQuiet} inline-flex items-center gap-2 border-slate-300 bg-white hover:border-slate-900`}>
      <Icon name="phone" size={16} className="text-brand" /> Call {phone}
    </a>
  </div>
);

export const CheckList = ({ items, className = "" }: { items: string[]; className?: string }) => (
  <ul className={className}>
    {items.map((p) => (
      <li key={p} className="flex gap-3 leading-[1.6] font-medium">
        <Icon name="check" size={20} className="mt-0.5 shrink-0 text-brand" />
        {p}
      </li>
    ))}
  </ul>
);

export const Inputs = ({ hero }: { hero: ServiceContent["hero"] }) =>
  hero.inputs.length > 0 && (
    <div className="mt-8">
      <p className="text-sm font-bold text-slate-700">{hero.inputsLabel}</p>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[.95rem] text-slate-600">
        {hero.inputs.map((i) => (
          <li key={i} className="flex items-center gap-2">
            <Icon name="tick" size={15} strokeWidth={3} className="text-brand" /> {i}
          </li>
        ))}
      </ul>
    </div>
  );

/** Before/after slider when a "before" image is set, otherwise a normal picture. */
export function HeroMedia({ hero, framed = false }: { hero: ServiceContent["hero"]; framed?: boolean }) {
  if (hero.before && hero.image) {
    return <CompareSlider before={{ src: hero.before, label: hero.beforeLabel }} after={{ src: hero.image, label: hero.afterLabel }} />;
  }
  if (!hero.image) return null;
  return (
    <div className={framed ? "rounded-[28px] border-2 border-brand/45 p-3" : ""}>
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-white shadow-[0_40px_70px_-40px_#3b0a1480]">
        <Image src={hero.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
      </div>
    </div>
  );
}

export const Stats = ({ stats, red = false }: { stats: ServiceData["home"]["stats"]; red?: boolean }) => (
  <section aria-label="Our numbers" className={red ? "bg-brand text-white" : "border-y border-brand/15 bg-white text-slate-900"}>
    <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-7 py-9 sm:grid-cols-3 lg:grid-cols-5">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end">
          <dt className={`mt-2 leading-[1.4] ${red ? "text-white/90" : "text-slate-600"}`}>{s.label}</dt>
          <dd className={`text-[2.4rem] leading-none font-black tracking-[-0.04em] ${red ? "" : "text-brand"}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export const Tools = ({ tools }: { tools: ServiceData["home"]["tools"] }) => (
  <section className="py-16 lg:py-20">
    <div className="wrap text-center">
      <h2 className={sectionTitle}>The software behind our work</h2>
      <Rule center />
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {tools.map((t) => (
          <li key={t.name} className="flex h-24 items-center justify-center rounded-xl border border-line bg-white px-4">
            <Image src={t.image} alt={t.name} width={600} height={149} sizes="170px" className="h-auto w-full" />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const SplitIntro = ({ intro, tinted = false }: { intro: ServiceContent["intro"]; tinted?: boolean }) =>
  intro.title && (
    <section className={`${sectionPad} ${tinted ? "bg-blush" : ""}`}>
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {intro.image && (
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-40px_#3b0a1480]">
            <Image src={intro.image} alt="" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
          </div>
        )}
        <div>
          <BarTitle>{intro.title}</BarTitle>
          <Paragraphs text={intro.text} className="mt-6 text-slate-600" />
        </div>
      </div>
    </section>
  );

export function IconCards({ items }: { items: (IconItem & { href?: string })[] }) {
  return (
    <ul className="mt-12 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const body = (
          <>
            <span className="flex size-12 items-center justify-center rounded-xl bg-blush text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
              <Icon name={item.icon} size={22} strokeWidth={2} />
            </span>
            <h3 className={`mt-6 text-slate-900 ${itemTitle}`}>{item.title}</h3>
            <p className="mt-2.5 leading-[1.65] text-slate-600">{item.text}</p>
            {item.href && <span className="mt-auto pt-5 font-bold text-brand underline-offset-4 group-hover:underline">View service</span>}
          </>
        );
        const card = "group flex h-full flex-col rounded-2xl border border-line bg-white p-7";
        return (
          <li key={item.title}>
            {item.href ? <Link href={item.href} className={`${card} transition-colors hover:border-brand/50`}>{body}</Link> : <div className={card}>{body}</div>}
          </li>
        );
      })}
    </ul>
  );
}

export const Banner = ({ banner, phone, gradient = false }: { banner: ServiceContent["banner"]; phone: string; gradient?: boolean }) =>
  banner.title && (
    <div className={`flex flex-wrap items-center justify-between gap-8 rounded-2xl p-8 text-white lg:p-11 ${gradient ? "bg-linear-120 from-brand to-brand-dark" : "bg-brand"}`}>
      <div className="max-w-[620px]">
        <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] font-black tracking-[-0.025em]">{banner.title}</h2>
        <p className="mt-3 leading-[1.65] text-white/90">{banner.text}</p>
      </div>
      <div className="flex flex-wrap gap-3 lg:flex-col">
        <a href="#contact" className={darkBtn}>Share your project requirements</a>
        <a href={telHref(phone)} className="inline-block rounded-lg border border-white/60 px-6 py-3 text-center font-semibold transition-colors hover:bg-white hover:text-brand">Call {phone}</a>
      </div>
    </div>
  );

export const Detail = ({ detail }: { detail: ServiceContent["detail"] }) =>
  detail.title && (
    <section className={sectionPad}>
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className={`${sectionTitle} lg:sticky lg:top-28 lg:self-start`}>{detail.title}</h2>
        <div className="rich" dangerouslySetInnerHTML={{ __html: detail.html }} />
      </div>
    </section>
  );

export const DarkBenefits = ({ benefits }: { benefits: ServiceContent["benefits"] }) =>
  benefits.items.length > 0 && (
    <section className={`${sectionPad} bg-night text-white`}>
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h2 className={sectionTitle}>{benefits.title}</h2>
          <Paragraphs text={benefits.text} className="mt-5 text-white/75" />
          <ul className="mt-7 divide-y divide-white/15 border-y border-white/15">
            {benefits.items.map((b) => (
              <li key={b.title} className="flex gap-4 py-4">
                <Icon name="check" size={21} className="mt-0.5 shrink-0 text-[#ff8a93]" />
                <p className="leading-[1.6] text-white/75"><strong className="text-white">{b.title}.</strong> {b.text}</p>
              </li>
            ))}
          </ul>
        </div>
        {benefits.image && (
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
            <Image src={benefits.image} alt="" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );

/** Title and picture on top, numbered steps with a rule below. */
export const StepsWithImage = ({ process, columns }: { process: ServiceContent["process"]; columns: 3 | 5 }) =>
  process.steps.length > 0 && (
    <section className={sectionPad}>
      <div className="wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 className={sectionTitle}>{process.title}</h2>
            <Paragraphs text={process.text} className="mt-5 max-w-[54ch] text-slate-600" />
          </div>
          {process.image && (
            <div className="relative aspect-16/9 overflow-hidden rounded-2xl bg-white">
              <Image src={process.image} alt="" fill sizes="(max-width: 1024px) 100vw, 500px" className="object-cover" />
            </div>
          )}
        </div>
        <ol className={`mt-12 grid gap-x-7 gap-y-10 sm:grid-cols-2 ${columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-3"}`}>
          {process.steps.map((s, i) => (
            <li key={s.title} className="border-t-[3px] border-slate-900 pt-5">
              <p className="font-extrabold text-brand">Step {i + 1}</p>
              <h3 className={`mt-2 ${itemTitle} text-[1.1rem]!`}>{s.title}</h3>
              <p className="mt-2 text-[.97rem] leading-[1.65] text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );

export const Sectors = ({ intro, sectors, center = false }: { intro: ServiceContent["sectors"]; sectors: ServiceData["home"]["sectors"]; center?: boolean }) =>
  intro.title && (
    <section className={`${sectionPad} ${center ? "" : "bg-blush"}`}>
      <div className={`wrap ${center ? "text-center" : ""}`}>
        <h2 className={sectionTitle}>{intro.title}</h2>
        {center && <Rule center />}
        <p className={`mt-5 text-slate-600 ${lead} ${center ? "mx-auto" : ""} max-w-[62ch]`}>{intro.text}</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 text-left lg:grid-cols-4">
          {sectors.map((s) => (
            <li key={s.title} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="relative aspect-16/9">
                <Image src={s.image} alt="" fill sizes="(max-width: 1024px) 50vw, 280px" className="object-cover" />
              </div>
              <p className="px-4 py-4 leading-[1.35] font-bold">{s.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

export const Projects = ({ projects }: { projects: ServiceContent["projects"] }) =>
  projects.items.length > 0 && (
    <section className={sectionPad}>
      <div className="wrap">
        <h2 className={sectionTitle}>{projects.title}</h2>
        {projects.text && <p className={`mt-5 max-w-[62ch] text-slate-600 ${lead}`}>{projects.text}</p>}
        <ul className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.items.map((p) => (
            <li key={p.title} className="flex flex-col overflow-hidden rounded-2xl bg-blush">
              {p.image && (
                <div className="relative aspect-4/3">
                  <Image src={p.image} alt="" fill sizes="(max-width: 640px) 100vw, 290px" className="object-cover" />
                </div>
              )}
              <div className="flex grow flex-col p-6">
                <h3 className={`text-brand ${itemTitle} text-[1.1rem]!`}>{p.title}</h3>
                <p className="mt-2 text-[.95rem] leading-[1.6] text-slate-600">{p.text}</p>
                <dl className="mt-auto grid grid-cols-2 gap-4 pt-6 text-sm">
                  {[["Location", p.location], ["Area", p.area], ["Sector", p.sector], ["Scope", p.scope]].filter(([, v]) => v).map(([k, v]) => (
                    <div key={k}><dt className="text-slate-500">{k}</dt><dd className="font-bold">{v}</dd></div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

export const Coverage = ({ regions, email }: { regions: ServiceData["home"]["regions"]; email: string }) =>
  regions.length > 0 && (
    <section className={sectionPad}>
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2 className={sectionTitle}>Where we work</h2>
          <p className={`mt-5 text-slate-600 ${lead}`}>We work online with teams around the world. Select a region to see the countries we serve.</p>
          <p className="mt-5 leading-[1.6]">
            Is your country not listed? <a href={`mailto:${email}`} className="font-bold text-brand underline underline-offset-4">Ask us</a>.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl bg-night text-white">
          {regions.map((r, i) => (
            <details key={r.name} name="regions" open={i === 0} className="group border-b border-white/12 last:border-0">
              <summary className="flex cursor-pointer list-none items-center gap-4 px-7 py-[18px] font-bold group-open:text-[#ffb3b9] [&::-webkit-details-marker]:hidden">
                <Icon name="plus" size={17} strokeWidth={3} className="text-[#ff8a93] transition-transform group-open:rotate-45" />
                {r.name}
              </summary>
              <p className="pr-7 pb-5 pl-[60px] text-white/80">{r.places}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );

export const RelatedPosts = ({ posts }: { posts: PostSummary[] }) =>
  posts.length > 0 && (
    <section className={sectionPad}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className={sectionTitle}>Related articles</h2>
          <Link href="/blogs" className={`${btnQuiet} border-slate-900 hover:bg-night hover:text-white`}>View all articles</Link>
        </div>
        <ul className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blogs/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-colors hover:border-brand/50">
                <div className="relative aspect-16/10 overflow-hidden bg-blush">
                  {p.cover && <Image src={p.cover} alt="" fill sizes="(max-width: 640px) 100vw, 290px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" />}
                </div>
                <div className="flex grow flex-col p-5">
                  <h3 className="line-clamp-3 leading-[1.35] font-extrabold transition-colors group-hover:text-brand">{p.title}</h3>
                  <time className="mt-auto pt-4 text-sm text-slate-500">{formatDate(p.published_at)}</time>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

export const Quote = ({ closing, site }: { closing: ServiceContent["closing"]; site: ServiceData["site"] }) => (
  <section id="contact" className={`${sectionPad} bg-night text-white`}>
    <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <div>
        <h2 className={sectionTitle}>{closing.title || "Get a quote for your project"}</h2>
        <Rule />
        <Paragraphs text={closing.text} className="mt-7 text-white/80" />
        <dl className="mt-9 space-y-5">
          <div><dt className="text-white/70">Call us</dt><dd className="text-2xl font-extrabold"><a href={telHref(site.phone)} className="hover:underline">{site.phone}</a></dd></div>
          <div><dt className="text-white/70">Email us</dt><dd className="text-lg font-extrabold break-words sm:text-xl"><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></dd></div>
        </dl>
      </div>
      <div className="text-ink"><ContactForm /></div>
    </div>
  </section>
);

export const CtaStrip = ({ phone }: { phone: string }) => (
  <section className="bg-brand text-white">
    <div className="wrap flex flex-wrap items-center justify-between gap-5 py-7">
      <p className="text-[1.5rem] font-black tracking-[-0.02em]">Ready to start your project?</p>
      <div className="flex flex-wrap items-center gap-6">
        <a href={telHref(phone)} className="flex items-center gap-2 font-bold hover:underline"><Icon name="phone" size={17} /> {phone}</a>
        <a href="#contact" className={darkBtn}>Get a free quote</a>
      </div>
    </div>
  </section>
);
