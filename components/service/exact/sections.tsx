import Link from "next/link";
import Image from "@/components/SiteImage";
import Icon from "@/components/Icon";
import Faq from "@/components/service/exact/Faq";
import QuoteForm from "@/components/service/exact/QuoteForm";
import ServiceTabs from "@/components/service/exact/ServiceTabs";
import {
  Bar,
  body16,
  body17,
  box,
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

type C = ServiceData["c"];
type Phone = { phone: string };
const shadow = "shadow-[0_24px_60px_-20px_rgba(38,37,37,.25)]";
const card = "rounded-[12px] border border-line bg-white";

const DarkIcon = ({ icon }: { icon: string }) => (
  <span className="flex size-12 items-center justify-center rounded-[10px] bg-slate-900 text-[#ff9aa2]">
    <Icon name={icon} size={20} />
  </span>
);

export const ExactPage = ({ children }: { children: React.ReactNode }) => (
  <div>{children}</div>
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
}: {
  hero: C["hero"];
  service: string;
  trail: ServiceData["trail"];
  portfolio?: boolean;
  wide?: boolean;
  bar?: boolean;
} & Phone) => (
  <section
    className={`bg-[#e5e7eb] text-[#0f1423] border-b-4 border-brand pt-10 pb-14 lg:pt-16 ${hero.inputs.length ? "lg:pb-20" : "lg:pb-[86px]"}`}
  >
    <div
      className={`${box} grid items-center gap-10 lg:grid-cols-[621.5fr_474.5fr] lg:gap-14`}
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
            ) : (
              <CallButton phone={phone} tone="ghost" icon="phoneSolid" />
            )}
          </div>
        </div>
        {hero.inputs.length > 0 && (
          <div className="mt-[30px] [&_*]:text-[#0f1423]! [&_svg]:text-[#e0142b]! [&_svg_*]:text-[#e0142b]!">
            <Inputs hero={hero} />
          </div>
        )}
      </div>
      <Picture
        src={hero.image}
        priority
        className={`${wide ? "aspect-[474/274]" : "aspect-4/3"} rounded-[18px] border border-[#0f1423]/10 shadow-[0_24px_60px_rgba(15,20,35,.18)]`}
      />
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
  <section className="bg-[#e5e7eb] pt-12 pb-14 text-[#0f1423] lg:py-24">
    <div
      className={`${box} grid items-center gap-10 lg:grid-cols-[586.5fr_501.5fr] lg:gap-16`}
    >
      <div>
        <div className="[&_*]:text-[#4a5568]!">
          <Trail trail={trail} current={service} />
        </div>
        {hero.eyebrow && (
          <Label className="mt-[30px]">
            {hero.eyebrow}
          </Label>
        )}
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
    className={
      red
        ? "bg-brand py-9 text-white lg:py-[54px]"
        : `${tint} border-b border-line py-9`
    }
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

