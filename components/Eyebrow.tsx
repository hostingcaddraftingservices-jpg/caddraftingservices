export default function Eyebrow({ children, className = "text-[.72rem]" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`mb-[22px] inline-block rounded-[4px] border-[1.5px] border-brand bg-brand px-3 py-[5px] font-extrabold tracking-[1.5px] text-white uppercase shadow-[0_2px_8px_#d2042d40] ${className}`}
    >
      {children}
    </span>
  );
}
