import fs from "node:fs/promises";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import sharp from "sharp";

const widths = [480, 768, 1200, 1600];
const maxWidth = 1920;
const encoding = { quality: 88, smartSubsample: true, effort: 4 };
// Include the recipe in the URL and cache key so older deployments never serve stale variants.
const recipe = JSON.stringify({ widths, maxWidth, encoding, webp: sharp.versions.webp });

/** Generate derived assets only; source screenshots and Markdown stay untouched. */
export async function buildArticleImages(root) {
  const directory = path.join(root, "public/images/articles");
  const cache = path.join(root, "node_modules/.cache/codex-images-v2");
  const index = {}, assets = new Map();
  const encoded = new Map();
  const stats = { originals: 0, originalBytes: 0, optimizedBytes: 0 };
  async function walk(folder) {
    let entries;
    try { entries = await fs.readdir(folder, { withFileTypes: true }); }
    catch (error) { if (error.code === "ENOENT") return; throw error; }
    for (const entry of entries) {
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) { await walk(file); continue; }
      if (!entry.isFile() || !/\.(png|jpe?g|webp|gif)$/i.test(entry.name)) continue;
      const source = await fs.readFile(file);
      const url = "/images/articles/" + path.relative(directory, file).split(path.sep).map(encodeURIComponent).join("/");
      const hash = createHash("sha256").update(recipe).update(source).digest("hex").slice(0, 24);
      if (!encoded.has(hash)) {
        let meta;
        try { meta = await sharp(source, { animated: true }).metadata(); }
        catch {
          console.warn(`[Article images] Keeping unreadable source: ${file}`);
          continue;
        }
        if (!meta.width || !meta.height) continue;
        const dimensions = meta.orientation > 4
          ? { width: meta.height, height: meta.width }
          : { width: meta.width, height: meta.pageHeight || meta.height };
        const variants = [];
        // Animated images retain their original frames and playback.
        if ((meta.pages || 1) === 1) {
          const largest = Math.min(dimensions.width, maxWidth);
          for (const width of [...widths.filter(width => width < largest), largest]) {
            const name = `${hash}-${width}.webp`;
            const cached = path.join(cache, name);
            let buffer;
            try { buffer = await fs.readFile(cached); }
            catch (error) {
              if (error.code !== "ENOENT") throw error;
              try {
                buffer = await sharp(source).autoOrient().resize({ width }).webp(encoding).toBuffer();
              } catch {
                console.warn(`[Article images] Keeping image with unsupported pixel data: ${file}`);
                break;
              }
              await fs.mkdir(cache, { recursive: true });
              const temporary = cached + "." + randomUUID() + ".tmp";
              try {
                await fs.writeFile(temporary, buffer);
                await fs.rename(temporary, cached);
              } finally {
                await fs.rm(temporary, { force: true });
              }
            }
            if (buffer.length >= source.length) continue;
            const relative = `images/optimized/${name}`;
            assets.set(relative, buffer);
            variants.push({ width, url: "/" + relative, bytes: buffer.length });
          }
        }
        encoded.set(hash, { dimensions, variants });
      }
      const { dimensions, variants } = encoded.get(hash);
      const largest = variants.at(-1);
      // Keep a small original when recompression is larger. A large image
      // with a suitable compressed variant stays within the width cap.
      const useOriginal = !largest || largest.width < Math.min(maxWidth, dimensions.width);
      const choices = useOriginal ? [...variants, { ...dimensions, url }] : variants;
      stats.originals++;
      stats.originalBytes += source.length;
      stats.optimizedBytes += useOriginal ? source.length : largest.bytes;
      index[url] = { ...dimensions, src: useOriginal ? url : largest.url };
      if (choices.length > 1) {
        index[url].srcSet = choices.map(v => `${v.url} ${v.width}w`).join(", ");
      }
    }
  }
  await walk(directory);
  return { index, assets, stats };
}
