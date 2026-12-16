import Link from "next/link";
import Image from "@/components/SiteImage";
import Icon from "@/components/Icon";
import { telHref } from "@/lib/ui";

/* Building blocks of service designs 5 to 9. Sizes are in px on purpose: they follow the approved layout exactly. */

/** Centered container: 1152px of content on a 1280px screen. */
export const box = "mx-auto w-full max-w-[1200px] px-4 md:px-6";
/** Headings use the website font, set a little tighter. */
export const semi = "tracking-[-0.02em]";

export const dark = "bg-linear-135 from-slate-900 to-night text-white";
export const tint = "bg-blush";

/** Headings. The first number is the size on large screens. */
export const h38 = `${semi} text-[25px]/[1.2] md:text-[29px] lg:text-[32px]/[40px] font-extrabold text-slate-900`;
export const h36 = `${semi} text-[25px]/[1.2] md:text-[28px] lg:text-[30px]/[38px] font-extrabold text-slate-900`;
export const h40 = `${semi} text-[25px]/[1.2] md:text-[30px] lg:text-[34px]/[42px] font-bold text-slate-900`;
export const h44 = `${semi} text-[25px]/[1.18] md:text-[32px] lg:text-[38px]/[46px] font-bold`;
export const h34 = `${semi} text-[24px]/[1.2] lg:text-[28px]/[36px] font-bold`;

/** Body text. Paragraphs keep their space below, also the last one. */
export const body16 = "text-[16px]/[28.8px] text-slate-600 [&_p]:mb-[15px]";
export const body17 = "text-[16px]/[27.2px] lg:text-[17px]/[28.9px] text-slate-600 [&_p]:mb-[15px]";
export const rich = "[&_a]:text-brand [&_a]:underline-offset-4 [&_a:hover]:underline [&_ul]:mb-[15px] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mb-[15px] [&_ol]:list-decimal [&_ol]:pl-5 [&_li_p]:mb-0";

export const Paragraphs = ({ text }: { text: string }) =>
  text.split(/\n\s*\n/).filter(Boolean).map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>);

export const Rich = ({ html, className = "" }: { html: string; className?: string }) => <div className={`${rich} ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;

export const Label = ({ children, light = false, className = "" }: { children?: string; light?: boolean; className?: string }) =>
  children ? <p className={`text-[12px]/[12px] font-bold tracking-[3px] uppercase ${light ? "text-[#ff9aa2]" : "text-brand-dark"} ${className}`}>{children}</p> : null;

/** Short red line under a heading. */
export const Bar = ({ className = "" }: { className?: string }) => <span aria-hidden className={`block h-[3px] w-14 bg-brand ${className}`} />;

const tones = {
  red: "bg-brand text-white hover:bg-brand-dark",
  dark: "bg-slate-900 text-white hover:bg-black",
  ghost: "border border-white/45 text-white hover:bg-white hover:text-slate-900",
  soft: "border border-white/35 bg-white/6 text-white hover:bg-white hover:text-slate-900",
  onRed: "border-2 border-white text-white hover:bg-white hover:text-brand",
  onRedSoft: "border border-white/45 bg-white/18 text-white hover:bg-white hover:text-brand",
  light: "border border-slate-900/35 text-slate-900 hover:bg-slate-900 hover:text-white",
  outline: "border border-brand text-slate-900 hover:bg-brand hover:text-white",
};
const sizes = {
  13: "min-h-[37px] px-4 py-2 text-[13px]/[15px]",
  15: "min-h-[45px] px-[26px] py-2.5 text-[15px]/[18px]",
  16: "min-h-12 px-[30px] py-3 text-[16px]/[20px]",
  17: "min-h-[52px] px-7 py-3 text-[16px]/[20px]",
};
type ButtonProps = { href: string; tone: keyof typeof tones; size?: keyof typeof sizes; icon?: string; arrow?: boolean; className?: string; children: React.ReactNode };

export function Button({ href, tone, size = 15, icon, arrow = false, className = "", children }: ButtonProps) {
  const inside = (
    <>
      {icon && <Icon name={icon} size={size >= 16 ? 16 : 15} className="shrink-0" />}
      <span>{children}</span>
      {arrow && <Icon name="arrowRight" size={size >= 16 ? 16 : 15} className="shrink-0" />}
    </>
  );
  const style = `inline-flex items-center justify-center gap-2.5 rounded-[50px] text-center font-semibold transition-colors duration-300 ${sizes[size]} ${tones[tone]} ${className}`;
  return href.startsWith("/") ? <Link href={href} className={style}>{inside}</Link> : <a href={href} className={style}>{inside}</a>;
}

export const CallButton = ({ phone, ...props }: { phone: string } & Omit<ButtonProps, "href" | "children">) => <Button href={telHref(phone)} {...props}>Call {phone}</Button>;

export const Picture = ({ src, className = "", sizes: s = "(max-width: 1024px) 100vw, 530px", priority = false }: { src: string; className?: string; sizes?: string; priority?: boolean }) =>
  src ? (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <Image src={src} alt="" fill sizes={s} priority={priority} className="object-cover" />
    </div>
  ) : null;

/** Solid circle with a check mark. */
export const Check = ({ size, className = "" }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden className={`shrink-0 ${className}`}>
    <circle cx="10" cy="10" r="10" className="fill-brand" />
    <path d="M5.6 10.4l3 3 5.8-6.2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Icon inside a red ring. */
export const Ring = ({ icon, size, className = "" }: { icon: string; size: 61 | 67.6; className?: string }) => (
  <span className={`flex shrink-0 items-center justify-center rounded-full border-[3px] border-brand text-brand ${size === 61 ? "size-[61px]" : "size-[67.6px]"} ${className}`}>
    <Icon name={icon} size={24} strokeWidth={2.2} />
  </span>
);
