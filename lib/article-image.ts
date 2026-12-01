export interface ArticleImage {
  src: string;
  width: number;
  height: number;
  srcSet?: string;
}
export const articleImageSizes = [
  "(max-width: 720px) calc(100vw - 48px)",
  "(max-width: 1150px) min(820px, calc(100vw - 352px))",
  "(max-width: 1400px) min(820px, calc(100vw - 634px))",
  "min(820px, calc(91.6vw - 642px))",
].join(", ");

export function articleImage(index: Record<string, ArticleImage>, src: string) {
  if (!src.startsWith("/images/articles/")) return undefined;
  const base = src.split(/[?#]/)[0];
  let key: string;
  try { key = base.split("/").map(part => encodeURIComponent(decodeURIComponent(part))).join("/"); }
  catch { return undefined; }
  if (!Object.hasOwn(index, key)) return undefined;
  const image = index[key];
  return { ...image, src: image.src + src.slice(base.length) };
}
