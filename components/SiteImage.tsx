import Image, { type ImageProps } from "next/image";

const ownStorage = process.env.NEXT_PUBLIC_SUPABASE_URL;

/** next/image for addresses typed in the admin panel: an empty one shows nothing, and images from other websites are not resized. */
export default function SiteImage({ src, alt, ...props }: ImageProps) {
  if (!src) return null;
  const address = typeof src === "string" ? src : "";
  const external = /^https?:/.test(address) && !(ownStorage && address.startsWith(ownStorage));
  return <Image src={src} alt={alt} {...props} unoptimized={props.unoptimized || external || address.endsWith(".svg")} />;
}
