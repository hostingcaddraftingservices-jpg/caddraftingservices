import Link from "next/link";
import Image from "@/components/SiteImage";
import Icon from "@/components/Icon";
import Faq from "@/components/service/exact/Faq";
import MatchHeight from "@/components/service/exact/MatchHeight";
import QuoteForm from "@/components/service/exact/QuoteForm";
import ServiceTabs from "@/components/service/exact/ServiceTabs";
import BlogSlider from "@/components/service/exact/BlogSlider";
import {
  Bar,
  body16,
  body17,
  Button,
  CallButton,
  Check,
  dark,
  h34,
  h36,
  h38,
  h40,
  h44,
  Label,
  Paragraphs,
  Picture,
  Rich,
  Ring,
  semi,
  tint,
} from "@/components/service/exact/ui";
import type { ServiceData } from "@/components/service/parts";
import { telHref } from "@/lib/ui";
import TestimonialSlider from "./TestimonialSlider";

type C = ServiceData["c"];
/** Same page column as the header (see the wrap utility in globals.css),
 *  so section content lines up with the logo and the Get a Quote button on every screen. */
const box = "wrap";
type Phone = { phone: string };
const shadow = "shadow-[0_24px_60px_-20px_rgba(38,37,37,.25)]";
/** Card look used across the sections: soft rounded corners, light shadow, lifts on hover. */
const cardFx =
  "transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_48px_-22px_#90000a59]";
const card = `rounded-[20px] border border-line bg-white shadow-[0_2px_12px_#1208090a] ${cardFx}`;

/** Centered section heading: label, title, red bar and intro text. */
const SectionHead = ({
  label,
  title,
  text,
  light = false,
  bar = true,
  children,
  className = "",
  titleClass = h38,
  textClass = body17,
}: {
  titleClass?: string;
  textClass?: string;
  label?: string;
  title: string;
  text?: string;
  light?: boolean;
  bar?: boolean;
  children?: React.ReactNode;
  className?: string;
}) => (
  <div className={`mx-auto max-w-[860px] text-center ${className}`}>
    {label && (
      <Label light={light} className="justify-center">
        {label}
      </Label>
    )}
    <h2
      className={`${label ? "mt-3.5" : ""} ${titleClass} ${light ? "text-white!" : ""}`}
    >
      {title}
    </h2>
    {bar && <Bar className="mx-auto mt-4" />}
    {text && (
      <div
        className={`mt-5 whitespace-pre-line ${textClass} ${light ? "text-white/80!" : ""} [&>p+p]:mt-3 [&_p]:mb-0!`}
      >
        <Paragraphs text={text} />
      </div>
    )}
    {children}
  </div>
);

const DarkIcon = ({ icon }: { icon: string }) => (
  <span className="flex size-12 items-center justify-center rounded-[10px] bg-slate-900 text-[#ff9aa2]">
    <Icon name={icon} size={20} />
  </span>
);

/** Every direct child section gets a rounded bottom curve and the
 *  Alabaster / Limestone colour pattern (see .stack-sections in globals.css).
 *  Dark or red sections keep their colour with data-keep-bg. */
export const ExactPage = ({
  children,
  flat = false,
}: {
  children: React.ReactNode;
  /** Removes every box shadow on the page. */
  flat?: boolean;
}) => (
  <div
    className={`stack-sections stack-center ${flat ? "[&_*]:shadow-none!" : ""}`}
  >
    {children}
  </div>
);

/* ------------------------------- Top of the page ------------------------------- */

const Trail = ({
  trail,
  current,
  light = false,
}: {
  trail: ServiceData["trail"];
  current: string;
  light?: boolean;
}) => (
  <nav
    aria-label="Breadcrumb"
    className={`text-[13px]/[23.4px] ${light ? "text-slate-600 [&_a:hover]:text-brand!" : "text-white/65"}`}
  >
    <ol className="flex flex-wrap">
      {trail.map((t) => (
        <li key={t.href} className="after:mx-2 after:content-['/']">
          <Link href={t.href} className="hover:text-white hover:underline">
            {t.label}
          </Link>
        </li>
      ))}
      <li aria-current="page">{current}</li>
    </ol>
  </nav>
);

const Inputs = ({ hero, wide = false }: { hero: C["hero"]; wide?: boolean }) =>
  hero.inputs.length > 0 && (
    <>
      <p className="text-[13px]/[13px] font-semibold text-white/65">
        {hero.inputsLabel}
      </p>
      <ul
        className={`mt-[16px] flex flex-wrap text-[14px]/[28px] text-white/85 ${wide ? "mt-[22px]! gap-x-[38px]" : "gap-x-[18px]"}`}
      >
        {hero.inputs.map((i) => (
          <li key={i} className="flex items-center gap-[9px]">
            <Icon
              name="tick"
              size={11}
              strokeWidth={4}
              className="text-[#ff5a68]"
            />
            {i}
          </li>
        ))}
      </ul>
    </>
  );

