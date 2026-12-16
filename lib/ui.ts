/** Class strings shared by several components. */
export const btnPrimary =
  "inline-block rounded-lg bg-linear-135 from-brand to-brand-dark px-6 py-3 text-center font-semibold text-white shadow-[0_4px_14px_#c904284d] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_#c9042866]";

/** Every h2 drops to the same size on tablets and phones. */
export const h2Responsive = "max-[1025px]:text-[2.2rem] max-[769px]:text-[1.8rem]";

/* ---- New home designs and blog: one heading scale for every section, always left aligned ---- */
export const pageTitle = "text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.04] font-black tracking-[-0.035em] text-balance";
export const sectionTitle = "text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1] font-black tracking-[-0.03em] text-balance";
export const itemTitle = "text-xl leading-[1.3] font-extrabold tracking-[-0.015em]";
export const lead = "text-[1.1rem] leading-[1.7]";
export const sectionPad = "py-20 lg:py-28";
export const btnQuiet =
  "inline-block rounded-lg border px-6 py-3 font-semibold transition-colors duration-300";

/** Wide column of the blog pages, as wide as the header. */
export const blogWrap = "mx-auto w-full max-w-[1440px] px-5 lg:px-10";

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
