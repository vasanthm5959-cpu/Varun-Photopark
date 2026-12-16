import Image from "next/image";
import { pressPhoto } from "@/content/site";

/** The owner's press photo. It has a pure-black backdrop, so the frame is black too (no visible letterbox). */
export function PressPhoto({ priority = false }: { priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-lg bg-black">
      <Image
        src={pressPhoto.src}
        alt={pressPhoto.alt}
        width={pressPhoto.width}
        height={pressPhoto.height}
        sizes="(min-width: 1280px) 1152px, 100vw"
        {...(priority ? { priority: true } : { loading: "lazy" })}
        className="h-auto w-full"
      />
    </div>
  );
}
