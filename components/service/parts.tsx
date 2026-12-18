import Image from "@/components/SiteImage";
import Link from "next/link";
import CompareSlider from "@/components/CompareSlider";
import ContactForm from "@/components/ContactForm";
import BlogSlider from "@/components/service/exact/BlogSlider";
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

const darkBtn = "inline-block rounded-full bg-night px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-black";

/** Card look shared by the sections: soft rounded corners, light shadow, lifts on hover. */
const cardFx =
  "transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_48px_-22px_#90000a59]";
const card = `rounded-[20px] border border-line bg-white shadow-[0_2px_12px_#1208090a] ${cardFx}`;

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

/** Centered section heading: title, red rule and intro text. */
export const SectionHead = ({
  title,
  text,
  light = false,
  children,
  className = "",
}: {
  title: string;
  text?: string;
  light?: boolean;
  children?: React.ReactNode;
  className?: string;
}) => (
  <div className={`mx-auto max-w-[860px] text-center ${className}`}>
    <h2 className={sectionTitle}>{title}</h2>
    <Rule center />
    {text && <Paragraphs text={text} className={`mt-5 ${light ? "text-white/75" : "text-slate-600"}`} />}
    {children}
  </div>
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
    <a href="#contact" className={btnPrimary}>Get a Quote</a>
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
      <div className="wrap">
        <SectionHead title={intro.title} />
        <div className={`mt-10 grid items-center gap-12 lg:mt-14 lg:gap-16 ${intro.image ? "lg:grid-cols-[1fr_1.15fr]" : "mx-auto max-w-[860px]"}`}>
          {intro.image && (
            <div className="relative aspect-4/3 overflow-hidden rounded-[20px] bg-white shadow-[0_30px_60px_-40px_#3b0a1480]">
              <Image src={intro.image} alt="" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
            </div>
          )}
          <Paragraphs text={intro.text} className="text-slate-600" />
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
        const box = `group flex h-full flex-col ${card} p-7`;
        return (
          <li key={item.title}>
            {item.href ? <Link href={item.href} className={box}>{body}</Link> : <div className={box}>{body}</div>}
          </li>
        );
      })}
    </ul>
  );
}

export const Banner = ({ banner, phone, gradient = false }: { banner: ServiceContent["banner"]; phone: string; gradient?: boolean }) =>
  banner.title && (
    <div className={`flex flex-col items-center gap-7 rounded-[24px] px-6 py-10 text-center text-white lg:px-16 lg:py-14 ${gradient ? "bg-linear-120 from-brand to-brand-dark" : "bg-brand"}`}>
      <div className="max-w-[820px]">
        <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] font-black tracking-[-0.025em]">{banner.title}</h2>
        <span aria-hidden className="mx-auto mt-4 block h-[3px] w-14 bg-white" />
        <p className="mt-4 leading-[1.65] text-white/90">{banner.text}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <a href="#contact" className={darkBtn}>Share your project</a>
        <a href={telHref(phone)} className="inline-block rounded-full border border-white/60 px-6 py-3 text-center font-semibold transition-colors hover:bg-white hover:text-brand">Call {phone}</a>
      </div>
    </div>
  );

export const Detail = ({ detail }: { detail: ServiceContent["detail"] }) =>
  detail.title && (
    <section className={sectionPad}>
      <div className="wrap">
        <SectionHead title={detail.title} />
        <div className="rich mx-auto mt-10 max-w-[900px] lg:mt-14" dangerouslySetInnerHTML={{ __html: detail.html }} />
      </div>
    </section>
  );

