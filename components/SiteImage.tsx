"use client";

import Image, { type ImageProps } from "next/image";
import { useAlt } from "@/components/AltTexts";

const ownStorage = process.env.NEXT_PUBLIC_SUPABASE_URL;

/** next/image for addresses typed in the admin panel: an empty one shows nothing, and images from other websites are not resized. */
export default function SiteImage({ src, alt, ...props }: ImageProps) {
  const address = typeof src === "string" ? src : "";
  const savedAlt = useAlt(address);
  if (!src) return null;
  const external = /^https?:/.test(address) && !(ownStorage && address.startsWith(ownStorage));
  return <Image src={src} alt={savedAlt || alt} {...props} unoptimized={props.unoptimized || external || address.endsWith(".svg")} />;
}
