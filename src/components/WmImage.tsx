import Image, { type ImageProps } from "next/image";
import { watermarkUrl } from "../lib/watermark";

// 🎯 WmImage — bilkul next/image jaisa (src, alt, fill, sizes sab waise hi),
// lekin har image /api/watermark route se guzarti hai, is liye
// "autobrothers.pk" watermark khud laga hua aata hai.

type LoaderProps = { src: string; width: number; quality?: number };

function wmLoader({ src, width }: LoaderProps): string {
  // Ye paths skip kar dete hain (already processed ya inline)
  if (src.startsWith("/api/watermark")) return src;
  if (src.startsWith("data:")) return src;

  return watermarkUrl(src, width);
}

export default function WmImage(props: ImageProps) {
  return <Image {...props} loader={wmLoader} />;
}