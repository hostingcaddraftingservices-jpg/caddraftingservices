import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import { getHome, getSite } from "@/lib/cms";
import { lead, sectionPad, sectionTitle, telHref } from "@/lib/ui";

const backgrounds = {
  light: "bg-blush text-slate-900",
  red: "bg-brand text-white",
  dark: "bg-night text-white",
};

/** Contact block and FAQ used by the new home designs. */
export default async function ContactSection({ tone }: { tone: keyof typeof backgrounds }) {
  const [{ email, phone }, { faqs }] = await Promise.all([getSite(), getHome()]);
  const onDark = tone !== "light";
  return (
    <>
      <section className={`${sectionPad} bg-cream text-slate-900`}>
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className={sectionTitle}>Common questions</h2>
            <p className={`mt-5 text-slate-600 ${lead}`}>
              Quick answers about our CAD drafting, Revit modeling, and coordination services.
            </p>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <section id="contact" className={`${sectionPad} ${backgrounds[tone]}`}>
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={sectionTitle}>Let&apos;s discuss your project</h2>
            <p className={`mt-5 max-w-[46ch] ${lead} ${onDark ? "text-white/85" : "text-slate-600"}`}>
              Tell us what you need and receive a free pricing estimate and detailed technical proposal within 24 hours.
            </p>
            <dl className="mt-10 space-y-6">
              <div>
                <dt className={onDark ? "text-white/75" : "text-slate-500"}>Call us</dt>
                <dd className="text-2xl font-extrabold"><a href={telHref(phone)} className="hover:underline">{phone}</a></dd>
              </div>
              <div>
                <dt className={onDark ? "text-white/75" : "text-slate-500"}>Email us</dt>
                <dd className="text-lg font-extrabold break-words sm:text-2xl"><a href={`mailto:${email}`} className="hover:underline">{email}</a></dd>
              </div>
            </dl>
          </div>
          <div className="text-ink">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
