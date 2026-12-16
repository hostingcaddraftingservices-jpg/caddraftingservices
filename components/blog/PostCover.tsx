import Image from "@/components/SiteImage";

type Props = { src: string; alt?: string; sizes: string; className?: string; priority?: boolean };

/** Cover image with a slow zoom when the surrounding "group" link is hovered. */
export default function PostCover({ src, alt = "", sizes, className = "", priority }: Props) {
  return (
    <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
      {src && <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
      />}
    </div>
  );
}
