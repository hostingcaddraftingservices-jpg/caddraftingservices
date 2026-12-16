import Eyebrow from "@/components/Eyebrow";
import { h2Responsive } from "@/lib/ui";

type Props = { eyebrow: string; title: string; accent: string; subtitle: string };

/** Header shared by the Process and Testimonials sections. */
export default function SectionHeader({ eyebrow, title, accent, subtitle }: Props) {
  return (
    <div className="mb-[60px] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`mb-4 text-[2.7rem] leading-[1.15] font-black tracking-[-1px] text-slate-900 ${h2Responsive}`}>
        {title} <span className="text-coral">{accent}</span>
      </h2>
      <p className="mx-auto max-w-[520px] text-[1.05rem] leading-[1.75] text-slate-500">{subtitle}</p>
    </div>
  );
}
