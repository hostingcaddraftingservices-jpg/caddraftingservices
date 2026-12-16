import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import { getHome } from "@/lib/cms";
import { h2Responsive } from "@/lib/ui";

const card =
  "h-full rounded-[20px] border border-slate-300 bg-white p-10 shadow-[0_15px_35px_-10px_#0000000d] max-[769px]:px-5 max-[769px]:py-[25px]";
const heading = `mb-[15px] border-l-5 border-brand pl-[15px] text-[2.1rem] leading-[1.2] font-black text-slate-900 ${h2Responsive}`;
const intro = "mb-[30px] text-[.95rem] leading-[1.5] text-slate-500";

export default async function FaqContact() {
  const { faqs } = await getHome();
  return (
    <section id="contact" className="bg-[#fafafa] px-[5%] py-[100px] max-[769px]:px-0 max-[769px]:py-[60px]">
      <div className="wrap grid gap-[60px] min-[1025px]:grid-cols-2 min-[1025px]:gap-[50px]">
        <Reveal className="min-w-0">
          <div className={card}>
            <h2 className={heading}>FAQs</h2>
            <p className={intro}>
              Quick answers to common questions about our CAD drafting, Revit modeling, and coordination services.
            </p>
            <FaqAccordion items={faqs} variant="original" />
          </div>
        </Reveal>
        <Reveal className="min-w-0 delay-200">
          <div className={card}>
            <h2 className={heading}>Let&apos;s Discuss Your Project</h2>
            <p className={intro}>
              Fill out the form below to receive a free pricing estimate and detailed technical proposal within 24 hours.
            </p>
            <ContactForm short />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
