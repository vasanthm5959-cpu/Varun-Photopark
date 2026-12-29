/**
 * Image loader for the static export. Images are served as-is (no resizing), but when the site is
 * published under a sub-path (GitHub Pages) the sub-path must be put in front of every image URL.
 */
export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("/") ? `${basePath}${src}` : src;
}