/** Software, file formats, or client logos. Without items, the software logos of the home page are shown. */
export function LogoWall({
  clients,
  tools,
}: {
  clients: C["clients"];
  tools: ServiceData["home"]["tools"];
}) {
  if (!clients.title) return null;
  const items = clients.items.length ? clients.items : tools;
  return (
    <section className="border-b border-line bg-linear-to-b from-blush to-cream py-14 lg:py-[72px]">
      <div className={`${box} max-w-[1198px]! text-center`}>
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
          {items.map((l) => (
            <li
              key={l.name}
              className="flex h-[98px] items-center justify-center rounded-[14px] border border-line bg-white px-4 py-3"
            >
              {l.image ? (
                <Image
                  src={l.image}
                  alt={l.name}
                  width={240}
                  height={144}
                  sizes="130px"
                  className="h-full w-full object-contain"
                />
              ) : (
                <span
                  className={`${semi} text-[17px]/[1.2] font-bold text-slate-500`}
                >
                  {l.name}
                </span>
              )}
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

const BarTitle = ({
  children,
  className,
}: {
  children: string;
  className: string;
}) => (
  <h2 className={`border-l-4 border-brand pl-[18px] ${className}`}>
    {children}
  </h2>
);

export const Intro = ({
  intro,
  wide = false,
}: {
  intro: C["intro"];
  wide?: boolean;
}) =>
  intro.title && (
    <section className="py-14 lg:py-[88px]">
      <div
        className={`${box} grid items-center gap-9 lg:grid-cols-[502.3fr_593.7fr] lg:gap-14`}
      >
        <Picture
          src={intro.image}
          className={`${wide ? "aspect-[502/289]" : "aspect-4/3"} rounded-[16px] ${shadow}`}
        />
        <div>
          <BarTitle className={h38}>{intro.title}</BarTitle>
          <div className={`mt-3.5 ${body16}`}>
            <Paragraphs text={intro.text} />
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
    <section className="py-14">
      <div className={box}>
        {detail.title && (
          <div
            className={`${tint} grid gap-6 rounded-[24px] px-6 py-8 lg:grid-cols-[403.2fr_604.8fr] lg:gap-12 lg:p-12`}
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
              const style = `group block h-full rounded-[14px] border border-line ${tint} p-7`;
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

/** Title on the left, long text on the right. */
export const LongText = ({ detail }: { detail: C["detail"] }) =>
  detail.title && (
    <section className="py-14 lg:py-[88px]">
      <div className={`${box} grid gap-6 lg:grid-cols-[408fr_680fr] lg:gap-16`}>
        <div>
          <Label>{detail.label}</Label>
          <h2 className={`mt-3 ${h38}`}>{detail.title}</h2>
        </div>
        <Rich html={detail.html} className={body16} />
      </div>
    </section>
  );

export const PictureText = ({ second }: { second: C["second"] }) =>
  second.title && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div
        className={`${box} grid items-center gap-9 lg:grid-cols-[525.2fr_570.8fr] lg:gap-14`}
      >
        <Picture
          src={second.image}
          className={`aspect-4/3 rounded-[16px] ${shadow}`}
        />
        <div>
          <BarTitle className={h36}>{second.title}</BarTitle>
          <Rich html={second.html} className={`mt-3.5 ${body16}`} />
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
    <section className={`${dark} py-14 lg:py-[88px]`}>
      <div
        className={`${box} grid items-center gap-9 lg:grid-cols-[570.8fr_525.2fr] lg:gap-14`}
      >
        <div>
          <Label light>{d.label}</Label>
          <h2 className={`mt-3.5 ${h38} text-white!`}>{d.title}</h2>
          <Rich
            html={d.html}
            className={`mt-3.5 ${body16} text-white/80! [&_a]:text-[#ff9aa2]!`}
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
          className="aspect-4/3 rounded-[16px] border border-white/15"
        />
      </div>
    </section>
  );

export const Pair = ({ pair }: { pair: C["pair"] }) =>
  pair.items.length > 0 && (
    <section
      className={pair.title ? "py-14 lg:py-[88px]" : "pt-10 pb-14 lg:pb-[88px]"}
    >
      {pair.title && <h2 className={`${box} mb-6 ${h38}`}>{pair.title}</h2>}
      <ul
        className={`${box} grid gap-6 ${pair.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
      >
        {pair.items.map((p) => (
          <li
            key={p.title}
            className="rounded-[16px] border border-line bg-blush px-6 py-8 lg:px-[34px] lg:py-9"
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
export const IconCards = ({
  offerings: o,
  helper,
  phone,
  darkHelper = false,
}: {
  offerings: C["offerings"];
  helper?: C["helper"];
  darkHelper?: boolean;
} & Phone) =>
  o.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div className={box}>
        <Label>{o.label}</Label>
        <h2 className={`mt-5 max-w-[806px] lg:mt-7 ${h38}`}>{o.title}</h2>
        {o.text && (
          <p className="mt-5 mb-[15px] max-w-[806px] text-[16px]/[28.8px] whitespace-pre-line text-slate-600 lg:mt-7">
            {o.text}
          </p>
        )}
        <ul
          className={`mt-9 grid gap-[18px] md:grid-cols-2 ${o.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
        >
          {o.items.map((item) => {
            const inside = (
              <>
                <span className="flex size-12 items-center justify-center rounded-[10px] bg-blush text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon name={item.icon} size={20} />
                </span>
                <h3
                  className={`${semi} mt-4 text-[17px]/[23.4px] font-bold text-slate-900`}
                >
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px]/[23.1px] whitespace-pre-line text-slate-600">
                  {item.text}
                </p>
              </>
            );
            const style = `group block h-full ${card} px-6 py-[26px]`;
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
        <Label>{a.label}</Label>
        <BarTitle className={`mt-4 ${h36}`}>{a.title}</BarTitle>
        {a.text && (
          <p className="mt-5 max-w-[806px] text-[16px]/[28.8px] text-slate-600">
            {a.text}
          </p>
        )}
        <ul className="mt-7 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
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
              <li
                key={i.title}
                className="rounded-[14px] border border-line bg-white px-[22px] py-6"
              >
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

/** Dark section with the title on the left and icon cards on the right, for design 14. */
export const DarkCards = ({
  improvements: m,
}: {
  improvements: C["improvements"];
}) =>
  m.items.length > 0 && (
    <section className={`${dark} py-14 lg:py-[88px]`}>
      <div className={`${box} grid gap-9 lg:grid-cols-[411fr_685fr] lg:gap-14`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Label light>{m.label}</Label>
          <h2 className={`mt-3.5 ${h38} text-white!`}>{m.title}</h2>
          <div className={`mt-3.5 ${body16} text-white/80!`}>
            <Paragraphs text={m.text} />
          </div>
        </div>
        <ul className="grid gap-[18px] sm:grid-cols-2">
          {m.items.map((i) => (
            <li
              key={i.title}
              className="rounded-[14px] border border-white/15 bg-white/5 px-6 pt-7 pb-[26px]"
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
        <Label>{o.label}</Label>
        <h2 className={`mt-5 max-w-[806px] lg:mt-7 ${h38}`}>{o.title}</h2>
        <p
          className={`mt-5 mb-[15px] max-w-[829px] whitespace-pre-line lg:mt-7 ${body17}`}
        >
          {o.text}
        </p>
        <ul className="mt-9 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {o.items.map((item) => {
            const inside = (
              <>
                <Picture
                  src={item.image}
                  sizes="(max-width: 768px) 100vw, 350px"
                  className="h-[190px] rounded-[10px]"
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
            const style =
              "group block h-full rounded-[14px] border border-line bg-white px-3 pt-3 pb-[22px]";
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
    <section className="bg-slate-900 py-14 text-white lg:py-[104px]">
      <div className={box}>
        <h2 className={h44}>{o.title}</h2>
        <Bar className="mt-5" />
        {o.text && (
          <p className="mt-7 max-w-[820px] text-[16px]/[27.2px] whitespace-pre-line text-white/75 lg:mt-[53px] lg:text-[17px]/[29.75px]">
            {o.text}
          </p>
        )}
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
          className={`grid items-center gap-6 rounded-[16px] bg-brand px-6 py-8 text-white lg:gap-8 lg:px-11 lg:py-10 ${narrow ? "lg:grid-cols-[387fr_645fr]" : "lg:grid-cols-[710fr_322fr]"}`}
        >
          <div>
            <h2
              className={`${semi} text-[23px]/[1.2] font-extrabold lg:text-[27px]/[34px]`}
            >
              {banner.title}
            </h2>
            <p className="mt-2 mb-[15px] text-[16px]/[26.4px] text-white/90">
              {banner.text}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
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
        <div className="grid items-center gap-7 rounded-[24px] bg-linear-120 from-brand to-brand-dark px-6 py-9 text-white shadow-[0_24px_50px_-10px_rgba(143,0,8,.45)] lg:grid-cols-[585.6fr_390.4fr] lg:gap-12 lg:rounded-[28px] lg:px-16 lg:py-14">
          <div>
            <h2
              className={`${semi} text-[27px]/[1.12] font-bold lg:text-[32px]/[40px]`}
            >
              {helper.title}
            </h2>
            <p className="mt-3 mb-[15px] text-[16px]/[27px] font-medium text-white/90 lg:text-[18px]/[28.8px]">
              {helper.text}
            </p>
          </div>
          <div className="flex flex-col gap-3">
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
    <section className="relative isolate overflow-hidden bg-slate-900 py-16 text-center text-white lg:py-[120px]">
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

export const Steps = ({ process: p }: { process: C["process"] }) => {
  if (p.steps.length === 0) return null;

  // Up to 4 steps: image matches the height of the left column.
  // More steps: image keeps 4:3 so it is not cropped.
  const matchHeight = p.steps.length <= 4;

  return (
    <section className="py-12 lg:py-16">
      <div className={box}>
        <div
          className={`grid gap-8 lg:gap-12 ${matchHeight ? "items-stretch" : "items-center"} ${
            p.image ? "lg:grid-cols-[593.7fr_502.3fr]" : "lg:max-w-[700px]"
          }`}
        >
          <div>
            <Label>{p.label}</Label>
            <h2 className={`mt-3 ${h38}`}>{p.title}</h2>
            <div className={`mt-3 ${body16}`}>
              <Paragraphs text={p.text} />
            </div>

            <ol className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {p.steps.map((s, i) => (
                <li
                  key={s.title}
                  className="border-t-[3px] border-slate-900 pt-3.5 last:border-brand"
                >
                  <p className="text-[13px]/[13px] font-bold text-brand-dark">
                    Step {i + 1}
                  </p>
                  <p className="mt-2 text-[15px]/[23px] text-slate-600">
                    <strong className="font-bold text-slate-900">
                      {s.title}:
                    </strong>{" "}
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <Picture
            src={p.image}
            className={`aspect-4/3 rounded-[16px] ${shadow} ${matchHeight ? "lg:aspect-auto lg:h-full" : ""}`}
          />
        </div>
        {p.note && (
          <p className="mt-6 text-[16px]/[28.8px] text-slate-600 italic">
            {p.note}
          </p>
        )}
      </div>
    </section>
  );
};

export const Levels = ({ levels: l }: { levels: C["levels"] }) =>
  l.title && (
    <section className="pb-14 lg:py-[88px]">
      <div className={box}>
        <div className="grid items-center gap-9 lg:grid-cols-[593.7fr_502.3fr] lg:gap-14">
          <div>
            <Label>{l.label}</Label>
            <h2 className={`mt-3.5 ${h38}`}>{l.title}</h2>
            <div className={`mt-3.5 ${body16}`}>
              <Paragraphs text={l.text} />
            </div>
          </div>
          <Picture
            src={l.image}
            className={`aspect-[502/289] rounded-[16px] ${shadow}`}
          />
        </div>
        <StepColumns>
          {l.items.map((s) => (
            <li key={s.name} className={stepItem}>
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
  `flex flex-col items-center rounded-[14px] border px-5 pt-[30px] pb-[26px] text-center ${onDark ? "border-white/15 bg-white/5" : "border-line bg-white"}`;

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
    <section className="bg-linear-to-b from-slate-900 to-[#302f2f] py-14 text-white lg:py-[104px]">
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
              className="rounded-[12px] border-t-4 border-brand bg-white px-6 pt-7 pb-8 shadow-[0_10px_30px_rgba(38,37,37,.06)]"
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
              className={`rounded-[14px] border border-line bg-white ${boxed ? "px-6 py-[26px]" : "px-[22px] py-6"}`}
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

/** Title with a picture, dark icons on white cards below, for design 17. */
export const BenefitCards = ({
  benefits: b,
  blog,
}: {
  benefits: C["benefits"];
  blog?: string;
}) =>
  b.items.length > 0 && (
    <section className={`${tint} py-14 lg:pt-24 lg:pb-14`}>
      <div className={box}>
        <div
          className={`grid items-center gap-9 lg:gap-[92px] ${b.image ? "lg:grid-cols-[599fr_461fr]" : ""}`}
        >
          <div>
            <Label>Benefits</Label>
            <h2 className={`mt-3.5 ${h38}`}>{b.title}</h2>
            <div className={`mt-3.5 ${body16}`}>
              <Paragraphs text={b.text} />
            </div>
            {blog && (
              <p className="mt-4 rounded-r-[10px] border-l-[3px] border-brand bg-white px-[18px] py-3.5 text-[15px]/[27px] font-bold text-slate-900">
                <Link href="/blogs" className="text-brand-dark hover:underline">
                  {blog}
                </Link>
              </p>
            )}
          </div>
          <Picture
            src={b.image}
            className="aspect-4/3 rounded-[16px] border border-line shadow-[0_18px_44px_rgba(38,37,37,.14)]"
          />
        </div>
        <ul className="mt-10 grid gap-[18px] md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {b.items.map((i) => (
            <li
              key={i.title}
              className="rounded-[14px] border border-line bg-white px-[26px] py-7 shadow-[0_10px_30px_rgba(38,37,37,.06)]"
            >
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

/** Who benefits: text and a note on the left, small icon boxes on the right, for design 16. */
export const AudienceSplit = ({
  audience: a,
  advantages: v,
}: {
  audience: C["audience"];
  advantages: C["advantages"];
}) =>
  a.title && (
    <section className="py-14 lg:py-[88px]">
      <div
        className={`${box} grid gap-9 lg:grid-cols-[405fr_685fr] lg:gap-[62px]`}
      >
        <div className="lg:self-center">
          <Label className="leading-[1.6]!">{a.label}</Label>
          <BarTitle className={`mt-3.5 ${h38}`}>{a.title}</BarTitle>
          <div className={`mt-4 ${body17}`}>
            <Paragraphs text={a.text} />
          </div>
          {v.title && (
            <p className="mt-4 rounded-r-[10px] border-l-4 border-brand bg-blush px-5 py-[18px] text-[16px]/[25.6px] font-semibold text-slate-800">
              {v.title}
            </p>
          )}
        </div>
        <ul className="grid gap-3.5 self-start sm:grid-cols-2">
          {a.items.map((i, n) => (
            <li
              key={i.title}
              className={`flex items-center gap-3.5 rounded-[12px] border border-line bg-blush p-[18px] ${n === a.items.length - 1 && n % 2 === 0 ? "sm:col-span-2" : ""}`}
            >
              <span className="flex size-[41px] shrink-0 items-center justify-center rounded-[10px] bg-slate-900 text-[#ff8a93]">
                <Icon name={i.icon} size={17} />
              </span>
              <p className="text-[15px]/[21.75px] font-semibold text-slate-900">
                {i.title}
              </p>
            </li>
          ))}
          {v.points.length > 0 && (
            <li className="sm:col-span-2">
              <ul className="grid gap-3.5 sm:grid-cols-2">
                {v.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-3.5 rounded-[12px] border border-line bg-white p-[18px]"
                  >
                    <span className="flex size-[41px] shrink-0 items-center justify-center rounded-[10px] bg-brand text-white">
                      <Icon name="tick" size={17} strokeWidth={3} />
                    </span>
                    <p className="text-[15px]/[21.75px] font-semibold text-slate-900">
                      {p}
                    </p>
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>
      </div>
    </section>
  );

/** Services as a list that opens, for design 16. */
export const ServiceList = ({ offerings: o }: { offerings: C["offerings"] }) =>
  o.items.length > 0 && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div
        className={`${box} grid gap-9 lg:grid-cols-[428fr_662fr] lg:gap-[62px]`}
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <BarTitle className={h38}>{o.title}</BarTitle>
          <div className={`mt-4 ${body17} whitespace-pre-line`}>{o.text}</div>
        </div>
        <div className="flex flex-col gap-3">
          {o.items.map((i, n) => (
            <details
              key={i.title}
              name="service-list"
              open={n === 0}
              className="group"
            >
              <summary className="flex min-h-[58.4px] cursor-pointer list-none items-center gap-2.5 rounded-[12px] border border-line bg-white px-[22px] py-[18px] text-slate-900 transition-colors group-open:border-slate-900 group-open:bg-slate-900 group-open:text-white hover:border-brand/40 [&::-webkit-details-marker]:hidden">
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
              <div className="mt-2 rounded-[12px] border border-line bg-white px-6 pt-[22px] pb-2.5 text-[15px]/[26.25px] text-slate-600 [&_p]:mb-[15px]">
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

/** Picture with text beside a red line, for design 16. */
export const IntroText = ({ intro }: { intro: C["intro"] }) =>
  intro.text && (
    <section className={`${tint} py-14 lg:py-[88px]`}>
      <div
        className={`${box} grid items-center gap-9 lg:grid-cols-[502.3fr_593.7fr] lg:gap-14`}
      >
        <Picture
          src={intro.image}
          className={`aspect-4/3 rounded-[16px] ${shadow}`}
        />
        <div className="border-l-4 border-brand pl-[22px]">
          {intro.title && <h2 className={`mb-3.5 ${h38}`}>{intro.title}</h2>}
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
              className="min-h-[142px] rounded-[12px] border border-line bg-blush px-[18px] py-[22px]"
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

/** Dark box with check points, reasons with icons beside it. */
export const Reasons = ({
  advantages: a,
  benefits: b,
}: {
  advantages: C["advantages"];
  benefits: C["benefits"];
}) =>
  (a.title || b.items.length > 0) && (
    <section className={`${tint} py-14 lg:py-[104px]`}>
      <div
        className={`${box} grid gap-10 lg:grid-cols-[463fr_633fr] lg:gap-14`}
      >
        {a.title && (
          <div className={darkBox}>
            <h2 className={h34}>{a.title}</h2>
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
          <div className="lg:pt-2">
            <h2 className={h40}>{b.title}</h2>
            <ul className="mt-3">
              {b.items.map((i) => (
                <li
                  key={i.title}
                  className="flex gap-[22px] border-b border-slate-200 py-[26px] last:border-0"
                >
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
          </div>
        )}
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
        <Label>{s.label}</Label>
        <h2 className={`mt-5 ${h38}`}>{s.title}</h2>
        {s.text && (
          <div className={`mt-5 max-w-[864px] ${body16}`}>
            <Paragraphs text={s.text} />
          </div>
        )}
        <ul
          className={`mt-8 grid grid-cols-2 gap-3.5 md:grid-cols-3 ${s.items.length > 6 && s.items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-6"}`}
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

/** Text on the left, six icon boxes on the right. */
export const IndustrySplit = ({
  industries: s,
}: {
  industries: C["industries"];
}) =>
  s.title && (
    <section className="py-14 lg:pt-24 lg:pb-10">
      <div
        className={`${box} grid items-center gap-8 lg:grid-cols-[457fr_631fr] lg:gap-16`}
      >
        <div>
          <h2 className={h40}>{s.title}</h2>
          <div className={bodyWide}>
            <Paragraphs text={s.text} />
          </div>
        </div>
        <ul className="grid gap-3.5 sm:grid-cols-2">
          {s.items.map((i) => (
            <li
              key={i.title}
              className="flex min-h-[99px] items-center gap-3.5 rounded-[14px] border border-line bg-blush px-5 py-[18px]"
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

export const ReviewCards = ({ title, reviews }: Reviews) =>
  title &&
  reviews.length > 0 && (
    <section className={`${tint} py-14 lg:pt-20 lg:pb-[88px]`}>
      <div className={box}>
        <h2 className={h38}>{title}</h2>
        <ul className="mt-6 grid gap-5 lg:grid-cols-3">
          {reviews.slice(0, 3).map((r) => (
            <li
              key={r.name}
              className="rounded-[14px] border border-line bg-white px-7 pt-[30px] pb-7"
            >
              <blockquote className="text-[16px]/[26px] text-slate-900 lg:text-[17px]/[27.2px]">
                {r.quote}
              </blockquote>
              <p className="mt-5 text-[15px]/[22.5px] font-bold text-slate-900">
                {r.name}
              </p>
              <p className="text-[13px]/[13px] font-semibold text-brand-dark">
                {r.role}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

export const ReviewWall = ({ title, reviews }: Reviews) => {
  const [first, ...rest] = reviews;
  return (
    title &&
    first && (
      <section className={`${tint} py-14 lg:py-[104px]`}>
        <div
          className={`${box} grid gap-8 lg:grid-cols-[348.2fr_739.8fr] lg:gap-16`}
        >
          <div>
            <Icon
              name="quote"
              size={58}
              className="-ml-1 rotate-180 text-brand"
            />
            <h2 className={`mt-[19px] ${h40}`}>{title}</h2>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            <li className="rounded-[18px] bg-slate-900 px-6 pt-8 pb-8 text-white sm:col-span-2 lg:px-9 lg:pt-9">
              <blockquote className="text-[18px]/[1.6] lg:text-[18px]/[31px]">
                &ldquo;{first.quote}&rdquo;
              </blockquote>
              <p className="mt-5 text-[16px]/[24px] font-bold">{first.name}</p>
              <p className="text-[14px]/[14px] font-semibold text-[#ff9aa2]">
                {first.role}
              </p>
            </li>
            {rest.slice(0, 4).map((r) => (
              <li
                key={r.name}
                className="rounded-[18px] border border-line bg-white px-7 pt-[30px] pb-7"
              >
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
      <li
        key={p.title}
        className="flex flex-col overflow-hidden rounded-[12px] border border-line bg-blush"
      >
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
        <Label>{p.label}</Label>
        <h2 className={`mt-5 max-w-[806px] ${h38}`}>{p.title}</h2>
        {p.text && (
          <p className="mt-5 max-w-[806px] text-[16px]/[28.8px] text-slate-600">
            {p.text}
          </p>
        )}
        <Button href="#contact" tone="red" size={16} arrow className="my-5">
          Discuss a Project
        </Button>
        <ProjectCards items={p.items} />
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
    <h2 className={`${phone ? "" : "max-w-[691px]"} ${h40}`}>{p.title}</h2>
    {p.text && <p className={`mt-5 ${body17}`}>{p.text}</p>}
    <div className="mt-[35px] mb-8 flex flex-wrap gap-3">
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
            <h2 className={h40}>{articles.title}</h2>
            <p className={`mt-5 max-w-[530px] ${body17}`}>{articles.text}</p>
            <AllPosts className="mt-[35px] mb-8" />
            <ul className="grid gap-5 lg:grid-cols-2">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blogs/${p.slug}`}
                    className="group grid h-full bg-white sm:grid-cols-[215fr_351fr]"
                  >
                    <Picture
                      src={p.cover}
                      sizes="(max-width: 640px) 100vw, 220px"
                      className="min-h-[200px]"
                    />
                    <div className="p-[30px] pb-7 lg:min-h-[236px]">
                      <h3
                        className={`${semi} line-clamp-2 text-[18px]/[21.6px] font-medium text-brand group-hover:underline`}
                      >
                        {p.title}
                      </h3>
                      <p className="mt-[18px] line-clamp-5 text-[14px]/[21px] text-slate-500">
                        {p.excerpt}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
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
        <h2
          className={`${semi} text-[27px]/[1.1] font-extrabold text-slate-900 lg:text-[29px]/[36px]`}
        >
          {a.title}
        </h2>
        {large && a.text && (
          <p className={`mt-5 mb-[15px] max-w-[829px] ${body17}`}>{a.text}</p>
        )}
        <AllPosts className="my-5" />
        <ul
          className={`grid gap-5 sm:grid-cols-2 ${large ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
        >
          {posts.slice(0, large ? 3 : 4).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blogs/${p.slug}`}
                className="group block h-full border border-line bg-white transition-colors hover:border-brand/50"
              >
                <Picture
                  src={p.cover}
                  sizes="(max-width: 640px) 100vw, 370px"
                  className="aspect-4/3"
                />
                <div className="p-[30px] pb-5">
                  <h3
                    className={`${semi} line-clamp-3 text-[16px]/[21.6px] font-medium text-slate-900 group-hover:text-brand`}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-[18px] mb-[15px] line-clamp-4 text-[14px]/[21px] text-slate-600">
                    {p.excerpt}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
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
        <h2 className={h40}>{a.title}</h2>
        {a.text && <p className={`mt-5 ${body17}`}>{a.text}</p>}
        <AllPosts className="mt-[35px] mb-8" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {posts.slice(0, 4).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blogs/${p.slug}`}
                className="group flex h-full flex-col bg-white pb-2.5"
              >
                <Picture
                  src={p.cover}
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="h-[240px] lg:h-[300px]"
                />
                <div className="relative mx-2.5 -mt-[50px] grow bg-white p-6 lg:p-[30px]">
                  <h3
                    className={`${semi} line-clamp-3 text-[17px]/[22px] font-medium text-brand group-hover:underline`}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-4 line-clamp-4 text-[14px]/[21px] text-slate-500">
                    {p.excerpt}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

/* ------------------------------- Regions, questions, contact ------------------------------- */

export const Regions = ({
  coverage: c,
  regions,
  small = false,
}: {
  coverage: C["coverage"];
  regions: ServiceData["home"]["regions"];
  small?: boolean;
}) =>
  c.title && (
    <section className="py-14 lg:py-[104px]">
      <div className={box}>
        <div className="grid gap-9 lg:grid-cols-[437.8fr_645.1fr] lg:gap-[69px]">
          <div>
            <h2
              className={
                small
                  ? `${semi} text-[27px]/[1.12] font-bold text-slate-900 lg:text-[30px]/[38px]`
                  : h40
              }
            >
              {c.title}
            </h2>
            <Rich html={c.html} className={`mt-[18px] ${body17}`} />
            {c.note && (
              <p className="mt-[18px] border-t border-line pt-3.5 text-[15px]/[24px] font-semibold text-brand-dark">
                {c.note}
              </p>
            )}
          </div>
          <div className="self-start border border-slate-700 bg-slate-900 text-white">
            {regions.map((r, i) => (
              <details
                key={r.name}
                name="regions"
                open={i === 0}
                className="group border-b border-white/15 last:border-0"
              >
                <summary className="flex h-[54px] cursor-pointer list-none items-center gap-[22px] bg-night px-[22px] text-[17px]/[17px] font-bold transition-colors group-open:text-[#ff9aa2] hover:text-[#ff9aa2] [&::-webkit-details-marker]:hidden">
                  <Icon
                    name="plus"
                    size={18}
                    strokeWidth={4}
                    className="text-[#ff5a68] group-open:hidden"
                  />
                  <Icon
                    name="minus"
                    size={18}
                    strokeWidth={4}
                    className="hidden text-[#ff5a68] group-open:block"
                  />
                  {r.name}
                </summary>
                <p className="border-t border-white/15 px-[22px] pt-4 pb-[29px] text-[16px]/[27.2px] text-white/80">
                  {r.places}
                </p>
              </details>
            ))}
          </div>
        </div>
        {c.endHtml && (
          <Rich
            html={c.endHtml}
            className={`mt-9 border-t border-line pt-7 ${body17}`}
          />
        )}
      </div>
    </section>
  );

/** Questions in one connected box, for designs 16 and 17. */
export const JoinedQuestions = ({
  faqs: f,
  tinted = false,
}: {
  faqs: C["faqs"];
  tinted?: boolean;
}) =>
  f.items.length > 0 && (
    <section
      className={`${tinted ? tint : "border-t border-line"} py-14 lg:py-[88px]`}
    >
      <div
        className={`${box} grid gap-8 lg:gap-14 ${tinted ? "lg:grid-cols-[365.3fr_730.7fr]" : "lg:grid-cols-[408fr_680fr] lg:gap-16"}`}
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          {tinted ? (
            <BarTitle className={h38}>{f.title}</BarTitle>
          ) : (
            <>
              <Label>{f.label}</Label>
              <h2 className={`mt-3.5 ${h40}`}>{f.title}</h2>
            </>
          )}
        </div>
        <Faq items={f.items} variant="joined" />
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
      <div
        className={`${box} grid gap-8 ${lines ? "lg:grid-cols-[408fr_680fr] lg:gap-16" : "lg:grid-cols-[365.3fr_730.7fr] lg:gap-14"}`}
      >
        <div>
          {!lines && <Label>{f.label}</Label>}
          <h2 className={lines ? h40 : `mt-3.5 ${h38}`}>{f.title}</h2>
        </div>
        <Faq items={f.items} variant={lines ? "lines" : "boxes"} />
      </div>
    </section>
  );

export const Quote = ({
  closing: c,
  site,
}: {
  closing: C["closing"];
  site: ServiceData["site"];
}) => (
  <section id="contact" className={`${dark} py-14 lg:py-[104px]`}>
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
          <Button href="#q-first" tone="red" size={17} arrow>
            Start Your Request
          </Button>
          <Button href={telHref(site.phone)} tone="ghost" size={17}>
            Call {site.phone}
          </Button>
          <Button href={`mailto:${site.email}`} tone="ghost" size={17}>
            Email Us
          </Button>
        </div>
      </div>
      <QuoteForm />
    </div>
  </section>
);
