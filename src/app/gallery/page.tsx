import { CtaBand } from "@/components/CtaBand";
import { GalleryBrowser } from "@/components/GalleryBrowser";
import { galleryPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(galleryPage.seo, "/gallery/");

export default function GalleryPage() {
  return (
    <>
      <GalleryBrowser />
      <CtaBand body={galleryPage.closingLine} />
    </>
  );
}