/** Hero of designs 5, 7, and 8. */
export const HeroWide = ({
  hero,
  service,
  trail,
  phone,
  portfolio = false,
  wide = false,
  bar = false,
  second,
}: {
  hero: C["hero"];
  service: string;
  trail: ServiceData["trail"];
  portfolio?: boolean;
  wide?: boolean;
  bar?: boolean;
  /** Replaces the call button when set. */
  second?: { label: string; href: string };
} & Phone) => (
  <section
    className={`text-[#0f1423] pt-10 pb-14 lg:pt-16 ${hero.inputs.length ? "lg:pb-20" : "lg:pb-[86px]"}`}
  >
    <div
      className={`${box} grid items-center gap-10 lg:grid-cols-[621.5fr_474.5fr] lg:gap-x-14 lg:gap-y-12`}
    >
      <div>
        <div className="[&_*]:text-[#4a5568]!">
          <Trail trail={trail} current={service} />
        </div>
        <Label className="mt-6">{hero.eyebrow}</Label>
        <h1
          className={`${semi} mt-4 text-[29px]/[1.15] font-extrabold text-[#0f1423]! md:text-[36px] lg:text-[42px]/[50px]`}
        >
          {hero.title}
        </h1>
        {bar && <Bar className="mt-5" />}
        <div className="mt-4 text-[16px]/[28px] text-[#4a5568] [&>p]:mb-[15px]">
          <Paragraphs text={hero.text} />
        </div>
        <div className="mt-[22px] flex flex-wrap gap-3">
          <Button href="#contact" tone="red" arrow>
            {portfolio ? "Contact us" : "Get a Quote"}
          </Button>
          <div className="flex [&_*]:text-[#0f1423]! [&>*]:border-[#0f1423]/25!">
            {portfolio ? (
              <Button href="#projects" tone="ghost" icon="external">
                View Our Projects
              </Button>
            ) : second ? (
              <Button href={second.href} tone="ghost">
                {second.label}
              </Button>
            ) : (
              <CallButton phone={phone} tone="ghost" icon="phoneSolid" />
            )}
          </div>
        </div>
      </div>

      <Picture
        src={hero.image}
        priority
        className={`${wide ? "aspect-[474/274]" : "aspect-4/3"} rounded-[18px] border border-[#0f1423]/10 shadow-[0_24px_60px_rgba(15,20,35,.18)]`}
      />

      {/* Project files: full width, wraps when needed, tick on the left */}
      {hero.inputs.length > 0 && (
        <div className="min-w-0 lg:col-span-2">
          {hero.inputsLabel && (
            <p className="mb-4 text-[13px]/[13px] font-bold tracking-[1.5px] text-[#0f1423] uppercase">
              {hero.inputsLabel}
            </p>
          )}
          <ul className="flex flex-wrap gap-2.5">
            {hero.inputs.map((i) => (
              <li
                key={i}
                className="group inline-flex max-w-full items-center gap-2 rounded-full border border-[#0f1423]/15 bg-white py-[6px] pr-4 pl-[6px] text-[14px]/[20px] font-medium text-[#0f1423] shadow-[0_2px_10px_#1208090a] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-[0_12px_24px_-14px_#90000a59]"
              >
                <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#e0142b]/10 text-[#e0142b] transition-colors duration-300 group-hover:bg-[#e0142b] group-hover:text-white">
                  <Icon name="tick" size={10} strokeWidth={4} />
                </span>
                {i}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </section>
);
/** Hero of designs 6 and 9: check points and a framed image. */
export const HeroPoints = ({
  hero,
  service,
  trail,
  phone,
  wide = false,
}: {
  hero: C["hero"];
  service: string;
  trail: ServiceData["trail"];
  wide?: boolean;
} & Phone) => (
  <section className="pt-12 pb-14 text-[#0f1423] lg:py-24">
    <div
      className={`${box} grid items-center gap-10 lg:grid-cols-[586.5fr_501.5fr] lg:gap-16`}
    >
      <div>
        <div className="[&_*]:text-[#4a5568]!">
          <Trail trail={trail} current={service} />
        </div>
        {hero.eyebrow && <Label className="mt-[30px]">{hero.eyebrow}</Label>}
        <h1
          className={`${semi} mt-[22px] text-[29px]/[1.15] font-extrabold text-[#0f1423]! md:text-[38px] lg:text-[44px]/[52px]`}
        >
          {hero.title}
        </h1>
        <div className="mt-[22px] text-[17px]/[1.6] text-[#4a5568] lg:text-[18px]/[30.4px] [&>p]:mb-[15px]">
          <Paragraphs text={hero.text} />
        </div>
        <ul className="mt-[22px] space-y-3 text-[16px]/[27px] font-medium lg:mt-9 lg:text-[16.5px]/[29.7px]">
          {hero.points.map((p) => (
            <li key={p} className="flex gap-[17px]">
              <Check size={20} />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <Button href="#contact" tone="red" size={17} arrow>
            Get a Quote
          </Button>
          <div className="flex [&_*]:text-[#0f1423]! [&>*]:bg-white!">
            <CallButton phone={phone} tone="soft" size={17} icon="phoneSolid" />
          </div>
        </div>
        <a
          href="#projects"
          className="mt-2.5 inline-block px-1.5 py-[17px] text-[16px]/[20px] font-semibold text-[#c90428] underline underline-offset-4 hover:text-[#0f1423]"
        >
          View Our Projects
        </a>
        {hero.inputs.length > 0 && (
          <div className="mt-[22px] [&_*]:text-[#0f1423]! [&_svg]:text-[#e0142b]! [&_svg_*]:text-[#e0142b]!">
            <Inputs hero={hero} wide />
          </div>
        )}
      </div>
      {hero.image && (
        <div className="rounded-[24px] border-2 border-brand p-3.5">
          <Picture
            src={hero.image}
            priority
            className={`${wide ? "aspect-[469/258]" : "aspect-4/3"} rounded-[18px]`}
          />
        </div>
      )}
    </div>
  </section>
);

/** Light hero of design 10. */
export const HeroLight = ({
  hero,
  service,
  trail,
  phone,
}: {
  hero: C["hero"];
  service: string;
  trail: ServiceData["trail"];
} & Phone) => (
  <section className={`${tint} py-12 lg:py-24`}>
    <div
      className={`${box} grid items-center gap-10 lg:grid-cols-[586.5fr_501.5fr] lg:gap-16`}
    >
      <div>
        <Trail trail={trail} current={service} light />
        <h1
          className={`${semi} mt-[22px] text-[29px]/[1.15] font-extrabold text-slate-900 md:text-[38px] lg:text-[44px]/[52px]`}
        >
          {hero.title}
        </h1>
        <div className={`mt-[22px] ${body17}`}>
          <Paragraphs text={hero.text} />
        </div>
        <div className="mt-[17px] flex flex-wrap gap-3.5">
          <Button href="#contact" tone="red" size={17} arrow>
            Get a Quote
          </Button>
          <CallButton phone={phone} tone="light" size={17} icon="phoneSolid" />
        </div>
      </div>
      {hero.image && (
        <div className="rounded-[24px] border-2 border-brand p-3.5">
          <Picture
            src={hero.image}
            priority
            className="aspect-4/3 rounded-[18px]"
          />
        </div>
      )}
    </div>
  </section>
);

/** The first four numbers from Home page > Numbers. */
export const Numbers = ({
  stats,
  red = false,
}: {
  stats: ServiceData["home"]["stats"];
  red?: boolean;
}) => (
  <section
    aria-label="Our numbers"
    data-keep-bg={red ? "brand" : undefined}
    className={red ? "bg-brand py-9 text-white lg:py-[54px]" : "py-9"}
  >
    <dl
      className={`${box} grid grid-cols-2 gap-x-6 gap-y-6 text-center lg:grid-cols-4`}
    >
      {stats.slice(0, 4).map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end">
          <dt
            className={
              red
                ? "text-[15px]/[27px] font-semibold text-white/90"
                : "mt-1.5 text-[14px]/[25.2px] font-semibold text-slate-600"
            }
          >
            {s.label}
          </dt>
          <dd
            className={
              red
                ? "text-[36px]/[50px] font-bold lg:text-[46px]/[82.8px]"
                : `${semi} text-[36px]/[40px] font-extrabold text-slate-900 lg:text-[40px]/[40px]`
            }
          >
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

/** Trust points in the look of the numbers strip: the first word is large, the rest is below it. */
export const TrustBar = ({ points }: { points: string[] }) =>
  points.length > 0 && (
    <section aria-label="Why teams trust us" className="py-9">
      <ul
        className={`${box} grid grid-cols-2 gap-x-6 gap-y-7 text-center lg:grid-cols-4`}
      >
        {points.map((point) => {
          const [first, ...rest] = point.split(" ");
          return (
            <li key={point}>
              <span
                className={`${semi} block text-[27px]/[34px] font-extrabold text-slate-900 lg:text-[40px]/[44px]`}
              >
                {first}
              </span>{" "}
              <span className="mt-1.5 block text-[14px]/[22px] font-semibold text-slate-600 lg:text-[15px]/[24px]">
                {rest.join(" ")}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );

/** Software, file formats, or client logos. Without items, the software logos of the home page are shown. */
/** Client logos, same as the live site (bimprous.com). */
const staticLogos = [
  {
    name: "Siemens",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/SIEMENS-01.jpg",
  },
  {
    name: "Hilti",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/Hilti-01.jpg",
  },
  {
    name: "ARCAT",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/ARCAT_01.jpg",
  },
  {
    name: "Hays Electrical Services",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Hays-Electrical-01.jpg",
  },
  {
    name: "Gibson Plumbing",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/Gibson-01.jpg",
  },
  {
    name: "RISE",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/RISE-01.jpg",
  },
  {
    name: "BEST Contracting Services",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/BEST_01.jpg",
  },
  {
    name: "Birch Construction",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/Birch_01.jpg",
  },
  {
    name: "Construct, Inc",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Construct-inc-01.jpg",
  },
  {
    name: "Stewart Plumbing",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Stewart-Plumbing-01.jpg",
  },
  {
    name: "Orcus Global",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Orcus-Global-01.jpg",
  },
  {
    name: "Continental Plumbing Services LLC",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Continental-Plumbing-01.jpg",
  },
  {
    name: "Austin Air Services, LLC",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Austin-Air-01.jpg",
  },
  {
    name: "Braun Air",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Braun-Air_01.jpg",
  },
  {
    name: "Texas One Source",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Texas-One-Source-01.jpg",
  },
  {
    name: "Tesla",
    image: "https://www.bimprous.com/wp-content/uploads/2026/08/Tesla-1.jpg",
  },
  {
    name: "McShane Construction",
    image:
      "https://www.bimprous.com/wp-content/uploads/2026/10/McShane-Construction.jpeg",
  },
  {
    name: "JMEG",
    image:
      "https://www.bimprous.com/wp-content/uploads/2026/10/JMEG-768x273.jpeg",
  },
  {
    name: "Azteca-Omega Group",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/Azteca.jpg",
  },
  {
    name: "Onepointe Solutions",
    image:
      "https://www.bimprous.com/wp-content/uploads/2025/03/Onepointe-Solutions.jpg",
  },
  {
    name: "Scorpion's Contracting",
    image: "https://www.bimprous.com/wp-content/uploads/2025/03/Scorpions.jpg",
  },
];

export function LogoWall({
  clients,
}: {
  clients: C["clients"];
  tools?: ServiceData["home"]["tools"];
}) {
  if (!clients.title) return null;
  return (
    <section className="py-14 lg:py-[72px]">
      <div className={`${box} text-center`}>
        {clients.label && (
          <p className="inline-block rounded-[50px] border border-brand/40 bg-white px-4 py-[7px] text-[13px]/[13px] font-bold tracking-[2px] text-brand-dark uppercase max-md:tracking-[1px]">
            {clients.label}
          </p>
        )}
        <h2
          className={`${semi} mt-3.5 text-[26px]/[1.15] font-bold text-slate-900 lg:text-[31px]/[40px]`}
        >
          {clients.title}
        </h2>
        <span
          aria-hidden
          className="mx-auto mt-4 block h-[3px] w-[70px] bg-brand"
        />
        <p className="mx-auto mt-7 max-w-[640px] text-[16px]/[27.2px] text-slate-600">
          {clients.text}
        </p>
        <ul className="mt-[35px] grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-y-3.5">
          {staticLogos.map((l) => (
            <li
              key={l.name}
              className="flex h-[98px] items-center justify-center rounded-[14px] border border-line bg-white px-4 py-3 transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src={l.image}
                alt={l.name}
                width={240}
                height={144}
                sizes="130px"
                className="h-full w-full object-contain"
              />
            </li>
          ))}
        </ul>
        {clients.button && (
          <Button href="#contact" tone="outline" arrow className="mt-9">
            {clients.button}
          </Button>
        )}
      </div>
    </section>
  );
}
/* ------------------------------- Text and pictures ------------------------------- */
export const Intro = ({
  intro,
  wide = false,
  phone,
  cta = "Get a Quote",
}: {
  intro: C["intro"];
  wide?: boolean;
  phone?: string;
  /** Text of the red button. */
  cta?: string;
}) =>
  intro.title && (
    <section data-align="left" className="py-14 lg:py-[88px]">
      <div
        className={`${box} grid items-center gap-9 lg:grid-cols-[minmax(0,502fr)_minmax(0,594fr)] lg:gap-16`}
      >
        {/* Left: image */}
        <div className="relative w-full min-w-0 overflow-hidden rounded-[20px]">
          <Picture
            src={intro.image}
            className={`${wide ? "aspect-[502/289]" : "aspect-4/3"} w-full rounded-[20px] ${shadow}`}
          />
        </div>

        {/* Right: content */}
        <div className="min-w-0 text-left">
          <Label>Overview</Label>
          <h2 className={`mt-3.5 ${h38} text-left!`}>{intro.title}</h2>
          <Bar className="mt-4" />
          <div className={`mt-6 ${body16} [&>p+p]:mt-4 [&_p]:mb-0!`}>
            <Paragraphs text={intro.text} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact" tone="red" arrow>
              {cta}
            </Button>
            {phone && (
              <CallButton phone={phone} tone="light" icon="phoneSolid" />
            )}
          </div>
        </div>
      </div>
    </section>
  );

/** Tinted panel with three picture cards below, for design 10. */
export const PanelCards = ({
  detail,
  items,
}: {
  detail: C["detail"];
  items: C["offerings"]["items"];
}) =>
  (detail.title || items.length > 0) && (
    <section data-align="left" className="py-14">
      <div className={box}>
        {detail.title && (
          <div
            className={`${tint} grid items-center gap-6 rounded-[24px] px-6 py-8 lg:grid-cols-[403.2fr_604.8fr] lg:gap-12 lg:p-12`}
          >
            <div>
              {detail.label && (
                <p className="mb-[18px] text-[14px]/[21px] font-bold tracking-[1.6px] text-brand-dark uppercase">
                  {detail.label}
                </p>
              )}
              <h2 className={h40}>{detail.title}</h2>
              <Bar className="mt-5" />
            </div>
            <Rich
              html={detail.html}
              className="text-[16px]/[27.2px] text-slate-700 lg:text-[17px]/[30.6px] [&_p]:mb-[15px]"
            />
          </div>
        )}
        {items.length > 0 && (
          <ul className="mt-6 grid gap-6 md:grid-cols-3 lg:mt-10">
            {items.map((item) => {
              const inside = (
                <>
                  <Picture
                    src={item.image}
                    sizes="180px"
                    className="size-[88px] rounded-[12px] border border-line"
                  />
                  <h3
                    className={`${semi} mt-3.5 text-[19px]/[27.3px] font-bold text-slate-900 transition-colors group-hover:text-brand`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3.5 text-[16px]/[26.4px] whitespace-pre-line text-slate-600">
                    {item.text}
                  </p>
                </>
              );
              const style = `group block h-full rounded-[20px] border border-line bg-white p-7 shadow-[0_2px_12px_#1208090a] ${cardFx}`;
              return (
                <li key={item.title}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`${style} transition-colors hover:border-brand/50`}
                    >
                      {inside}
                    </Link>
                  ) : (
                    <div className={style}>{inside}</div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );

/** Centered title, long text below. */
export const LongText = ({ detail }: { detail: C["detail"] }) =>
  detail.title && (
    <section className="py-14 lg:py-[88px]">
      <div className={box}>
        <SectionHead label={detail.label} title={detail.title} />
        <Rich
          html={detail.html}
          className={`mx-auto mt-10 max-w-[900px] ${body16}`}
        />
      </div>
    </section>
  );

/** The entries of a detail text that is only one bullet list, otherwise an empty array. */
export const scopeItems = (html = ""): string[] => {
  const list = html.trim().match(/^<ul[^>]*>([\s\S]*)<\/ul>$/);
  if (!list || /<\/?ul/.test(list[1])) return [];
  return [...list[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)]
    .map((m) =>
      m[1]
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .trim(),
    )
    .filter(Boolean);
};

/** Round white "done" badge with a thick red tick, for red cards. */
const DoneIcon = () => (
  <span
    aria-hidden
    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-brand"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M5 12.8l4.6 4.6L19 7.6" />
    </svg>
  </span>
);

/** Production scope: centered title and one card with a done tick per entry.
 *  descriptions: optional text below a title, by title. */
export const ProductionScope = ({
  detail,
  text,
  descriptions = {},
}: {
  detail: C["detail"];
  /** Intro below the title. */
  text?: string;
  descriptions?: Record<string, string>;
}) => {
  const items = scopeItems(detail.html);
  if (!detail.title || items.length === 0) return null;
  return (
    <section className="py-14 lg:py-[88px]">
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={detail.label}
          title={detail.title}
          text={text}
        />
        <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item}
              className={`flex gap-3 rounded-[12px] bg-linear-to-br from-brand to-brand-dark px-5 ${descriptions[item] ? "items-start py-5" : "items-center py-3.5"}`}
            >
              <DoneIcon />
              <div className="min-w-0">
                <h3
                  className={`${semi} text-[15px]/[21px] font-bold text-white! ${descriptions[item] ? "pt-[3px]" : ""}`}
                >
                  {item}
                </h3>
                {descriptions[item] && (
                  <p className="mt-1.5 text-[14px]/[22px] text-white/90!">
                    {descriptions[item]}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

/** Logos for software without an image in the content, by name (Wikimedia Commons).
 *  To use your own file, put it in /public/images/tools/ and replace the link with
 *  its path, such as "/images/tools/autocad.svg".
 *  showName: the logo does not contain the product name, so it is written below. */
const softwareLogos: Record<string, { image: string; showName?: boolean }> = {
  AutoCAD: {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/db/Autodesk_AutoCAD_Logo.svg",
  },
  "Autodesk AutoCAD": {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/db/Autodesk_AutoCAD_Logo.svg",
  },
  "Autodesk Construction Cloud": {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/41/Autodesk_Logo_2021.svg",
    showName: true,
  },
};

/** Software logos from the "clients" content. The name is written only when the logo lacks it. */
export const SoftwareTools = ({
  clients,
  descriptions = {},
}: {
  clients: C["clients"];
  /** Text below each logo, by software name. */
  descriptions?: Record<string, string>;
}) =>
  clients.title &&
  clients.items.length > 0 && (
    <section className="py-14 lg:py-[88px]">
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={clients.label}
          title={clients.title}
          text={clients.text}
        />
        <ul
          className={`mt-10 lg:mt-14 ${clients.items.length < 4 ? "flex flex-wrap justify-center gap-5 [&>li]:w-full sm:[&>li]:w-[290px]" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"}`}
        >
          {clients.items.map((t) => {
            const known = softwareLogos[t.name];
            const src = t.image || known?.image;
            const showName = !src || (!t.image && known?.showName);
            const logo = "h-auto max-h-[64px] w-full max-w-[190px] object-contain";
            return (
              <li
                key={t.name}
                className={`${card} group relative flex min-h-[150px] flex-col items-center justify-center gap-3 overflow-hidden px-6 py-8 text-center`}
              >
                <TopLine />
                {src &&
                  (src.startsWith("http") ? (
                    // A plain img, so the host needs no entry in next.config.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={src}
                      alt={t.name}
                      loading="lazy"
                      className={logo}
                    />
                  ) : (
                    <Image
                      src={src}
                      alt={t.name}
                      width={380}
                      height={128}
                      sizes="200px"
                      className={logo}
                    />
                  ))}
                {showName && (
                  <p
                    className={`${semi} text-[17px]/[22px] font-bold text-slate-900`}
                  >
                    {src ? t.name.replace(/^Autodesk\s+/, "") : t.name}
                  </p>
                )}
                {descriptions[t.name] && (
                  <p className="text-[14px]/[22px] text-slate-600">
                    {descriptions[t.name]}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );

export const PictureText = ({ second }: { second: C["second"] }) =>
  second.title && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead titleClass={h36} title={second.title} />
        <div className="mt-10 grid items-center gap-9 lg:mt-14 lg:grid-cols-[525.2fr_570.8fr] lg:gap-14">
          <Picture
            src={second.image}
            className={`aspect-4/3 rounded-[20px] ${shadow}`}
          />
          <Rich html={second.html} className={body16} />
        </div>
      </div>
    </section>
  );

const column = "border-t-[3px] border-brand pt-7";
const bodyWide =
  "mt-[18px] text-[16px]/[27.2px] text-slate-600 lg:text-[17px]/[29.75px] [&_p]:mb-[15px]";

/** One or two text columns, then a tinted panel. */
export const TextPanel = ({
  intro,
  second,
  detail,
  cards = [],
}: {
  intro: C["intro"];
  second?: C["second"];
  detail: C["detail"];
  cards?: C["audience"]["items"];
}) =>
  (intro.title || detail.title) && (
    <section className="py-14 lg:py-[104px]">
      <div className={box}>
        <div
          className={`grid gap-10 lg:gap-[72px] ${second?.title ? "lg:grid-cols-2" : ""}`}
        >
          {intro.title && (
            <div className={column}>
              <h2 className={`${h34} text-slate-900`}>{intro.title}</h2>
              <div className={`max-w-[920px] ${bodyWide}`}>
                <Paragraphs text={intro.text} />
              </div>
            </div>
          )}
          {second?.title && (
            <div className={column}>
              <h2 className={`${h34} text-slate-900`}>{second.title}</h2>
              <Rich html={second.html} className={bodyWide} />
            </div>
          )}
        </div>
        {detail.title && (
          <div
            className={`${tint} mt-10 grid gap-6 rounded-[24px] px-6 py-8 lg:mt-[72px] lg:p-16 ${cards.length ? "" : "lg:grid-cols-[345.6fr_614.4fr] lg:gap-16"}`}
          >
            <div className={cards.length ? "max-w-[780px]" : ""}>
              <h2 className={h40}>{detail.title}</h2>
              <Bar className="mt-[22px]" />
            </div>
            <Rich
              html={detail.html}
              className="text-[16px]/[27.2px] text-slate-700 lg:text-[17px]/[30.6px] [&_p]:mb-[15px] [&>p]:max-w-[860px]"
            />
            {cards.length > 0 && (
              <ul className="grid gap-5 sm:grid-cols-2 lg:mt-4 lg:grid-cols-4">
                {cards.map((i) => (
                  <li
                    key={i.title}
                    className="rounded-[16px] border border-line bg-white px-6 py-7"
                  >
                    <span className="flex size-[54px] items-center justify-center rounded-full bg-brand text-white">
                      <Icon name={i.icon} size={20} />
                    </span>
                    <h3
                      className={`${semi} mt-[18px] text-[19px]/[26.25px] font-bold text-slate-900`}
                    >
                      {i.title}
                    </h3>
                    <p className="mt-2.5 text-[15px]/[25.5px] text-slate-600">
                      {i.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );

export const Detailing = ({ detailing: d }: { detailing: C["detailing"] }) =>
  d.title && (
    <section data-keep-bg="ink" className={`${dark} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead label={d.label} title={d.title} light />
        <div className="mt-10 grid items-center gap-9 lg:mt-14 lg:grid-cols-[570.8fr_525.2fr] lg:gap-14">
          <div>
            <Rich
              html={d.html}
              className={`${body16} text-white/80! [&_a]:text-[#ff9aa2]! [&_li]:text-white/80! [&_strong]:text-white!`}
            />
            <ul className="mt-2 text-[15px]/[24px] text-white/85">
              {d.points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-4 border-b border-white/12 py-[6.5px]"
                >
                  <Check size={16} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <Picture
            src={d.image}
            className="aspect-4/3 rounded-[20px] border border-white/15"
          />
        </div>
      </div>
    </section>
  );

/* ------------------------------- Parent service page (document layout) ------------------------------- */

/** Red line that grows along the top edge of a card on hover. */
const TopLine = () => (
  <span
    aria-hidden
    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
  />
);

/** Photos of the advantage cards, by card title. Free to use under the Unsplash License.
 *  To use your own photo, put it in /public/images/advantages/ and replace `image`
 *  with its path, such as "/images/advantages/team.jpg".
 *  A card whose title is not in this list stays white on hover. */
const advantagePhoto = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=560&q=80`;

const advantagePhotos: Record<string, { image: string }> = {
  // unsplash.com/photos/HtBlQdxfG9k
  "Experienced Professionals": {
    // Zoomed in on the drawing, so the logo on the shirt is not shown.
    image: `${advantagePhoto("1503387762-592deb58ef4e")}&crop=focalpoint&fp-x=0.38&fp-y=0.75&fp-z=1.6`,
  },
  // unsplash.com/photos/3QzMBrvCeyQ
  "AIA-Trained Professionals": {
    image: advantagePhoto("1608303588026-884930af2559"),
  },
  // unsplash.com/photos/QckxruozjRg
  "Dedicated Client Teams": {
    image: advantagePhoto("1522071820081-009f0129c71c"),
  },
  // unsplash.com/photos/QrPDA15pRkM
  "Time-Zone Alignment": {
    image: advantagePhoto("1525562929550-63ef340cfe1d"),
  },
  // unsplash.com/photos/BeVGrXEktIk
  "24/7 Support": {
    image: advantagePhoto("1553775282-20af80779df7"),
  },
  // unsplash.com/photos/lVWozBOVY2M
  "Zero-Friction Production": {
    image: advantagePhoto("1618385455730-2571c38966b7"),
  },
  "Production Integration": {
    image: advantagePhoto("1618385455730-2571c38966b7"),
  },
};

/** Reasons to choose the team. Plain white cards with a number; on hover a photo fades in
 *  as the background with a dark red shade, and the text turns white. */
export const AdvantageCards = ({
  benefits: b,
  label,
}: {
  benefits: C["benefits"];
  label?: string;
}) =>
  b.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={label}
          title={b.title}
          text={b.text}
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {b.items.map((i, n) => {
            const photo = advantagePhotos[i.title];
            const onPhoto = (style: string) => (photo ? style : "");
            return (
              <li
                key={i.title}
                className="group relative isolate flex min-h-[230px] flex-col overflow-hidden rounded-[22px] border border-brand/12 bg-white px-7 pt-7 pb-8 shadow-[0_18px_40px_-28px_#90000a66] transition-shadow duration-500 ease-out-expo hover:shadow-[0_30px_60px_-26px_#90000a99]"
              >
                {/* Soft red glow in the top-right corner */}
                <span
                  aria-hidden
                  className="absolute -top-20 -right-20 -z-10 size-56 rounded-full bg-brand/10 blur-2xl"
                />
                {photo && (
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <Image
                      src={photo.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 640px"
                      className="scale-110 object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-100 motion-reduce:transition-none"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/75 to-brand-dark/40" />
                  </div>
                )}
                <span
                  aria-hidden
                  className={`${semi} self-start bg-linear-to-br from-brand to-brand-dark bg-clip-text text-[23px]/[30px] lg:text-[26px]/[33px] font-extrabold text-transparent transition-colors duration-500 ${onPhoto("group-hover:text-white")}`}
                >
                  {String(n + 1).padStart(2, "0")}
                </span>
                <div className="mt-3">
                  <h3
                    className={`${semi} text-[23px]/[30px] lg:text-[26px]/[33px] font-bold text-slate-900 transition-colors duration-500 ${onPhoto("group-hover:text-white!")}`}
                  >
                    {i.title}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-3 block h-[3px] w-9 rounded-full bg-brand transition-all duration-500 ease-out-expo group-hover:w-20"
                  />
                  <p
                    className={`mt-3.5 text-[15px]/[25px] text-slate-600 transition-colors duration-500 ${onPhoto("group-hover:text-white/85!")}`}
                  >
                    {i.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .trim();

/** Reads "bold heading + bullet list" groups from a text. What is left over is the note. */
const listGroups = (html = "") => {
  const pattern =
    /<p[^>]*>\s*<strong[^>]*>([\s\S]*?)<\/strong>\s*<\/p>\s*<ul[^>]*>([\s\S]*?)<\/ul>/g;
  return {
    groups: [...html.matchAll(pattern)].map((m) => ({
      title: plainText(m[1]),
      items: [...m[2].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((l) =>
        plainText(l[1]),
      ),
    })),
    // Kept as HTML, so links in the note stay clickable.
    note: html.replace(pattern, "").trim(),
  };
};

const groupIcons = ["cube", "ruler", "clipboard"];

/** Deliverables: light section, one card per group with a red header and a tick list. */
export const Deliverables = ({ detailing: d }: { detailing: C["detailing"] }) => {
  const { groups, note } = listGroups(d.html);
  if (groups.length === 0) return <Detailing detailing={d} />;
  return (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead label={d.label} title={d.title} />
        <ul className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
          {groups.map((g, n) => {
            const icon = groupIcons[n % groupIcons.length];
            return (
              <li
                key={g.title}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-brand/15 bg-white transition-colors duration-500 hover:border-brand/50"
              >
                <div className="relative flex items-center gap-4 overflow-hidden bg-linear-to-br from-brand to-brand-dark px-7 py-7 text-white">
                  {/* Large faint icon in the corner of the header */}
                  <Icon
                    name={icon}
                    size={128}
                    strokeWidth={1}
                    className="pointer-events-none absolute -right-5 -bottom-9 text-white/15"
                  />
                  <span className="relative flex size-13 shrink-0 items-center justify-center rounded-[15px] bg-white text-brand">
                    <Icon name={icon} size={24} strokeWidth={2} />
                  </span>
                  <h3
                    className={`${semi} relative text-[22px]/[28px] font-bold text-white!`}
                  >
                    {g.title}
                  </h3>
                </div>
                <ul className="grow px-7 py-4">
                  {g.items.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3.5 border-b border-line py-4 text-[16px]/[24px] font-medium text-slate-700 last:border-0"
                    >
                      <span className="mt-px flex size-[22px] shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                        <Icon name="tick" size={11} strokeWidth={4} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        {note && (
          <div className="mx-auto mt-8 w-fit max-w-full rounded-[16px] border border-brand/15 bg-white px-6 py-3.5">
            <Rich
              html={note}
              className="text-center text-[15px]/[24px] font-medium text-slate-700 [&_a]:font-semibold [&_a]:text-brand! [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-brand-dark! [&_p]:mb-0!"
            />
          </div>
        )}
      </div>
    </section>
  );
};

/** Photos of the building types, by title. Free to use under the Unsplash License.
 *  To use your own photo, put it in /public/images/applications/ and replace `image`. */
const applicationPhoto = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=500&q=80`;

const applicationPhotos: Record<string, { image: string; alt: string }> = {
  // unsplash.com/photos/4453DIQWtsQ
  "Residential Buildings": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  // unsplash.com/photos/Wm8opOd-MDE
  "Commercial Buildings": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  // unsplash.com/photos/eHD8Y1Znfpk
  "Office and Corporate Spaces": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  // unsplash.com/photos/Accg0bUgp7k
  "Hospitality Projects": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  // unsplash.com/photos/PDRFeeDniCk
  "Educational Facilities": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  // unsplash.com/photos/IKf-H_mPoh0
  "Institutional Buildings": {
    image: applicationPhoto("1656849093674-937910978e7a"),
    alt: "Public library with open floors and white stairs",
  },
  // unsplash.com/photos/hMMbIptXPjI
  "Retail and Mixed-Use Developments": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  // unsplash.com/photos/Dqvb5xO0_Vg
  "Renovation and Retrofit Projects": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  // Revit Family Creation page. Placeholder photos from Unsplash: replace them with your own when ready.
  "Residential Building Components": {
    image: applicationPhoto("1600585154340-be6161a56a0c"),
    alt: "Modern two-storey house with large windows at dusk",
  },
  "Commercial Building Components": {
    image: applicationPhoto("1486406146926-c627a92ad1ab"),
    alt: "Office towers seen from street level",
  },
  "Doors, Windows and Openings": {
    image: applicationPhoto("1509644851169-2acc08aa25b5"),
    alt: "Wide window with white frames and a garden view",
  },
  "Furniture and Interior Fixtures": {
    image: applicationPhoto("1513694203232-719a280e022f"),
    alt: "Sofa, chest of drawers and floor lamp in a bright room",
  },
  "Kitchen and Bathroom Fixtures": {
    image: applicationPhoto("1556911220-bff31c812dba"),
    alt: "Kitchen with white cabinets, cooktop and built-in oven",
  },
  "Curtain Wall and Façade Systems": {
    image: applicationPhoto("1431576901776-e539bd916ba2"),
    alt: "Glass curtain wall facades reflecting orange light",
  },
  "Manufacturer Product Content": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Project-Specific BIM Libraries": {
    image: applicationPhoto("1542621334-a254cf47733d"),
    alt: "Pencil and scale ruler on a technical drawing",
  },
  // CAD drafting pages: Architectural, Structural and Interior.
  "Single-Family Residential": {
    image: applicationPhoto("1600585154340-be6161a56a0c"),
    alt: "Modern two-storey house with large windows at dusk",
  },
  "Multi-Family Residential": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Office and Corporate Facilities": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Industrial Buildings": {
    image: applicationPhoto("1513828583688-c52646db42da"),
    alt: "Steel pipes and tanks inside an industrial plant",
  },
  "Industrial Facilities": {
    image: applicationPhoto("1513828583688-c52646db42da"),
    alt: "Steel pipes and tanks inside an industrial plant",
  },
  "Residential and Multi-Family Buildings": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Healthcare and Institutional Buildings": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Educational Institutions": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Residential Developments": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Industrial and Warehouse Facilities": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Commercial and Office Buildings": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Industrial Plants": {
    image: applicationPhoto("1513828583688-c52646db42da"),
    alt: "Steel pipes and tanks inside an industrial plant",
  },
  "Manufacturing Facilities": {
    image: applicationPhoto("1504917595217-d4dc5ebe6122"),
    alt: "Sparks from grinding metal in a workshop",
  },
  "Power and Utility Facilities": {
    image: applicationPhoto("1473341304170-971dccb5ac1e"),
    alt: "Power lines at sunset",
  },
  "Water and Wastewater Facilities": {
    image: `${applicationPhoto("1513828583688-c52646db42da")}&crop=focalpoint&fp-x=0.75&fp-y=0.6&fp-z=1.8`,
    alt: "Steel pipes and valves in a plant",
  },
  "Process and Mechanical Plantrooms": {
    image: "/images/bim/mep-plant.webp",
    alt: "3D model of plant room pumps and pipework",
  },
  "HVAC Equipment Libraries": {
    image: "/images/bim/mep-duct.webp",
    alt: "3D model of ductwork and air handling equipment",
  },
  "Mechanical Plantroom Components": {
    image: "/images/bim/mep-plant.webp",
    alt: "3D model of plant room pumps and pipework",
  },
  "Air Distribution Components": {
    image: "/images/bim/mep-systems.webp",
    alt: "3D model of ducts and pipes above a ceiling",
  },
  "Electrical Fixtures and Devices": {
    image: applicationPhoto("1524484485831-a92ffc0de03f"),
    alt: "Pendant light above a counter",
  },
  "Electrical Equipment Content": {
    image: "/images/bim/mep-electrical.webp",
    alt: "3D model of electrical equipment and cable trays",
  },
  "Plumbing Fixtures and Equipment": {
    image: applicationPhoto("1585704032915-c3400ca199e7"),
    alt: "Chrome bath tap and shower hose",
  },
  "MEP Manufacturer Product Libraries": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Project-Specific BIM Content Libraries": {
    image: applicationPhoto("1542621334-a254cf47733d"),
    alt: "Pencil and scale ruler on a technical drawing",
  },
  "Commercial Office Buildings": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Education and Institutional Buildings": {
    image: applicationPhoto("1656849093674-937910978e7a"),
    alt: "Public library with open floors and white stairs",
  },
  "Hospitality Developments": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Retail and Mixed-Use Projects": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Commercial Building Bid Packages": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Office and Corporate Developments": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Residential Building Projects": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Hospitality and Mixed-Use Projects": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Education Facilities": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Retail and Tenant Improvement Projects": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Single-Family Residential Interiors": {
    image: applicationPhoto("1513694203232-719a280e022f"),
    alt: "Sofa, chest of drawers and floor lamp in a bright room",
  },
  "Multifamily Residential Interiors": {
    image: applicationPhoto("1556911220-bff31c812dba"),
    alt: "Kitchen with white cabinets, cooktop and built-in oven",
  },
  "Commercial Office Interiors": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Hospitality and Hotel Interiors": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Education and Institutional Interiors": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Renovation and Tenant Improvement Interiors": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  "Single-Family Residential Projects": {
    image: applicationPhoto("1600585154340-be6161a56a0c"),
    alt: "Modern two-storey house with large windows at dusk",
  },
  "Multifamily Residential Developments": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Hospitality and Leisure Projects": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Interior Design Presentations": {
    image: applicationPhoto("1513694203232-719a280e022f"),
    alt: "Sofa, chest of drawers and floor lamp in a bright room",
  },
  "Renovation and Redevelopment Projects": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  "Healthcare Facilities": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Mixed-Use Developments": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Parking Structures": {
    image: applicationPhoto("1506521781263-d8422e82f27a"),
    alt: "Cars parked on a concrete parking deck seen from above",
  },
  "Infrastructure and Civil Structures": {
    image: applicationPhoto("1470723710355-95304d8aece4"),
    alt: "City highways at night with light trails",
  },
  "Warehouses and Distribution Centres": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Multi-Storey Buildings": {
    image: applicationPhoto("1486406146926-c627a92ad1ab"),
    alt: "Office towers seen from street level",
  },
  "Canopies and Entrance Structures": {
    image: applicationPhoto("1487958449943-2429e8be8625"),
    alt: "Glass and metal building with an overhanging upper floor",
  },
  "Renovation and Structural Alteration": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  "Warehouses and Logistics Facilities": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Educational and Institutional Buildings": {
    image: applicationPhoto("1656849093674-937910978e7a"),
    alt: "Public library with open floors and white stairs",
  },
  "Residential Interiors": {
    image: applicationPhoto("1513694203232-719a280e022f"),
    alt: "Sofa, chest of drawers and floor lamp in a bright room",
  },
  "Commercial Interiors": {
    image: applicationPhoto("1497366216548-37526070297c"),
    alt: "Corridor with glass partitions and a polished floor",
  },
  "Office and Corporate Interiors": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Hospitality and Restaurant Interiors": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Retail and Showroom Interiors": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Healthcare Interiors": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Healthcare and Institutional Facilities": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Educational and Institutional Interiors": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Renovation and Tenant Improvement Projects": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
};

/** Splits a title into two lines of similar length, always between words. */
const twoLines = (title: string): string[] => {
  const words = title.split(" ");
  if (words.length < 2) return [title];
  const options = words
    .slice(1)
    .map((_, i) => [
      words.slice(0, i + 1).join(" "),
      words.slice(i + 1).join(" "),
    ]);
  const longest = (lines: string[]) => Math.max(...lines.map((l) => l.length));
  return options.reduce((best, o) => (longest(o) < longest(best) ? o : best));
};

/** Building types: white cards with a photo, a number pill and the name, four in a row. */
export const ApplicationCards = ({
  industries: s,
  descriptions = {},
}: {
  industries: C["industries"];
  /** Optional text below a title, by title. */
  descriptions?: Record<string, string>;
}) =>
  s.title && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={s.label}
          title={s.title}
          text={s.text}
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {s.items.map((i, n) => {
            const photo = applicationPhotos[i.title];
            return (
              <li
                key={i.title}
                className="group rounded-[28px] border border-line bg-white p-5 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-slate-100">
                  {photo ? (
                    <Image
                      src={photo.image}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                  ) : (
                    // No photo for this title: show the icon of the item instead of an empty box.
                    <span className="absolute inset-0 flex items-center justify-center bg-blush text-brand-dark">
                      <Icon name={i.icon} size={56} strokeWidth={1.5} />
                    </span>
                  )}
                  <span
                    aria-hidden
                    className="absolute top-3 left-3 rounded-full bg-white/95 px-3.5 py-2 text-[13px]/[1] font-extrabold tracking-[.5px] text-brand"
                  >
                    {String(n + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className={`${semi} px-1 pt-6 pb-3 text-[20px]/[25px] font-extrabold text-slate-900 transition-colors duration-300 group-hover:text-brand`}
                >
                  {twoLines(i.title).map((line, l) => (
                    <span key={line} className="block whitespace-nowrap">
                      {l > 0 && <span className="sr-only"> </span>}
                      {line}
                    </span>
                  ))}
                </h3>
                {descriptions[i.title] && (
                  <p className="px-1 pb-3 text-[15px]/[24px] text-slate-600">
                    {descriptions[i.title]}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );

export const Pair = ({ pair }: { pair: C["pair"] }) =>
  pair.items.length > 0 && (
    <section
      className={pair.title ? "py-14 lg:py-[88px]" : "pt-10 pb-14 lg:pb-[88px]"}
    >
      {pair.title && (
        <div className={`${box} mb-10 lg:mb-14`}>
          <SectionHead title={pair.title} />
        </div>
      )}
      <ul
        className={`${box} grid gap-6 ${pair.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
      >
        {pair.items.map((p) => (
          <li
            key={p.title}
            className={`rounded-[20px] border border-line bg-white px-6 py-8 shadow-[0_2px_12px_#1208090a] lg:px-[34px] lg:py-9 ${cardFx}`}
          >
            <h2
              className={`${semi} text-[24px]/[1.2] font-extrabold text-slate-900 lg:text-[22px]/[30px]`}
            >
              {p.title}
            </h2>
            <Rich
              html={p.html}
              className="mt-3.5 text-[15px]/[27px] text-slate-600 [&_p]:mb-[15px]"
            />
          </li>
        ))}
      </ul>
    </section>
  );

/* ------------------------------- Services ------------------------------- */

const SmallButtons = ({
  phone,
  className = "",
}: { className?: string } & Phone) => (
  <div className={`flex flex-wrap gap-3 ${className}`}>
    <Button href="#contact" tone="dark" size={13}>
      Share Your Project
    </Button>
    <CallButton phone={phone} tone="onRed" size={13} />
  </div>
);

/** Icon cards. The optional call to action closes the list. */
/* Card count ke hisaab se columns: 2 → 2 columns | 4, 8, 12 → 4 columns | 3, 6, 9 → 3 columns | baaki → purana layout */
const gridCols = (count: number) => {
  if (count === 2) return "sm:grid-cols-2";
  // 5 cards: three on top, two centered below.
  if (count === 5)
    return "sm:grid-cols-2 lg:grid-cols-6 lg:[&>li]:col-span-2 lg:[&>li:nth-child(4)]:col-start-2";
  if (count % 4 === 0) return "sm:grid-cols-2 lg:grid-cols-4";
  if (count % 3 === 0) return "sm:grid-cols-2 lg:grid-cols-3";
  return "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
};

/** Photos behind the service cards on hover, by card title. Free to use under the Unsplash License.
 *  To use your own photo, put it in /public/images/services/ and replace the link. */
const servicePhoto = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=800&q=80`;

const servicePhotos: Record<string, string> = {
  // unsplash.com/photos/C-zio8nFBDg
  "Architectural BIM Modeling Services": servicePhoto("1653164488636-7407bec89281"),
  // unsplash.com/photos/S3cF3QeZ7Zs
  "Revit Family Creation Services": servicePhoto("1770200574989-a4cca2c70c00"),
  // unsplash.com/photos/Yn8D5B8C-eY
  "Architectural CAD to BIM Services": servicePhoto("1603901622056-0a5bee231395"),
  "CAD to BIM Services": servicePhoto("1603901622056-0a5bee231395"),
  // Structural BIM cards
  "Structural BIM Modeling": "/images/bim/concrete-frame.webp",
  "Structural Steel Detailing": servicePhoto("1504917595217-d4dc5ebe6122"),
  "Rebar Detailing": `${servicePhoto("1541888946425-d81bb19240f5")}&crop=focalpoint&fp-x=0.4&fp-y=0.35&fp-z=2`,
  "Structural Shop Drawings": servicePhoto("1542621334-a254cf47733d"),
  // MEP BIM cards
  "MEP BIM Modeling Services": "/images/bim/mep-plant.webp",
  "Mechanical BIM Services": "/images/bim/mep-duct.webp",
  "Electrical BIM Services": "/images/bim/mep-electrical.webp",
  "Plumbing BIM Services": servicePhoto("1585704032915-c3400ca199e7"),
  "Fire Protection BIM Services": "/images/bim/mep-systems.webp",
  "MEP Shop Drawing Services": servicePhoto("1542621334-a254cf47733d"),
  "MEP Spool Drawing Services": servicePhoto("1513828583688-c52646db42da"),
  "MEP Revit Family Creation": servicePhoto("1770200574989-a4cca2c70c00"),
  "MEP Pre-Bid Estimation Services": `${servicePhoto("1503387762-592deb58ef4e")}&crop=focalpoint&fp-x=0.38&fp-y=0.75&fp-z=1.6`,
  // 3D rendering cards
  "3D Interior Rendering Services": "/images/bim/interior.webp",
  "3D Exterior Rendering Services": "/images/bim/house.webp",
  "Architectural Walkthrough Services": "/images/bim/arch-night.webp",
  // CAD drafting cards
  "Architectural CAD Drafting Services": servicePhoto("1542621334-a254cf47733d"),
  // Zoomed in on the reinforcement, so the people on site are not shown.
  "Structural CAD Drafting Services": `${servicePhoto("1541888946425-d81bb19240f5")}&crop=focalpoint&fp-x=0.4&fp-y=0.35&fp-z=2`,
  "MEP CAD Drafting Services": servicePhoto("1513828583688-c52646db42da"),
  "Interior CAD Drafting Services": servicePhoto("1513694203232-719a280e022f"),
  // Zoomed in on the drawing, so the logo on the shirt is not shown.
  "Construction Documentation Services": `${servicePhoto("1503387762-592deb58ef4e")}&crop=focalpoint&fp-x=0.38&fp-y=0.75&fp-z=1.6`,
};

export const IconCards = ({
  offerings: o,
  helper,
  phone,
  darkHelper = false,
  cta,
}: {
  offerings: C["offerings"];
  helper?: C["helper"];
  darkHelper?: boolean;
  /** Link text at the bottom of every card that has a page to open. */
  cta?: string;
} & Phone) =>
  o.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead
          textClass="text-[16px]/[28.8px] text-slate-600"
          label={o.label}
          title={o.title}
          text={o.text}
        />
        <ul
          className={`mt-10 grid gap-[18px] lg:mt-14 ${gridCols(o.items.length)}`}
        >
          {o.items.map((item, n) => {
            const photo = cta ? servicePhotos[item.title] : undefined;
            const onPhoto = (style: string) => (photo ? style : "");
            const inside = (
              <>
                {/* Photo that fades in behind the text on hover */}
                {photo && (
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
                      className="scale-110 object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-100 motion-reduce:transition-none"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/80 to-brand-dark/45" />
                  </span>
                )}
                {/* Large faint number in the top-right corner, turns red on hover */}
                <span
                  aria-hidden
                  className={`${semi} pointer-events-none absolute top-5 right-6 text-[60px]/[1] font-extrabold text-slate-900/[.05] transition-colors duration-500 ${photo ? "group-hover:text-white/40" : "group-hover:text-brand/15"} lg:top-6 lg:right-7 lg:text-[64px]`}
                >
                  {String(n + 1).padStart(2, "0")}
                </span>
                {/* Large icon at the top */}
                <span className="relative flex size-[72px] shrink-0 items-center justify-center rounded-[18px] bg-blush text-brand-dark transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon name={item.icon} size={34} />
                </span>
                {/* Title and text below the icon */}
                <div className="relative mt-6">
                  <h3
                    className={`${semi} text-[20px]/[1.25] font-bold text-slate-900 lg:text-[19px]/[1.3] ${onPhoto("transition-colors duration-500 group-hover:text-white!")}`}
                  >
                    {item.title}
                  </h3>
                  <p className={`mt-2.5 text-[15px]/[1.6] whitespace-pre-line text-slate-600 lg:text-[14.5px]/[1.6] ${onPhoto("transition-colors duration-500 group-hover:text-white/85!")}`}>
                    {item.text}
                  </p>
                </div>
                {cta && item.href && (
                  <span className={`relative mt-auto pt-5 text-[15px]/[20px] font-bold text-brand ${onPhoto("transition-colors duration-500 group-hover:text-white!")}`}>
                    {cta} <span aria-hidden>→</span>
                  </span>
                )}
              </>
            );
            /* Card grows with its text, so nothing spills out. Cards in one row share the same height. */
            const style = `group relative isolate flex min-h-[300px] flex-col overflow-hidden ${card} p-7`;
            return (
              <li key={item.title} className="flex">
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`${style} w-full transition-colors hover:border-brand/50`}
                  >
                    {inside}
                  </Link>
                ) : (
                  <div className={`${style} w-full`}>{inside}</div>
                )}
              </li>
            );
          })}
        </ul>
        {helper?.title && darkHelper && (
          <div
            className={`${dark} mt-[18px] grid items-center gap-6 rounded-[16px] border-l-4 border-brand px-6 py-8 shadow-[0_18px_44px_rgba(38,37,37,.18)] lg:grid-cols-[1fr_auto] lg:gap-10 lg:px-12 lg:py-10`}
          >
            <div>
              <h2 className={`${semi} text-[22px]/[30px] font-extrabold`}>
                {helper.title}
              </h2>
              <p className="mt-2 text-[16px]/[26.4px] text-white/80">
                {helper.text}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="#contact" tone="red" arrow>
                Share Your Project
              </Button>
              <CallButton phone={phone} tone="ghost" icon="phoneSolid" />
            </div>
          </div>
        )}
        {helper?.title && !darkHelper && (
          <div className="mt-[18px] rounded-[12px] bg-brand p-6 text-white lg:p-8">
            <h2 className={`${semi} text-[20px]/[27px] font-extrabold`}>
              {helper.title}
            </h2>
            <p className="mt-3 mb-[27px] text-[14px]/[22.4px] text-white/90">
              {helper.text}
            </p>
            <SmallButtons phone={phone} className="lg:justify-center" />
          </div>
        )}
      </div>
    </section>
  );

/** Who we help: heading with a red bar and icon cards, for design 12. */
export const Audience = ({ audience: a }: { audience: C["audience"] }) =>
  a.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead
          titleClass={h36}
          textClass="text-[16px]/[28.8px] text-slate-600"
          label={a.label}
          title={a.title}
          text={a.text}
        />
        <ul className="mt-10 lg:mt-14 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {a.items.map((i) => (
            <li key={i.title} className={`${card} px-6 py-[26px]`}>
              <span className="flex size-12 items-center justify-center rounded-[10px] bg-blush text-brand-dark">
                <Icon name={i.icon} size={20} />
              </span>
              <h3
                className={`${semi} mt-4 text-[17px]/[23.4px] font-bold text-slate-900`}
              >
                {i.title}
              </h3>
              <p className="mt-2.5 text-[14px]/[23.1px] text-slate-600">
                {i.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

/** Two pictures side by side, before and after, for design 13. */
export const Compare = ({ compare: c }: { compare: C["compare"] }) => {
  if (!c.title) return null;
  const sides = [
    {
      image: c.before,
      label: c.beforeLabel,
      text: c.beforeText,
      style: "border border-line shadow-[0_18px_44px_rgba(38,37,37,.1)]",
      badge: "bg-night",
    },
    {
      image: c.image,
      label: c.afterLabel,
      text: c.afterText,
      style: "border-2 border-brand shadow-[0_18px_44px_rgba(201,4,40,.16)]",
      badge: "bg-brand",
    },
  ];
  return (
    <section className={`${tint} py-14 lg:py-24`}>
      <div className={box}>
        <div className="mx-auto max-w-[820px] text-center">
          <Label>{c.label}</Label>
          <h2 className={`mt-3.5 ${h38}`}>{c.title}</h2>
          <p className={`mt-3.5 ${body17}`}>{c.text}</p>
        </div>
        <ul className="mt-10 grid gap-7 lg:mt-[59px] lg:grid-cols-2">
          {sides.map((s) => (
            <li
              key={s.label}
              className={`rounded-[20px] bg-white px-4 pt-4 pb-[22px] ${s.style}`}
            >
              <p
                className={`inline-block rounded-[50px] px-3.5 py-[7px] text-[12px]/[12px] font-bold tracking-[1.5px] text-white uppercase ${s.badge}`}
              >
                {s.label}
              </p>
              <Picture
                src={s.image}
                sizes="(max-width: 1024px) 100vw, 530px"
                className="mt-3.5 h-[230px] rounded-[12px] lg:h-[340px]"
              />
              <p className="mt-3.5 px-1.5 text-[15px]/[24.75px] text-slate-600">
                {s.text}
              </p>
            </li>
          ))}
        </ul>
        {c.items.length > 0 && (
          <ul className="mt-7 grid gap-[18px] sm:grid-cols-2 lg:mt-11 lg:grid-cols-4">
            {c.items.map((i) => (
              <li key={i.title} className={`${card} px-[22px] py-6`}>
                <Icon
                  name={i.icon}
                  size={26}
                  strokeWidth={2.2}
                  className="text-brand"
                />
                <h3
                  className={`${semi} mt-3.5 text-[16px]/[21px] font-bold text-slate-900`}
                >
                  {i.title}
                </h3>
                <p className="mt-1.5 text-[14px]/[22.4px] text-slate-600">
                  {i.text}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

/** Dark section with a centered title and icon cards below, for design 14. */
export const DarkCards = ({
  improvements: m,
}: {
  improvements: C["improvements"];
}) =>
  m.items.length > 0 && (
    <section data-keep-bg="ink" className={`${dark} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={m.label}
          title={m.title}
          text={m.text}
          light
        />
        <ul className="mt-10 grid gap-[18px] sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {m.items.map((i) => (
            <li
              key={i.title}
              className="rounded-[20px] border border-white/15 bg-white/5 px-6 pt-7 pb-[26px] transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-[#ff9aa2]/40 hover:bg-white/8"
            >
              <Ring
                icon={i.icon}
                size={61}
                className="border-[#ff9aa2]! text-[#ff9aa2]!"
              />
              <h3 className={`${semi} mt-4 text-[17px]/[24.7px] font-bold`}>
                {i.title}
              </h3>
              <div className="mt-2 text-[15px]/[24.75px] text-white/70 [&>p+p]:mt-3">
                <Paragraphs text={i.text} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

export const PictureCards = ({
  offerings: o,
  helper,
  phone,
}: { offerings: C["offerings"]; helper: C["helper"] } & Phone) =>
  o.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead label={o.label} title={o.title} text={o.text} />
        <ul className="mt-10 lg:mt-14 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {o.items.map((item) => {
            const inside = (
              <>
                <Picture
                  src={item.image}
                  sizes="(max-width: 768px) 100vw, 350px"
                  className="h-[190px] rounded-[14px]"
                />
                <div className="px-1.5 pt-3">
                  <h3
                    className={`${semi} text-[17px]/[24.7px] font-bold text-slate-900 transition-colors group-hover:text-brand`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 mb-[15px] text-[15px]/[24.75px] whitespace-pre-line text-slate-600">
                    {item.text}
                  </p>
                </div>
              </>
            );
            const style = `group block h-full ${card} px-3 pt-3 pb-[22px]`;
            return (
              <li key={item.title}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`${style} transition-colors hover:border-brand/50`}
                  >
                    {inside}
                  </Link>
                ) : (
                  <div className={style}>{inside}</div>
                )}
              </li>
            );
          })}
          {helper.title && (
            <li className="flex flex-col justify-center rounded-[12px] bg-brand px-6 py-7 text-white">
              <h3 className="text-[20px]/[27px] font-extrabold">
                {helper.title}
              </h3>
              <p className="mt-3.5 mb-[27px] text-[14px]/[22.4px] text-white/90">
                {helper.text}
              </p>
              <SmallButtons phone={phone} />
            </li>
          )}
        </ul>
      </div>
    </section>
  );

export const DarkTabs = ({ offerings: o }: { offerings: C["offerings"] }) =>
  o.items.length > 0 && (
    <section
      data-keep-bg="ink"
      className="bg-slate-900 py-14 text-white lg:py-[104px]"
    >
      <div className={box}>
        <SectionHead
          titleClass={h44}
          textClass="text-[16px]/[27.2px] text-white/75 lg:text-[17px]/[29.75px]"
          title={o.title}
          text={o.text}
          light
        />
        <div className={o.text ? "mt-10 lg:mt-[63px]" : "mt-10 lg:mt-[73px]"}>
          <ServiceTabs items={o.items} />
        </div>
      </div>
    </section>
  );

/* ------------------------------- Calls to action ------------------------------- */

export const Banner = ({
  banner,
  phone,
  narrow = false,
}: { banner: C["banner"]; narrow?: boolean } & Phone) =>
  banner.title && (
    <section className="pt-12 pb-6 lg:pt-16">
      <div className={box}>
        <div
          data-narrow={narrow || undefined}
          className="flex flex-col items-center gap-6 rounded-[24px] bg-brand px-6 py-10 text-center text-white lg:px-16 lg:py-14"
        >
          <div className="max-w-[820px]">
            <h2
              className={`${semi} text-[23px]/[1.2] font-extrabold lg:text-[27px]/[34px]`}
            >
              {banner.title}
            </h2>
            <Bar className="mx-auto mt-4 bg-white!" />
            <p className="mt-4 text-[16px]/[26.4px] text-white/90 lg:text-[17px]/[28px]">
              {banner.text}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="#contact" tone="dark">
              Share Your Project
            </Button>
            <CallButton phone={phone} tone="onRed" />
          </div>
        </div>
      </div>
    </section>
  );

export const GradientCta = ({
  helper,
  phone,
  tight = false,
  email,
}: { helper: C["helper"]; tight?: boolean; email?: string } & Phone) =>
  helper.title && (
    <section className={tight ? "py-6" : "pt-10 pb-14 lg:pb-24"}>
      <div className={box}>
        <div className="flex flex-col items-center gap-7 rounded-[24px] bg-linear-120 from-brand to-brand-dark px-6 py-10 text-center text-white shadow-[0_24px_50px_-10px_rgba(143,0,8,.45)] lg:rounded-[28px] lg:px-16 lg:py-14">
          <div className="max-w-[820px]">
            <h2
              className={`${semi} text-[27px]/[1.12] font-bold lg:text-[32px]/[40px]`}
            >
              {helper.title}
            </h2>
            <p className="mt-3 mb-[15px] text-[16px]/[27px] font-medium text-white/90 lg:text-[18px]/[28.8px]">
              {helper.text}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {email && (
              <Button
                href={`mailto:${email}`}
                tone="onRedSoft"
                size={17}
                icon="mailSolid"
              >
                Email Us
              </Button>
            )}
            <Button href="#contact" tone="dark" size={17} arrow>
              {email ? "Contact Us" : "Share Your Project"}
            </Button>
            <CallButton
              phone={phone}
              tone="onRedSoft"
              size={17}
              icon="phoneSolid"
            />
          </div>
        </div>
      </div>
    </section>
  );

export const PhotoCta = ({
  start,
  site,
}: {
  start: C["start"];
  site: ServiceData["site"];
}) =>
  start.title && (
    <section
      data-keep-bg="ink"
      className="relative isolate overflow-hidden bg-slate-900 py-16 text-center text-white lg:py-[120px]"
    >
      {start.image && (
        <Image
          src={start.image}
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
      )}
      <span aria-hidden className="absolute inset-0 -z-10 bg-slate-900/85" />
      <div className={box}>
        <div className="mx-auto max-w-[780px]">
          <h2
            className={`${semi} text-[27px]/[1.18] font-bold lg:text-[40px]/[49px]`}
          >
            {start.title}
          </h2>
          <div className="mt-5 text-[16px]/[27px] text-white/85 lg:text-[18px]/[29.7px] [&>p]:mb-[15px]">
            <Paragraphs text={start.text} />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#contact" tone="red" size={17} arrow>
              Talk to our BIM Experts
            </Button>
            <CallButton
              phone={site.phone}
              tone="soft"
              size={17}
              icon="phoneSolid"
            />
            <Button
              href={`mailto:${site.email}`}
              tone="soft"
              size={17}
              icon="mailSolid"
            >
              Email Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );

/** Dark box with a button: beside the text, in one row, or below it. */
export const DarkCta = ({
  cta,
  phone,
  layout,
}: {
  cta: { label?: string; title: string; text: string };
  layout: "side" | "row" | "below";
} & Phone) => {
  if (!cta.title) return null;
  const shell = {
    side: "grid items-center gap-7 rounded-[20px] border-t-4 py-9 lg:grid-cols-[594fr_350fr] lg:gap-20 lg:px-16 lg:py-14",
    row: "grid items-center gap-6 rounded-[16px] border-l-4 py-8 lg:grid-cols-[1fr_auto] lg:gap-12 lg:px-[52px] lg:py-12",
    below: "rounded-[16px] border-l-[6px] py-8 lg:px-12 lg:py-11",
  }[layout];
  return (
    <section
      className={
        layout === "row"
          ? "py-14 lg:py-[72px]"
          : layout === "side"
            ? `${tint} pb-14 lg:pb-[88px]`
            : `${tint} pt-14 pb-8 lg:pt-16 lg:pb-6`
      }
    >
      <div className={box}>
        <div
          className={`${dark} ${shell} border-brand px-6 shadow-[0_18px_44px_rgba(38,37,37,.18)]`}
        >
          <div>
            <Label light className="mb-3">
              {cta.label}
            </Label>
            {layout === "side" && <Bar className="mb-4" />}
            <h2
              style={{ textAlign: "center" }}
              className={`${semi} font-extrabold ${layout === "side" ? "text-[25px]/[1.2] lg:text-[32px]/[40px]" : "text-[23px]/[1.25] lg:text-[28px]/[36px]"}`}
            >
              {cta.title}
            </h2>
            <div className="mt-3 max-w-[820px] text-[16px]/[27.2px] text-white/80 [&>p+p]:mt-3">
              <Paragraphs text={cta.text} />
            </div>
          </div>
          <div
            className={
              layout === "side"
                ? "flex flex-col gap-3"
                : `flex flex-wrap gap-3 ${layout === "below" ? "mt-6" : ""}`
            }
          >
            <Button
              href="#contact"
              tone="red"
              size={layout === "below" ? 15 : 17}
              arrow={layout !== "below"}
            >
              {layout === "row"
                ? "Talk to our BIM Experts"
                : "Share Your Project"}
            </Button>
            {layout !== "row" && (
              <CallButton
                phone={phone}
                tone="ghost"
                size={layout === "side" ? 17 : 15}
                icon={layout === "side" ? "phoneSolid" : undefined}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/** Dark box with a light card inside, for design 16. */
export const OfferCta = ({
  banner,
  helper,
  phone,
}: { banner: C["banner"]; helper: C["helper"] } & Phone) =>
  banner.title && (
    <section className="pt-14 pb-2 lg:pt-20 lg:pb-6">
      <div className={box}>
        <div
          className={`${dark} grid items-center gap-8 rounded-[18px] border-b-4 border-brand px-6 py-9 lg:grid-cols-[566fr_419fr] lg:gap-[63px] lg:py-12 lg:pr-12 lg:pl-14`}
        >
          <div>
            <h2
              className={`${semi} text-[25px]/[1.2] font-extrabold lg:text-[31px]/[40px]`}
            >
              {banner.title}
            </h2>
            <Bar className="mt-[18px]" />
            <p className="mt-[18px] text-[16px]/[27.2px] text-white/80 lg:text-[17px]/[28.9px]">
              {banner.text}
            </p>
          </div>
          <div className="rounded-[14px] bg-blush p-6 text-[16px]/[26.4px] text-slate-800 lg:p-7">
            {helper.text && <p>{helper.text}</p>}
            {helper.title && <p className="mt-4 font-bold">{helper.title}</p>}
            <div className="mt-6 flex flex-col gap-3">
              <Button href="#contact" tone="red" arrow>
                Contact Us
              </Button>
              <CallButton phone={phone} tone="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );

/* ------------------------------- Process, reasons, industries ------------------------------- */

const StepColumns = ({
  children,
  three = false,
}: {
  children: React.ReactNode;
  three?: boolean;
}) => (
  <ol
    className={`mt-9 grid gap-x-5 gap-y-8 sm:grid-cols-2 ${three ? "lg:grid-cols-3 lg:gap-y-5" : "lg:grid-cols-4 lg:pr-8"}`}
  >
    {children}
  </ol>
);
const stepItem = "border-t-[3px] border-slate-900 pt-[18px] last:border-brand";

/** Shown when a process section has no picture of its own. */
const stepsDummy =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&h=750&q=80";

export const Steps = ({
  process: p,
  red = false,
}: {
  process: C["process"];
  /** Red cards with white text. */
  red?: boolean;
}) => {
  if (p.steps.length === 0) return null;
  const total = p.steps.length;
  return (
    <section className="py-12 lg:py-16">
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={p.label}
          title={p.title}
          text={p.text}
        />

        <div className="mt-10 grid items-stretch gap-8 lg:mt-14 lg:grid-cols-[502.3fr_593.7fr] lg:gap-12">
          {/* Left: picture (dummy when none is set) */}
          <div
            className={`relative min-w-0 overflow-hidden rounded-[20px] ${shadow}`}
          >
            <Picture
              src={p.image || stepsDummy}
              className="aspect-4/3 h-full w-full rounded-[20px] lg:aspect-auto lg:min-h-[420px]"
            />
          </div>

          {/* Right: outlined step cards with a ring icon */}
          <ol className="grid content-start gap-5">
            {p.steps.map((s, i) => (
              <li
                key={s.title}
                className={`group flex items-start gap-[22px] p-6 lg:px-8 lg:py-7 ${
                  red
                    ? "rounded-[20px] bg-linear-to-br from-brand to-brand-dark transition-transform duration-500 ease-out-expo hover:-translate-y-1"
                    : `${card} ${
                        i === 0
                          ? "border-brand/40! shadow-[0_24px_48px_-22px_#90000a59]!"
                          : ""
                      }`
                }`}
              >
                <Ring
                  icon={s.icon || "check"}
                  size={61}
                  className={red ? "border-white! text-white!" : ""}
                />
                <div className="min-w-0 grow">
                  <p className={`text-[13px]/[13px] font-bold tracking-[1px] uppercase ${red ? "text-white!" : "text-brand-dark"}`}>
                    Step {i + 1}{" "}
                    <span className={red ? "text-white/75!" : "text-slate-400"}>
                      / {total}
                    </span>
                  </p>
                  <h3
                    className={`${semi} mt-2.5 text-[18px]/[25.2px] font-bold lg:text-[20px]/[28px] ${red ? "text-white!" : "text-slate-900 transition-colors group-hover:text-brand"}`}
                  >
                    {s.title}
                  </h3>
                  <p className={`mt-2 text-[16px]/[26.4px] ${red ? "text-white/90!" : "text-slate-600"}`}>
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {p.note && (
          <p className="mt-6 text-center text-[16px]/[28.8px] text-slate-600 italic">
            {p.note}
          </p>
        )}
      </div>
    </section>
  );
};

export const Levels = ({ levels: l }: { levels: C["levels"] }) =>
  l.title && (
    <section className="py-14 lg:py-[88px]">
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={l.label}
          title={l.title}
          text={l.text}
        />
        {l.image && (
          <Picture
            src={l.image}
            className={`mx-auto mt-10 aspect-[502/289] max-w-[760px] rounded-[20px] lg:mt-14 ${shadow}`}
          />
        )}
        <StepColumns>
          {l.items.map((s) => (
            <li
              key={s.name}
              className={`${stepItem} rounded-b-[20px] bg-white px-5 pb-1 ${cardFx}`}
            >
              <p className="text-[27px]/[30px] font-extrabold text-brand">
                {s.name}
              </p>
              <p className="mt-2 mb-[15px] text-[15px]/[25.5px] font-bold text-slate-900">
                {s.title}
              </p>
              <p className="mb-[15px] text-[15px]/[25.5px] text-slate-600">
                {s.text}
              </p>
            </li>
          ))}
        </StepColumns>
      </div>
    </section>
  );

const centerCard = (onDark: boolean) =>
  `flex flex-col items-center rounded-[20px] border px-5 pt-[30px] pb-[26px] text-center transition-all duration-500 ease-out-expo hover:-translate-y-1 ${onDark ? "border-white/15 bg-white/5 hover:border-[#ff9aa2]/40" : "border-line bg-white shadow-[0_2px_12px_#1208090a] hover:border-brand/30 hover:shadow-[0_24px_48px_-22px_#90000a59]"}`;

/** Centered white step cards, for design 10. */
export const LightProcess = ({ process: p }: { process: C["process"] }) =>
  p.steps.length > 0 && (
    <section className={`${tint} py-14`}>
      <div className={box}>
        <h2 className={`${h44} text-center text-slate-900`}>{p.title}</h2>
        <Bar className="mx-auto mt-5" />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {p.steps.map((s, i) => (
            <li key={s.title} className={centerCard(false)}>
              <Ring icon={s.icon || "check"} size={67.6} />
              <h3
                className={`${semi} mt-5 text-[17px]/[24.7px] font-bold text-slate-900`}
              >
                Step {i + 1}: {s.title}
              </h3>
              <p className="mt-2 mb-[15px] text-[15.5px]/[24.8px] text-slate-600">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );

export const DarkProcess = ({ process: p }: { process: C["process"] }) =>
  p.steps.length > 0 && (
    <section
      data-keep-bg="ink"
      className="bg-linear-to-b from-slate-900 to-[#302f2f] py-14 text-white lg:py-[104px]"
    >
      <div className={box}>
        <h2 className={`${h44} text-center`}>{p.title}</h2>
        <Bar className="mx-auto mt-5" />
        <ol
          className={`mt-10 grid gap-5 sm:grid-cols-2 lg:mt-[89px] ${p.steps.length % 5 === 0 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}
        >
          {p.steps.map((s, i) => (
            <li key={s.title} className={centerCard(true)}>
              <Ring icon={s.icon || "check"} size={67.6} />
              <h3 className={`${semi} mt-5 text-[17px]/[24.7px] font-bold`}>
                Step {i + 1}: {s.title}
              </h3>
              <p className="mt-2 mb-[15px] text-[15.5px]/[24.8px] text-white/70">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );

/** White step cards with a red top edge, for design 16. */
export const StepCards = ({ process: p }: { process: C["process"] }) =>
  p.steps.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <Label className="text-center max-md:leading-[1.6]">{p.label}</Label>
        <h2 className={`mt-3.5 text-center ${h38}`}>{p.title}</h2>
        <Bar className="mx-auto mt-4" />
        <ol className="mt-9 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((s, i) => (
            <li
              key={s.title}
              className={`rounded-[20px] border-t-4 border-brand bg-white px-6 pt-7 pb-8 shadow-[0_10px_30px_rgba(38,37,37,.06)] ${cardFx}`}
            >
              <DarkIcon icon={s.icon || "check"} />
              <h3
                className={`${semi} mt-4 text-[17px]/[23.4px] font-bold text-slate-900`}
              >
                Step {i + 1}: {s.title}
              </h3>
              <p className="mt-2.5 text-[14px]/[23.1px] text-slate-600">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );

/** Centered title with icon cards below. Boxed icons for design 16, plain icons for design 17. */
export const CenteredCards = ({
  improvements: m,
  boxed = false,
}: {
  improvements: C["improvements"];
  boxed?: boolean;
}) =>
  m.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <div className="mx-auto max-w-[864px] text-center">
          <Label className="mb-3.5">{m.label}</Label>
          <h2 className={h38}>{m.title}</h2>
          {boxed && <Bar className="mx-auto mt-4" />}
          <div className={`mt-4 ${body17} [&_p]:mb-0!`}>
            <Paragraphs text={m.text} />
          </div>
        </div>
        <ul
          className={`grid gap-[18px] md:grid-cols-2 lg:grid-cols-3 ${boxed ? "mt-8" : "mt-10 lg:mt-14"}`}
        >
          {m.items.map((i) => (
            <li
              key={i.title}
              className={`${card} ${boxed ? "px-6 py-[26px]" : "px-[22px] py-6"}`}
            >
              {boxed ? (
                <span className="flex size-12 items-center justify-center rounded-[10px] bg-blush text-brand-dark">
                  <Icon name={i.icon} size={20} />
                </span>
              ) : (
                <Icon
                  name={i.icon}
                  size={26}
                  strokeWidth={2.2}
                  className="text-brand"
                />
              )}
              <h3
                className={`${semi} mt-4 font-bold text-slate-900 ${boxed ? "text-[17px]/[23.4px]" : "text-[16px]/[21px]"}`}
              >
                {i.title}
              </h3>
              <p
                className={`mt-2 text-slate-600 ${boxed ? "text-[15px]/[24.75px]" : "text-[14px]/[22.4px]"}`}
              >
                {i.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

/** Centered title, picture, and dark icons on white cards below, for design 17. */
export const BenefitCards = ({
  benefits: b,
  blog,
  label = "Benefits",
}: {
  benefits: C["benefits"];
  blog?: string;
  label?: string;
}) =>
  b.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={label}
          title={b.title}
          text={b.text}
        >
          {blog && (
            <p className="mt-5 inline-block rounded-[14px] border border-line bg-white px-[18px] py-3 text-[15px]/[24px] font-bold">
              <Link href="/blogs" className="text-brand-dark hover:underline">
                {blog}
              </Link>
            </p>
          )}
        </SectionHead>
        {b.image && (
          <Picture
            src={b.image}
            className="mx-auto mt-10 aspect-4/3 max-w-[640px] rounded-[20px] border border-line shadow-[0_18px_44px_rgba(38,37,37,.14)] lg:mt-14"
          />
        )}
        <ul className="mt-10 grid gap-[18px] md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {b.items.map((i) => (
            <li key={i.title} className={`${card} px-[26px] py-7`}>
              <DarkIcon icon={i.icon || "check"} />
              <h3
                className={`${semi} mt-4 text-[17px]/[23.4px] font-bold text-slate-900`}
              >
                {i.title}
              </h3>
              <p className="mt-2 text-[14px]/[23.1px] text-slate-600">
                {i.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

/** Who benefits: centered title and text, small icon boxes below, for design 16. */
export const AudienceSplit = ({
  audience: a,
  advantages: v,
}: {
  audience: C["audience"];
  advantages: C["advantages"];
}) =>
  a.title && (
    <section className="py-14 lg:py-[88px]">
      <div className={box}>
        <SectionHead label={a.label} title={a.title} text={a.text}>
          {v.title && (
            <p className="mt-5 inline-block rounded-[14px] border border-brand/20 bg-brand/5 px-5 py-3.5 text-[16px]/[25.6px] font-semibold text-slate-800">
              {v.title}
            </p>
          )}
        </SectionHead>
        <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {a.items.map((i) => (
            <li
              key={i.title}
              className={`flex items-center gap-3.5 ${card} p-[18px]`}
            >
              <span className="flex size-[41px] shrink-0 items-center justify-center rounded-[12px] bg-slate-900 text-[#ff8a93]">
                <Icon name={i.icon} size={17} />
              </span>
              <p className="text-[15px]/[21.75px] font-semibold text-slate-900">
                {i.title}
              </p>
            </li>
          ))}
          {v.points.map((p) => (
            <li
              key={p}
              className={`flex items-center gap-3.5 ${card} p-[18px]`}
            >
              <span className="flex size-[41px] shrink-0 items-center justify-center rounded-[12px] bg-brand text-white">
                <Icon name="tick" size={17} strokeWidth={3} />
              </span>
              <p className="text-[15px]/[21.75px] font-semibold text-slate-900">
                {p}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

/** Services as a list that opens, below a centered title, for design 16. */
export const ServiceList = ({ offerings: o }: { offerings: C["offerings"] }) =>
  o.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead title={o.title} text={o.text} />
        <div className="mx-auto mt-10 flex max-w-[900px] flex-col gap-3 lg:mt-14">
          {o.items.map((i, n) => (
            <details
              key={i.title}
              name="service-list"
              open={n === 0}
              className="group"
            >
              <summary className="flex min-h-[58.4px] cursor-pointer list-none items-center gap-2.5 rounded-[16px] border border-line bg-white px-[22px] py-[18px] text-slate-900 transition-colors group-open:border-slate-900 group-open:bg-slate-900 group-open:text-white hover:border-brand/40 [&::-webkit-details-marker]:hidden">
                <Icon
                  name="plus"
                  size={14}
                  strokeWidth={4}
                  className="shrink-0 group-open:hidden"
                />
                <Icon
                  name="minus"
                  size={14}
                  strokeWidth={4}
                  className="hidden shrink-0 group-open:block"
                />
                <h3 className={`${semi} text-[16px]/[21px] font-bold`}>
                  {i.title}
                </h3>
              </summary>
              <div className="mt-2 rounded-[16px] border border-line bg-white px-6 pt-[22px] pb-2.5 text-[15px]/[26.25px] text-slate-600 [&_p]:mb-[15px]">
                <Paragraphs text={i.text} />
                {i.href && (
                  <p>
                    <Link
                      href={i.href}
                      className="font-semibold text-brand hover:underline"
                    >
                      Read more about {i.title}
                    </Link>
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );

/** Centered title, picture with text beside it, for design 16. */
export const IntroText = ({ intro }: { intro: C["intro"] }) =>
  intro.text && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        {intro.title && (
          <SectionHead title={intro.title} className="mb-10 lg:mb-14" />
        )}
        <div className="grid items-center gap-9 lg:grid-cols-[502.3fr_593.7fr] lg:gap-14">
          <Picture
            src={intro.image}
            className={`aspect-4/3 rounded-[20px] ${shadow}`}
          />
          <div className="text-[16px]/[28px] text-slate-600 lg:text-[17px]/[30.6px] [&>p+p]:mt-[15px]">
            <Paragraphs text={intro.text} />
          </div>
        </div>
      </div>
    </section>
  );

/** Centered title with tinted icon cards, for design 16. */
export const CenteredIndustries = ({
  industries: s,
}: {
  industries: C["industries"];
}) =>
  s.title && (
    <section className="py-14 lg:py-[88px]">
      <div className={box}>
        <div className="mx-auto max-w-[892px] text-center">
          <h2 className={h38}>{s.title}</h2>
          <Bar className="mx-auto mt-4" />
          <div className={`mt-5 ${body17}`}>
            <Paragraphs text={s.text} />
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-6">
          {s.items.map((i) => (
            <li
              key={i.title}
              className={`min-h-[142px] ${card} px-[18px] py-[22px]`}
            >
              <Icon
                name={i.icon}
                size={28}
                strokeWidth={2}
                className="text-brand"
              />
              <p className="mt-3.5 text-[15px]/[19.5px] font-bold text-slate-900">
                {i.title}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

export const Improvements = ({
  improvements: m,
}: {
  improvements: C["improvements"];
}) =>
  m.title && (
    <section className={`${tint} py-14 lg:py-[104px]`}>
      <div className={box}>
        <h2 className={`${h44} text-center text-slate-900`}>{m.title}</h2>
        <Bar className="mx-auto mt-5" />
        <div className="mt-8 text-center text-[16px]/[27.2px] text-slate-600 lg:mt-[53px] lg:text-[18px]/[30.6px] [&>p]:mb-[15px]">
          <Paragraphs text={m.text} />
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {m.items.map((i) => (
            <li key={i.title} className={centerCard(false)}>
              <Ring icon={i.icon} size={67.6} />
              <h3 className="mt-5 text-[17px]/[24.7px] font-bold text-slate-900">
                {i.title}
              </h3>
              <div className="mt-2 text-[15.5px]/[24.8px] text-slate-600 [&>p]:mb-[15px]">
                <Paragraphs text={i.text} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

const darkBox =
  "self-start rounded-[24px] bg-slate-900 px-6 py-8 text-white lg:px-11 lg:py-12";

/** Centered title, then a dark box with check points and reasons with icons beside it. */
export const Reasons = ({
  advantages: a,
  benefits: b,
}: {
  advantages: C["advantages"];
  benefits: C["benefits"];
}) =>
  (a.title || b.items.length > 0) && (
    <section className={`${tint} py-14 lg:py-[104px]`}>
      <div className={box}>
        {b.items.length > 0 && b.title && (
          <SectionHead
            titleClass={h40}
            title={b.title}
            className="mb-10 lg:mb-14"
          />
        )}
        <div className="grid gap-10 lg:grid-cols-[463fr_633fr] lg:gap-14">
          {a.title && (
            <div className={darkBox}>
              <h3 className={h34}>{a.title}</h3>
              <ul className="mt-7 text-[16px]/[24.65px] font-medium text-white/90 lg:text-[17px]/[24.65px]">
                {a.points.map((p) => (
                  <li
                    key={p}
                    className="flex gap-[19px] border-b border-white/12 pb-3.5 not-first:pt-[13px] last:border-0 last:pb-0"
                  >
                    <Check size={20} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {b.items.length > 0 && (
            <ul className="grid content-start gap-4">
              {b.items.map((i) => (
                <li key={i.title} className={`flex gap-[22px] ${card} p-6`}>
                  <Ring icon={i.icon || "check"} size={61} />
                  <div>
                    <h3
                      className={`${semi} text-[18px]/[25.2px] font-bold text-slate-900`}
                    >
                      {i.title}
                    </h3>
                    <p className="mt-2 text-[16px]/[26.4px] text-slate-600">
                      {i.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );

/** Dark box with text, numbered reasons beside it. */
export const NumberedReasons = ({
  benefits: b,
  button = true,
}: {
  benefits: C["benefits"];
  button?: boolean;
}) =>
  b.items.length > 0 && (
    <section className="py-14 lg:py-[104px]">
      <div
        className={`${box} grid gap-10 lg:grid-cols-[463fr_633fr] lg:gap-14`}
      >
        <div className={darkBox}>
          <h2
            className={`${semi} text-[28px]/[1.15] font-bold lg:text-[33px]/[42px]`}
          >
            {b.title}
          </h2>
          <span
            aria-hidden
            className="mt-[30px] block h-[3px] w-[70px] bg-brand"
          />
          <div className="mt-[30px] text-[16px]/[28px] text-white/80 lg:text-[18px]/[30.6px] [&>p]:mb-[15px]">
            <Paragraphs text={b.text} />
          </div>
          {button && (
            <Button href="#contact" tone="red" size={16} arrow className="mt-9">
              Talk to our BIM Experts
            </Button>
          )}
        </div>
        <ol className="lg:pt-2">
          {b.items.map((i, n) => (
            <li
              key={i.title}
              className="flex gap-6 border-b border-slate-200 py-6"
            >
              <span
                aria-hidden
                className="w-8 shrink-0 text-[38px]/[38px] font-bold text-brand lg:w-12"
              >
                {n + 1}
              </span>
              <div>
                <h3 className="text-[19px]/[30px] font-bold text-slate-900 lg:text-[19px]/[32px]">
                  {i.title}
                </h3>
                <p className="mt-2 mb-[15px] text-[16px]/[26.4px] text-slate-600">
                  {i.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );

/** Six small cards in a row. */
export const IndustryCards = ({
  industries: s,
}: {
  industries: C["industries"];
}) =>
  s.title && (
    <section className={`${tint} py-14 lg:py-20`}>
      <div className={box}>
        <SectionHead
          textClass={body16}
          label={s.label}
          title={s.title}
          text={s.text}
        />
        <ul
          className={`mt-10 lg:mt-14 grid grid-cols-2 gap-3.5 md:grid-cols-3 ${s.items.length > 6 && s.items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-6"}`}
        >
          {s.items.map((i) => (
            <li
              key={i.title}
              className={`${card} min-h-[142px] px-[18px] py-[22px]`}
            >
              <Icon
                name={i.icon}
                size={28}
                strokeWidth={2}
                className="text-brand"
              />
              <p className="mt-3.5 mb-[15px] text-[15px]/[19.5px] font-bold text-slate-900">
                {i.title}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

/** Centered text, six icon boxes below. */
export const IndustrySplit = ({
  industries: s,
}: {
  industries: C["industries"];
}) =>
  s.title && (
    <section className="py-14 lg:py-[88px]">
      <div className={box}>
        <SectionHead
          titleClass={h40}
          textClass="text-[16px]/[27.2px] text-slate-600 lg:text-[17px]/[29.75px]"
          title={s.title}
          text={s.text}
        />
        <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {s.items.map((i) => (
            <li
              key={i.title}
              className={`flex min-h-[99px] items-center gap-3.5 ${card} px-5 py-[18px]`}
            >
              <span className="flex size-[48.6px] shrink-0 items-center justify-center rounded-full bg-slate-900 text-[#ff8a93]">
                <Icon name={i.icon} size={18} />
              </span>
              <p className="text-[16px]/[26px] font-semibold text-slate-900 lg:text-[17px]/[30.6px]">
                {i.title}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

/* ------------------------------- Proof ------------------------------- */

type Reviews = { title: string; reviews: ServiceData["home"]["testimonials"] };
type Review = ServiceData["home"]["testimonials"][number];

const initials = (name: string) =>
  name
    .replace(/[^\p{L}\s]/gu, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** "Principal Architect, USA" becomes ["Principal Architect", "USA"]. */
const splitRole = (role: string): [string, string] => {
  const i = role.lastIndexOf(",");
  return i < 0
    ? [role, ""]
    : [role.slice(0, i).trim(), role.slice(i + 1).trim()];
};

/** Initials, name, job and a country chip. Same heading font as the rest of the page. */
const Reviewer = ({ r, light = false }: { r: Review; light?: boolean }) => {
  const [job, place] = splitRole(r.role);
  return (
    <div className="flex items-center gap-3.5">
      <span
        aria-hidden
        className={`${semi} flex size-12 shrink-0 items-center justify-center rounded-full text-[15px] font-extrabold ${
          light ? "bg-brand text-white" : "bg-blush text-brand-dark"
        }`}
      >
        {initials(r.name)}
      </span>
      <div className="min-w-0">
        <p
          className={`${semi} text-[16px]/[22px] font-bold ${light ? "text-white" : "text-slate-900"}`}
        >
          {r.name}
        </p>
        <p
          className={`text-[13px]/[20px] font-semibold ${light ? "text-white/65" : "text-slate-600"}`}
        >
          {job}
        </p>
      </div>
      {place && (
        <span
          className={`ml-auto shrink-0 rounded-full border px-3 py-1.5 text-[11px]/[1] font-bold tracking-[1.5px] uppercase ${
            light
              ? "border-white/20 text-white/85"
              : "border-brand/25 bg-brand/5 text-brand-dark"
          }`}
        >
          {place}
        </span>
      )}
    </div>
  );
};

/** Client reviews in a slider: every review gets the same card. */
export const ReviewCards = ({ title, reviews }: Reviews) =>
  title &&
  reviews.length > 0 && (
    <section className={`${tint} py-14 lg:pt-20 lg:pb-[88px]`}>
      <div className={box}>
        <SectionHead label="Testimonials" title={title} />
        <div className="mt-10 lg:mt-14">
          <TestimonialSlider>
            {reviews.map((r, i) => (
              <figure
                key={`${r.name}-${i}`}
                className={`${card} group relative flex w-full flex-col overflow-hidden px-7 pt-8 pb-7 lg:px-8`}
              >
                {/* Red line that slides down the left edge on hover */}
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
                />
                {/* Large faint quote mark in the corner */}
                <span
                  aria-hidden
                  className={`${semi} pointer-events-none absolute -top-5 right-5 text-[150px]/[1] font-extrabold text-brand/[.06]`}
                >
                  &rdquo;
                </span>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_10px_22px_-10px_#c90428]">
                  <Icon name="quote" size={20} className="rotate-180" />
                </span>
                <blockquote className="mt-6 mb-7 text-[16px]/[27.2px] text-slate-700 lg:text-[17px]/[28.9px]">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto border-t border-line pt-6">
                  <Reviewer r={r} />
                </figcaption>
              </figure>
            ))}
          </TestimonialSlider>
        </div>
      </div>
    </section>
  );

export const ReviewWall = ({ title, reviews }: Reviews) => {
  const [first, ...rest] = reviews;
  return (
    title &&
    first && (
      <section className={`${tint} py-14 lg:py-[104px]`}>
        <div className={box}>
          <div className="text-center">
            <Icon
              name="quote"
              size={52}
              className="mx-auto rotate-180 text-brand"
            />
          </div>
          <SectionHead titleClass={h40} title={title} className="mt-4" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            <li className="rounded-[20px] bg-slate-900 px-6 pt-8 pb-8 text-white sm:col-span-2 lg:col-span-3 lg:px-10 lg:pt-10">
              <blockquote className="text-[18px]/[1.6] lg:text-[19px]/[32px]">
                &ldquo;{first.quote}&rdquo;
              </blockquote>
              <p className="mt-5 text-[16px]/[24px] font-bold">{first.name}</p>
              <p className="text-[14px]/[14px] font-semibold text-[#ff9aa2]">
                {first.role}
              </p>
            </li>
            {rest.slice(0, 3).map((r) => (
              <li key={r.name} className={`${card} px-7 pt-[30px] pb-7`}>
                <blockquote className="text-[16px]/[27.2px] text-slate-700">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <p className="mt-5 text-[16px]/[24px] font-bold text-slate-900">
                  {r.name}
                </p>
                <p className="text-[14px]/[14px] font-semibold text-brand-dark">
                  {r.role}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  );
};

export const ProjectCards = ({ items }: { items: C["projects"]["items"] }) => (
  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((p) => (
      <li key={p.title} className={`flex flex-col overflow-hidden ${card}`}>
        <Picture
          src={p.image}
          sizes="(max-width: 640px) 100vw, 280px"
          className="h-[220px]"
        />
        <div className="flex grow flex-col p-5">
          <h3
            className={`${semi} text-[16px]/[24.3px] font-bold text-brand-dark`}
          >
            {p.title}
          </h3>
          <p className="mt-[11px] mb-3 text-[14px]/[22.4px] text-slate-600">
            {p.text}
          </p>
          <dl className="mt-auto grid grid-cols-2 gap-x-3.5 gap-y-[15px] border-t border-line pt-3.5">
            {[
              ["Location", p.location],
              ["Area", p.area],
              ["Sector", p.sector],
              ["Scope", p.scope],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px]/[11px] font-medium tracking-[1px] text-brand-dark uppercase">
                    {k}
                  </dt>
                  <dd className="mt-0.5 min-h-[37.8px] text-[14px]/[18.9px] font-semibold text-slate-900">
                    {v}
                  </dd>
                </div>
              ))}
          </dl>
        </div>
      </li>
    ))}
  </ul>
);

/** Projects of designs 5 and 7. */
export const Projects = ({ projects: p }: { projects: C["projects"] }) =>
  p.items.length > 0 && (
    <section id="projects" className="py-14 lg:pt-[88px] lg:pb-20">
      <div className={box}>
        <SectionHead
          textClass="text-[16px]/[28.8px] text-slate-600"
          label={p.label}
          title={p.title}
          text={p.text}
        >
          <div className="mt-7 flex justify-center">
            <Button href="#contact" tone="red" size={16} arrow>
              Discuss a Project
            </Button>
          </div>
        </SectionHead>
        <div className="mt-10 lg:mt-14">
          <ProjectCards items={p.items} />
        </div>
      </div>
    </section>
  );

const PlainProjects = ({
  projects: p,
  phone,
}: {
  projects: C["projects"];
  phone?: string;
}) => (
  <div id="projects" className="scroll-mt-24">
    <SectionHead titleClass={h40} title={p.title} text={p.text} />
    <div className="mt-7 mb-10 flex flex-wrap justify-center gap-3 lg:mb-14">
      <Button href="#contact" tone="red" size={16} arrow>
        Discuss a Project
      </Button>
      {phone && (
        <CallButton phone={phone} tone="light" size={16} icon="phoneSolid" />
      )}
    </div>
    <ProjectCards items={p.items} />
  </div>
);

/** Projects of design 8. */
export const TintedProjects = ({
  projects,
  phone,
  plain = false,
}: {
  projects: C["projects"];
  phone?: string;
  plain?: boolean;
}) =>
  projects.items.length > 0 && (
    <section
      className={plain ? "pt-14 lg:pt-[88px]" : `${tint} py-14 lg:py-[104px]`}
    >
      <div className={box}>
        <PlainProjects projects={projects} phone={phone} />
      </div>
    </section>
  );

type Posts = { articles: C["articles"]; posts: ServiceData["posts"] };

/** Light blog card to match the site theme: picture on top with a white "Blog" tab cut
 *  into its bottom-left corner, title and excerpt, then a footer row with a red "Read More" pill. */
const notch =
  "pointer-events-none absolute size-[22px] bg-[radial-gradient(circle_at_100%_0,transparent_21.5px,#ffffff_22px)]";
const BlogCard = ({ post }: { post: ServiceData["posts"][number] }) => (
  <Link
    href={`/blogs/${post.slug}`}
    className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white text-slate-900 shadow-[0_18px_40px_-28px_rgba(15,23,42,.35)] transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-[0_30px_60px_-28px_#d2042d59]"
  >
    <div className="relative">
      {/* The cover images are wide (about 1200 x 630) with text near their edges, so the
          frame uses the same shape and the whole picture is shown: nothing is cut off. */}
      <div className="overflow-hidden bg-slate-100">
        <Picture
          src={post.cover}
          sizes="(max-width: 640px) 100vw, 420px"
          className="aspect-[1200/630] [&_img]:object-contain!"
        />
      </div>

      {/* Arrow button in the top-right corner */}
      <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/95 text-[15px] font-bold text-slate-900 shadow-lg transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
        ↗
      </span>

      {/* "Blog" tab cut into the picture, with curved inner corners */}
      <span className="absolute bottom-0 left-0 rounded-tr-[22px] bg-white px-6 pt-3.5 pb-3 text-[11px]/[1] font-bold tracking-[2.5px] text-brand uppercase">
        Blog
        <span aria-hidden className={`${notch} bottom-0 left-full`} />
        <span aria-hidden className={`${notch} bottom-full left-0`} />
      </span>
    </div>

    <div className="flex grow flex-col px-7 pt-5 pb-7">
      <h3
        className={`${semi} line-clamp-2 text-[20px]/[1.3] font-bold tracking-[-.3px] text-slate-900 transition-colors duration-300 group-hover:text-brand`}
      >
        {post.title}
      </h3>
      <p className="mt-3 line-clamp-3 text-[15px]/[1.65] text-slate-600">
        {post.excerpt}
      </p>
      <div className="relative mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-line pt-5">
          <span className="text-[14px]/[1.2] font-semibold text-slate-700">
            Read the article
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-[14px]/[1] font-semibold text-white shadow-[0_10px_22px_-12px_#d2042d] transition-colors duration-300 group-hover:bg-brand-dark">
            Read More <span aria-hidden>↗</span>
          </span>
        </div>
      </div>
    </div>
  </Link>
);

const AllPosts = ({ className = "" }: { className?: string }) => (
  <Button href="/blogs" tone="red" size={16} arrow className={className}>
    View All Blogs
  </Button>
);

/** Projects and articles together, for designs 6 and 9. */
export const ProjectsAndPosts = ({
  projects,
  articles,
  posts,
}: { projects: C["projects"] } & Posts) => {
  const hasPosts = articles.title && posts.length > 0;
  if (!projects.items.length && !hasPosts) return null;
  return (
    <section className={`${tint} py-14 lg:pt-[104px] lg:pb-[124px]`}>
      <div className={box}>
        {projects.items.length > 0 && <PlainProjects projects={projects} />}
        {hasPosts && (
          <div
            className={
              projects.items.length
                ? "mt-14 border-t border-slate-200 pt-12 lg:pt-14"
                : ""
            }
          >
            <SectionHead
              titleClass={h40}
              title={articles.title}
              text={articles.text}
            />
            <div className="mt-10 lg:mt-14">
              <BlogSlider>
                {posts.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </BlogSlider>
            </div>
            <div className="mt-10 flex justify-center lg:mt-12">
              <AllPosts />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/** Article cards: four small ones, or three larger ones with an introduction. */
export const PostCards = ({
  articles: a,
  posts,
  large = false,
}: Posts & { large?: boolean }) =>
  a.title &&
  posts.length > 0 && (
    <section className="py-14 lg:pt-20 lg:pb-[60px]">
      <div className={box}>
        <SectionHead
          titleClass={`${semi} text-[27px]/[1.1] font-extrabold text-slate-900 lg:text-[29px]/[36px]`}
          title={a.title}
          text={large ? a.text : undefined}
        />
        <div className="mt-10 lg:mt-14">
          <BlogSlider>
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </BlogSlider>
        </div>
        <div className="mt-10 flex justify-center lg:mt-12">
          <AllPosts />
        </div>
      </div>
    </section>
  );

/** Tall pictures with the text card on top of them, for design 10. */
export const OverlapPosts = ({
  articles: a,
  posts,
  plain = false,
}: Posts & { plain?: boolean }) =>
  a.title &&
  posts.length > 0 && (
    <section className={plain ? "pb-14 lg:pb-[88px]" : `${tint} py-14`}>
      <div className={box}>
        {plain && <hr className="mt-14 mb-12 border-line lg:mb-14" />}
        <SectionHead titleClass={h40} title={a.title} text={a.text} />
        <div className="mt-10 lg:mt-14">
          <BlogSlider>
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </BlogSlider>
        </div>
        <div className="mt-10 flex justify-center lg:mt-12">
          <AllPosts />
        </div>
      </div>
    </section>
  );

/* ------------------------------- Regions, questions, contact ------------------------------- */

/** Country photos from Unsplash (free to use, credit not required).
 *  The page link of each photo is in the comment beside it.
 *  To use your own photo instead, put it in /public/images/countries/ and
 *  replace the link with its path, such as "/images/countries/usa.jpg".
 *  A card with an empty `image` shows a dark panel with the country code. */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=1125&q=80`;

const countries = [
  // unsplash.com/photos/empire-state-building-new-york-at-night-fT6-YkB0nfg
  {
    code: "US",
    name: "USA",
    note: "United States",
    region: "North America",
    image: unsplash("1541336032412-2048a678540d"),
    alt: "New York skyline with the Empire State Building at sunset",
  },
  // unsplash.com/photos/big-ben-london-iXqTqC-f6jI
  {
    code: "UK",
    name: "UK",
    note: "United Kingdom",
    region: "Europe",
    image: unsplash("1486299267070-83823f5448dd"),
    alt: "Big Ben and the Houses of Parliament in London",
  },
  // unsplash.com/photos/sydney-opera-house-near-body-of-water-during-daytime-JmuyB_LibRo
  {
    code: "AU",
    name: "Australia",
    note: "Sydney, Melbourne & more",
    region: "Asia Pacific",
    image: unsplash("1624138784614-87fd1b6528f8"),
    alt: "Sydney Opera House and Harbour Bridge",
  },
  // unsplash.com/photos/cn-tower-skyline-in-toronto-qlKaN7eqay8
  {
    code: "CA",
    name: "Canada",
    note: "Toronto, Vancouver & more",
    region: "North America",
    image: unsplash("1517935706615-2717063c2225"),
    alt: "Toronto skyline and the CN Tower at golden hour",
  },
  // unsplash.com/photos/kingdom-centre-skyscraper-in-riyadh-_UxsPARhtOg
  {
    code: "SA",
    name: "KSA",
    note: "Saudi Arabia",
    region: "Middle East",
    image: unsplash("1694018359679-49465b4c0d61"),
    alt: "Kingdom Centre tower in Riyadh at sunset",
  },
  // unsplash.com/photos/burj-khalifa-and-highway-in-dubai-Fr6zexbmjmc
  {
    code: "AE",
    name: "UAE",
    note: "Including Dubai",
    region: "Middle East",
    image: unsplash("1512453979798-5ea266f8880c"),
    alt: "Dubai skyline with the Burj Khalifa",
  },
  // unsplash.com/photos/petronas-towers-skyline-in-kuala-lumpur--9B08uduMyY
  {
    code: "MY",
    name: "Malaysia",
    note: "Kuala Lumpur & more",
    region: "Asia Pacific",
    image: unsplash("1596422846543-75c6fc197f07"),
    alt: "Petronas Towers in Kuala Lumpur at dusk",
  },
  // unsplash.com/photos/boats-on-canal-in-amsterdam-QRtym77B6xk
  {
    code: "NL",
    name: "Netherlands",
    note: "Amsterdam, Rotterdam & more",
    region: "Europe",
    image: unsplash("1534351590666-13e3e96b5017"),
    alt: "Canal lined with trees and boats in Amsterdam",
  },
];

/** Countries we serve: centered title and text, photo cards below. */
export const Regions = ({
  coverage: c,
  text,
}: {
  coverage: C["coverage"];
  /** Text below the title. */
  text?: string;
  regions?: ServiceData["home"]["regions"];
  small?: boolean;
}) =>
  c.title && (
    <section className="py-14 lg:py-[104px]">
      <div className={box}>
        <SectionHead label="Global Markets" titleClass={h40} textClass={body16} title={c.title} text={text}>
          {/* <Rich html={c.html} className={`mt-5 ${body17} [&_ol]:hidden [&_ul]:hidden`} /> */}
        </SectionHead>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {countries.map((k:any) => (
            <li
              key={k.code}
              className="group relative isolate aspect-[4/3] overflow-hidden rounded-[22px] bg-linear-to-br from-[#2a2526] to-ink shadow-[0_24px_50px_-28px_rgba(18,8,9,.6)] transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-26px_#90000a99] sm:aspect-[4/5]"
            >
              {/* Shown when the photo is missing */}
              <span
                aria-hidden
                className={`${semi} absolute inset-0 -z-30 flex items-center justify-center text-[120px]/[1] font-extrabold tracking-[-4px] text-white/[.06]`}
              >
                {k.code}
              </span>
              {k.image && (
                <Image
                  src={k.image}
                  alt={k.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  className="-z-20 object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110"
                />
              )}
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 to-ink/5 transition-colors duration-500 group-hover:via-[#90000a]/35"
              />

              {/* Top: code and region */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-5">
                <span className="rounded-full bg-white px-3 py-1.5 text-[12px]/[1] font-extrabold tracking-[1px] text-brand">
                  {k.code}
                </span>
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px]/[1] font-bold tracking-[1.5px] text-white uppercase backdrop-blur-sm">
                  {k.region}
                </span>
              </div>

              {/* Bottom: name and cities on the left, Explore arrow button on the right */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div className="min-w-0">
                  <span
                    aria-hidden
                    className="mb-4 block h-[3px] w-10 bg-brand transition-all duration-500 ease-out-expo group-hover:w-20"
                  />
                  <h3 className={`${semi} text-[26px]/[1.1] font-extrabold`}>
                    {k.name}
                  </h3>
                  <p className="mt-2 text-[14px]/[1.5] text-white/75">
                    {k.note}
                  </p>
                </div>

                {/* Round arrow button. The after: layer stretches the link over the whole card, so the full card is clickable. */}
                <Link
                  href={k.href ?? "#contact"}
                  aria-label={`Explore ${k.name}`}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 after:absolute after:inset-0 after:content-[''] group-hover:border-brand group-hover:bg-brand lg:size-12"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </li>
          ))}
        </ul>

        {/* {c.endHtml && (
          <Rich
            html={c.endHtml}
            className={`mt-10 rounded-[18px] border border-line bg-white px-6 py-5 ${body17}`}
          />
        )} */}
      </div>
    </section>
  );

/** Questions in one connected box, below a centered title, for designs 16 and 17. */
export const JoinedQuestions = ({
  faqs: f,
  tinted = false,
}: {
  faqs: C["faqs"];
  tinted?: boolean;
}) =>
  f.items.length > 0 && (
    <section className={`${tinted ? tint : ""} py-14 lg:py-[88px]`}>
      <div className={box}>
        <SectionHead
          titleClass={tinted ? h38 : h40}
          label={tinted ? undefined : f.label}
          title={f.title}
        />
        <div className="mx-auto mt-10 max-w-[900px] lg:mt-14">
          <Faq items={f.items} variant="joined" />
        </div>
      </div>
    </section>
  );

export const Questions = ({
  faqs: f,
  lines = false,
}: {
  faqs: C["faqs"];
  lines?: boolean;
}) =>
  f.items.length > 0 && (
    <section
      className={lines ? "py-14 lg:py-[104px]" : `${tint} py-14 lg:py-[88px]`}
    >
      <div className={box}>
        <SectionHead
          titleClass={lines ? h40 : h38}
          label={lines ? undefined : f.label}
          title={f.title}
        />
        <div className="mx-auto mt-10 max-w-[900px] lg:mt-14">
          <Faq items={f.items} variant={lines ? "lines" : "boxes"} />
        </div>
      </div>
    </section>
  );

/** Hides the "Project files" block of the form and the confidentiality note right after it.
 *  The block is found by its email link; anything that holds a form field is never hidden. */
const fileLink = 'a[href^="mailto:"][href*="Project%20files"]';
const noFields = ":not(:has(input, select, textarea, button))";
const compactFormCss = `
.compact-form :has(${fileLink})${noFields},
.compact-form :has(${fileLink})${noFields} + :not(input, select, textarea, button, [role])${noFields},
.compact-form ${fileLink} { display: none !important; }
.compact-form :has(textarea) { min-height: 0 !important; height: auto !important; }
.compact-form textarea { resize: none; }
.compact-form { overflow: hidden; border: 1px solid #e2e6ee; border-radius: 24px; }`;

/** Questions on the left, the enquiry form on the right, both with the same top and bottom. */
export const QuestionsWithForm = ({
  faqs: f,
  form,
}: {
  faqs: C["faqs"];
  /** Heading and text above the enquiry form. */
  form?: { title?: string; text: string };
}) => (
  <section
    id="contact"
    className={`${tint} scroll-mt-24 py-14 lg:py-[88px] [&_*]:shadow-none!`}
  >
    <style dangerouslySetInnerHTML={{ __html: compactFormCss }} />
    <div className={box}>
      <SectionHead label={f.label} title={f.title} />
      <div className="mt-10 lg:mt-14">
        <MatchHeight
          left={<Faq items={f.items} variant="boxes" />}
          right={
            form ? (
              <div className="bg-white">
                <div className="px-6 pt-8 lg:px-10">
                  {form.title && (
                    <h3
                      className={`${semi} mb-2.5 text-[22px]/[29px] font-bold text-slate-900`}
                    >
                      {form.title}
                    </h3>
                  )}
                  <p className="text-[15px]/[25px] text-slate-600">
                    {form.text}
                  </p>
                </div>
                <QuoteForm />
              </div>
            ) : (
              <QuoteForm />
            )
          }
        />
      </div>
    </div>
  </section>
);

/** Line drawing of a building with a tree, in perspective. Own artwork. */
const BlueprintBuilding = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden
    viewBox="0 0 720 580"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    className={className}
  >
    <path
      strokeWidth={1}
      opacity={0.45}
      d="M0 84L290 186M0 118L290 210M0 212L290 277M0 84L0 212M44 99L44 222M84 114L84 231M120 127L120 239M154 138L154 246M186 149L186 253M214 160L214 260M241 169L241 266M267 178L267 271M290 186L290 277M0 236L290 293M0 262L290 312M0 372L290 389M0 236L0 372M44 245L44 375M84 253L84 377M120 260L120 379M154 267L154 381M186 273L186 383M214 278L214 385M241 284L241 386M267 289L267 388M290 293L290 389M0 392L290 403M0 500L290 479M0 392L0 500M56 394L56 496M105 396L105 492M150 398L150 489M190 399L190 486M226 401L226 484M260 402L260 481M290 403L290 479M290 365L372 373M290 374L372 380M384 362L506 376M384 375L506 386M384 473L506 464M384 362L384 473M409 365L409 471M431 367L431 469M452 370L452 468M471 372L471 466M489 374L489 465M506 376L506 464M0 540L560 477M0 560L520 491"
    />
    <path
      strokeWidth={1}
      opacity={0.6}
      d="M585 458L585 412M585 412L597 382M597 382L615 368M615 368L630 365M630 365L643 366M643 366L651 369M643 366L651 364M630 365L641 357M641 357L650 354M641 357L645 348M615 368L621 353M621 353L631 348M631 348L639 348M631 348L636 342M621 353L622 340M622 340L625 331M622 340L617 332M597 382L596 360M596 360L599 345M599 345L607 336M607 336L615 332M607 336L609 328M599 345L595 333M595 333L595 324M595 333L588 326M596 360L586 347M586 347L587 336M587 336L590 328M587 336L584 328M586 347L577 339M577 339L574 331M577 339L568 338M597 382L605 361M605 361L617 349M617 349L630 345M630 345L640 348M630 345L636 338M617 349L621 337M621 337L629 330M621 337L620 327M605 361L602 346M602 346L605 335M605 335L609 329M605 335L603 328M602 346L596 336M596 336L596 328M596 336L589 331M585 412L565 382M565 382L565 355M565 355L573 338M573 338L586 329M586 329L596 327M586 329L592 320M573 338L572 323M572 323L575 314M572 323L567 314M565 355L555 336M555 336L555 320M555 320L562 310M555 320L552 308M555 336L540 327M540 327L535 316M540 327L528 326M565 382L543 370M543 370L530 357M530 357L525 345M525 345L524 336M525 345L519 339M530 357L519 352M519 352L514 345M519 352L510 352M543 370L524 368M524 368L511 362M511 362L505 353M511 362L501 362M524 368L511 371M511 371L501 369M511 371L504 376M565 382L548 362M548 362L544 345M544 345L546 333M546 333L552 325M546 333L543 324M544 345L536 334M536 334L533 324M536 334L527 330M548 362L532 354M532 354L524 342M524 342L524 330M524 342L514 336M532 354L518 353M518 353L510 348M518 353L509 355M585 412L587 380M587 380L602 358M602 358L620 347M620 347L637 348M637 348L648 354M637 348L649 345M620 347L630 334M630 334L642 330M630 334L633 322M602 358L603 340M603 340L610 328M610 328L620 322M610 328L611 317M603 340L596 329M596 329L596 318M596 329L588 323M587 380L575 358M575 358L571 341M571 341L573 327M573 327L580 319M573 327L568 317M571 341L563 331M563 331L561 323M563 331L554 326M575 358L558 349M558 349L552 336M552 336L554 325M552 336L545 329M558 349L545 346M545 346L537 341M545 346L536 349M587 380L586 358M586 358L592 342M592 342L602 333M602 333L612 329M602 333L606 323M592 342L591 330M591 330L593 323M591 330L587 322M586 358L580 342M580 342L582 329M582 329L586 321M582 329L578 320M580 342L572 332M572 332L568 324M572 332L562 329M461 470L465 461M465 461L474 460M474 460L479 470M473 469L477 459M477 459L488 458M488 458L493 469M485 468L490 457M490 457L501 456M501 456L507 468M501 467L504 458M504 458L513 457M513 457L517 467M513 466L517 456M517 456L527 456M527 456L531 466M526 465L530 456M530 456L539 455M539 455L544 465M539 464L543 455M543 455L552 454M552 454L557 464M552 462L555 453M555 453L566 452M566 452L570 462M566 461L569 453M569 453L578 452M578 452L582 461M578 460L582 452M582 452L591 451M591 451L596 460M592 459L595 451M595 451L604 450M604 450L608 459M602 458L607 448M607 448L618 447M618 447L624 458M617 457L620 448M620 448L631 447M631 447L635 457M629 456L633 446M633 446L644 445M644 445L649 456M641 456L646 446M646 446L657 445M657 445L663 456M658 456L661 449M661 449L669 448M669 448L672 456"
    />
    <path
      strokeWidth={2}
      d="M0 60L330 185M0 84L330 201M330 185L330 201M0 212L372 295M0 236L372 310M372 295L372 310M0 372L372 394M0 392L372 406M372 394L372 406M290 186L290 277M290 293L290 389M290 403L290 479M352 306L352 393M340 405L340 476M352 406L352 475M372 349L520 369M372 361L520 377M520 369L520 463M0 500L620 456M0 522L600 466"
    />
  </svg>
);

/** Closing call to action: centered text between two building drawings. */
export const BlueprintCta = ({
  closing: c,
  buttons,
}: {
  closing: C["closing"];
  /** The first button is red. */
  buttons: { label: string; href: string }[];
}) =>
  c.title && (
    <section
      data-keep-bg="ink"
      className={`${dark} relative isolate overflow-hidden py-24 lg:py-[150px]`}
    >
      {/* Drawing grid, red glow, floor lines */}
      <span
        aria-hidden
        className="absolute inset-0 -z-20 bg-[linear-gradient(#ffffff0a_1px,transparent_1px),linear-gradient(90deg,#ffffff0a_1px,transparent_1px)] bg-[size:64px_64px]"
      />
      <span
        aria-hidden
        className="absolute top-1/2 left-1/2 -z-20 h-[420px] w-[760px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[110px]"
      />
      <BlueprintBuilding className="absolute bottom-0 left-0 -z-10 w-[78%] max-w-[600px] text-white/20 sm:w-[42%] lg:w-[34%] lg:text-white/55 2xl:w-[38%]" />
      <BlueprintBuilding className="absolute right-0 bottom-0 -z-10 hidden w-[42%] max-w-[600px] -scale-x-100 text-white/20 sm:block lg:w-[34%] lg:text-white/55 2xl:w-[38%]" />

      <div className={`${box} text-center`}>
        <h2
          className={`${semi} mx-auto max-w-[680px] text-[30px]/[1.18] font-extrabold text-white! lg:text-[46px]/[1.15]`}
        >
          {c.title}
        </h2>
        <Bar className="mx-auto mt-6" />
        <div className="mx-auto mt-6 max-w-[560px] text-[16px]/[27px] text-white/85 lg:text-[17px]/[29px] [&_p]:mb-0!">
          <Paragraphs text={c.text} />
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {buttons.map((b, n) => (
            <Button
              key={b.label}
              href={b.href}
              tone={n === 0 ? "red" : "ghost"}
              size={17}
              arrow={n === 0}
            >
              {b.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );

export const Quote = ({
  closing: c,
  site,
  buttons,
}: {
  closing: C["closing"];
  site: ServiceData["site"];
  /** Replaces the three default buttons when set. The first one is red. */
  buttons?: { label: string; href: string }[];
}) => (
  <section
    id="contact"
    data-keep-bg="ink"
    className={`${dark} py-14 lg:py-[104px]`}
  >
    <div
      className={`${box} grid gap-10 max-md:px-3 lg:grid-cols-[414.7fr_668.2fr] lg:gap-16`}
    >
      <div className="max-md:px-1 lg:pt-3">
        <h2
          className={`${semi} text-[25px]/[1.2] font-bold lg:text-[34px]/[43px]`}
        >
          {c.title}
        </h2>
        <Bar className="mt-5" />
        <div className="mt-5 text-[16px]/[27px] text-white/80 lg:text-[17px]/[28.05px] [&>p]:mb-[15px]">
          <Paragraphs text={c.text} />
        </div>
        <div className="mt-[33px] flex flex-wrap gap-3">
          {buttons ? (
            buttons.map((b, n) => (
              <Button
                key={b.label}
                href={b.href}
                tone={n === 0 ? "red" : "ghost"}
                size={17}
                arrow={n === 0}
              >
                {b.label}
              </Button>
            ))
          ) : (
            <>
              <Button href="#q-first" tone="red" size={17} arrow>
                Start Your Request
              </Button>
              <Button href={telHref(site.phone)} tone="ghost" size={17}>
                Call {site.phone}
              </Button>
              <Button href={`mailto:${site.email}`} tone="ghost" size={17}>
                Email Us
              </Button>
            </>
          )}
        </div>
      </div>
      <QuoteForm />
    </div>
  </section>
);