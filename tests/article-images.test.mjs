import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";
import { buildArticleImages } from "../build/article-images.mjs";
import { articleImage } from "../lib/article-image.ts";
test("build emits smaller responsive screenshots with dimensions and preserves original bytes", async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "codex-images-"));
  t.after(async () => { assert.ok(root.startsWith(path.resolve(os.tmpdir()) + path.sep)); assert.ok(path.basename(root).startsWith("codex-images-")); await fs.rm(root, {recursive:true,force:true}); });
  const folder = path.join(root, "public/images/articles/note");await fs.mkdir(folder,{recursive:true});
  const bytes = await sharp({create:{width:2500,height:600,channels:4,background:{r:100,g:140,b:200,alpha:.5}}}).png().toBuffer();
  const source = path.join(folder,"截图 图.png");await fs.writeFile(source,bytes);await fs.writeFile(path.join(folder,"same.png"),bytes);
  const result = await buildArticleImages(root), url="/images/articles/note/截图%20图.png";
  const image=articleImage(result.index,url);
  assert.equal(image.width,2500);assert.equal(image.height,600);
  assert.match(image.srcSet,/480w.*768w.*1200w.*1600w.*1920w$/);
  assert.equal(result.assets.size,5);assert.deepEqual(await fs.readFile(source),bytes);
  assert.equal(articleImage(result.index,"/images/articles/note/same.png").src,image.src);
  const largest=result.assets.get(image.src.slice(1));
  assert.ok(largest.length < bytes.length);
  assert.equal((await sharp(largest).metadata()).hasAlpha,true);
  const small=[...result.assets].find(([name])=>name.endsWith("-480.webp"));
  assert.equal((await sharp(small[1]).metadata()).width,480);
  assert.equal(articleImage(result.index,url+"#detail").src,image.src+"#detail");
  assert.equal(articleImage(result.index,"https://example.com/image.png"),undefined);
  assert.equal(articleImage(result.index,"/images/articles/new-unsaved.png"),undefined);
  assert.equal(articleImage(result.index,"/images/articles/bad%escape.png"),undefined);
});
test("EXIF-oriented images retain display dimensions and animated images retain their original bytes", async t=>{
  const root=await fs.mkdtemp(path.join(os.tmpdir(),"codex-images-"));
  t.after(async()=>{assert.ok(root.startsWith(path.resolve(os.tmpdir())+path.sep));assert.ok(path.basename(root).startsWith('codex-images-'));await fs.rm(root,{recursive:true,force:true})});
  assert.deepEqual((await buildArticleImages(root)).index,{});
  const folder=path.join(root,'public/images/articles/photo');await fs.mkdir(folder,{recursive:true});
  await sharp({create:{width:80,height:40,channels:3,background:'red'}}).jpeg().withMetadata({orientation:6}).toFile(path.join(folder,'portrait.jpg'));
  const animated = await sharp(Buffer.from([255, 0, 0, 0, 255, 0]), {
    raw: { width: 1, height: 2, channels: 3, pageHeight: 1 },
  }).gif({ delay: [100, 100] }).toFile(path.join(folder, "animated.gif"));
  assert.ok(animated.size > 0);
  assert.equal((await sharp(path.join(folder, "animated.gif"), { animated: true }).metadata()).pages, 2);
  const result=await buildArticleImages(root),image=result.index['/images/articles/photo/portrait.jpg'];
  const converted = await sharp(result.assets.get(image.src.slice(1))).metadata();
  assert.equal(image.width,40);assert.equal(image.height,80);
  assert.equal(converted.width,40);assert.equal(converted.height,80);
  assert.deepEqual(result.index["/images/articles/photo/animated.gif"], {
    src: "/images/articles/photo/animated.gif", width: 1, height: 1,
  });
});