export const DarkBenefits = ({ benefits }: { benefits: ServiceContent["benefits"] }) =>
  benefits.items.length > 0 && (
    <section className={`${sectionPad} bg-night text-white`}>
      <div className="wrap">
        <SectionHead title={benefits.title} text={benefits.text} light />
        <div className={`mt-10 grid items-center gap-12 lg:mt-14 lg:gap-16 ${benefits.image ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.items.map((b) => (
              <li key={b.title} className="flex gap-4 rounded-[20px] border border-white/12 bg-white/5 p-5 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-[#ff8a93]/40">
                <Icon name="check" size={21} className="mt-0.5 shrink-0 text-[#ff8a93]" />
                <p className="leading-[1.6] text-white/75"><strong className="text-white">{b.title}.</strong> {b.text}</p>
              </li>
            ))}
          </ul>
          {benefits.image && (
            <div className="relative aspect-4/3 overflow-hidden rounded-[20px]">
              <Image src={benefits.image} alt="" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
            </div>
          )}
        </div>
      </div>
    </section>
  );

/** Centered title and picture, numbered step cards below. */
export const StepsWithImage = ({ process, columns }: { process: ServiceContent["process"]; columns: 3 | 5 }) =>
  process.steps.length > 0 && (
    <section className={sectionPad}>
      <div className="wrap">
        <SectionHead title={process.title} text={process.text} />
        {process.image && (
          <div className="relative mx-auto mt-10 aspect-16/9 max-w-[760px] overflow-hidden rounded-[20px] bg-white shadow-[0_30px_60px_-40px_#3b0a1480] lg:mt-14">
            <Image src={process.image} alt="" fill sizes="(max-width: 1024px) 100vw, 760px" className="object-cover" />
          </div>
        )}
        <ol className={`mt-12 grid gap-5 sm:grid-cols-2 ${columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-3"}`}>
          {process.steps.map((s, i) => (
            <li key={s.title} className={`rounded-[20px] border border-line border-t-[3px] border-t-slate-900 bg-white p-6 last:border-t-brand ${cardFx}`}>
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
      <div className="wrap">
        <SectionHead title={intro.title} text={intro.text} />
        <ul className="mt-10 grid grid-cols-2 gap-5 lg:mt-14 lg:grid-cols-4">
          {sectors.map((s) => (
            <li key={s.title} className={`group overflow-hidden ${card}`}>
              <div className="relative aspect-16/9 overflow-hidden">
                <Image src={s.image} alt="" fill sizes="(max-width: 1024px) 50vw, 280px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]" />
              </div>
              <p className="px-5 py-4 leading-[1.35] font-bold">{s.title}</p>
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
        <SectionHead title={projects.title} text={projects.text || undefined} />
        <ul className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {projects.items.map((p) => (
            <li key={p.title} className={`group flex flex-col overflow-hidden ${card}`}>
              {p.image && (
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="(max-width: 640px) 100vw, 290px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]" />
                </div>
              )}
              <div className="flex grow flex-col p-6">
                <h3 className={`text-brand ${itemTitle} text-[1.1rem]!`}>{p.title}</h3>
                <p className="mt-2 text-[.95rem] leading-[1.6] text-slate-600">{p.text}</p>
                <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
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

const countries = [
  { code: "US", name: "USA", note: "United States", region: "North America" },
  { code: "UK", name: "UK", note: "United Kingdom", region: "Europe" },
  { code: "AU", name: "Australia", note: "Sydney, Melbourne & more", region: "Asia Pacific" },
  { code: "CA", name: "Canada", note: "Toronto, Vancouver & more", region: "North America" },
  { code: "SA", name: "KSA", note: "Saudi Arabia", region: "Middle East" },
  { code: "AE", name: "UAE", note: "Including Dubai", region: "Middle East" },
  { code: "MY", name: "Malaysia", note: "Kuala Lumpur & more", region: "Asia Pacific" },
  { code: "NL", name: "Netherlands", note: "Amsterdam, Rotterdam & more", region: "Europe" },
];

/** Countries we serve: centered title, country cards in rows below. */
export const Coverage = ({ email }: { regions?: ServiceData["home"]["regions"]; email: string }) => (
  <section className={sectionPad}>
    <div className="wrap">
      <SectionHead title="Where we work" text="We work online with teams around the world." />
      <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {countries.map((k) => (
          <li key={k.code} className={`group relative flex flex-col overflow-hidden ${card}`}>
            <div className="relative grow p-5">
              <span aria-hidden className="pointer-events-none absolute -right-2 -bottom-4 text-[78px]/[1] font-black tracking-[-3px] text-slate-900/[.04] transition-colors duration-500 group-hover:text-brand/[.08]">
                {k.code}
              </span>
              <div className="relative flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-limestone text-[17px] font-extrabold tracking-[.5px] text-brand transition-all duration-500 group-hover:bg-brand group-hover:text-white">
                  {k.code}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[18px]/[1.2] font-extrabold text-slate-900">{k.name}</h3>
                  <p className="mt-1 truncate text-[14px]/[1.4] text-slate-600">{k.note}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-line bg-limestone/70 px-5 py-3 transition-colors duration-500 group-hover:bg-brand">
              <span className="text-[11px]/[1] font-bold tracking-[1.5px] text-slate-600 uppercase transition-colors duration-500 group-hover:text-white">{k.region}</span>
              <span className="text-[15px]/[1] font-bold text-brand transition-all duration-500 group-hover:translate-x-1 group-hover:text-white">→</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-10 w-fit rounded-[18px] border border-line bg-white px-6 py-4 text-center leading-[1.6]">
        Is your country not listed? <a href={`mailto:${email}`} className="font-bold text-brand underline underline-offset-4">Ask us</a>.
      </p>
    </div>
  </section>
);

const notch =
  "pointer-events-none absolute size-[22px] bg-[radial-gradient(circle_at_100%_0,transparent_21.5px,#120809_22px)]";

/** Dark blog card: picture with a "Blog" tab, title, excerpt and a "Read More" pill. */
const BlogCard = ({ post }: { post: PostSummary }) => (
  <Link
    href={`/blogs/${post.slug}`}
    className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-ink text-white shadow-[0_24px_50px_-26px_#12080999] transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-26px_#90000a99]"
  >
    <div className="relative">
      <div className="relative aspect-16/10 overflow-hidden bg-blush">
        {post.cover && (
          <Image src={post.cover} alt="" fill sizes="(max-width: 640px) 100vw, 420px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]" />
        )}
      </div>
      <span className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white text-[18px] font-bold text-ink shadow-lg transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
        ↗
      </span>
      <span className="absolute bottom-0 left-0 rounded-tr-[22px] bg-ink px-6 pt-3.5 pb-3 text-[11px]/[1] font-bold tracking-[2.5px] uppercase">
        Blog
        <span aria-hidden className={`${notch} bottom-0 left-full`} />
        <span aria-hidden className={`${notch} bottom-full left-0`} />
      </span>
    </div>
    <div className="flex grow flex-col px-7 pt-6 pb-7">
      <h3 className="line-clamp-2 text-[20px]/[1.3] font-extrabold tracking-[-.3px]">{post.title}</h3>
      <time className="mt-3 text-[14px] text-white/60">{formatDate(post.published_at)}</time>
      <div className="mt-auto pt-6">
        <div className="flex items-center justify-between gap-3 border-t border-white/12 pt-5">
          <span className="text-[14px]/[1.2] font-semibold text-white/90">Read the article</span>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px]/[1] font-semibold text-ink transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
            Read More <span aria-hidden>↗</span>
          </span>
        </div>
      </div>
    </div>
  </Link>
);

export const RelatedPosts = ({ posts }: { posts: PostSummary[] }) =>
  posts.length > 0 && (
    <section className={sectionPad}>
      <div className="wrap">
        <SectionHead title="Related articles" />
        <div className="mt-10 lg:mt-14">
          <BlogSlider>
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </BlogSlider>
        </div>
        <div className="mt-10 flex justify-center lg:mt-12">
          <Link href="/blogs" className={btnPrimary}>View all articles</Link>
        </div>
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