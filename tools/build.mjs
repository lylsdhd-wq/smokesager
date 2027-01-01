// 改完 src/ 或 assets/ 跑一次：cd tools && npm install && node build.mjs。产出 app.js、app.css、index.html，跟源码一起提交，网站直接当静态文件放。
import { build } from "esbuild"; import fs from "fs"; import path from "path"; import crypto from "crypto"; import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, ".."), rd = (f) => fs.readFileSync(path.join(root, f)), hash = (b) => crypto.createHash("sha1").update(b).digest("hex").slice(0, 8), files = {}, add = (f, b = rd(f)) => (files[f] = [hash(b), b.length]);
const css = fs.readFileSync(path.join(root, "src/app.css"), "utf8").replace(/__POSTER(_\w+)?__/g, (_, n = "") => "data:image/webp;base64," + fs.readFileSync(path.join(here, "poster" + n.toLowerCase().replace("_", "-") + ".webp")).toString("base64")); fs.writeFileSync(path.join(root, "app.css"), css);
for (const n of ["sheet-c", "sheet-f", "env", "cave", "film-d"]) add("assets/" + n + ".webp"); // 第一眼要用的排前面，先下
// assets/<主题>/ 里的到选烟盒时才下
for (const d of ["assets", "fonts"]) for (const f of fs.readdirSync(path.join(root, d), { recursive: true }).sort()) if (/\.(webp|woff2|wav|bin)$/.test(f)) files[d + "/" + f] || add(d + "/" + f); add("app.css", Buffer.from(css));
// 货架必须整面出现。把原始 WebP 原样带进应用，缺木纹、阴影或任一盒图时直接让构建失败。
const packs = fs.readdirSync(path.join(root, "src/themes")).filter((f) => f.endsWith(".js")).sort().map((f) => "pack-" + f.slice(0, -3));
const shelf = Object.fromEntries(["shelf", "shade", ...packs].map((name) => {
  const bytes = rd("assets/" + name + ".webp");
  if (bytes.toString("ascii", 0, 4) !== "RIFF" || bytes.toString("ascii", 8, 12) !== "WEBP" || bytes.readUInt32LE(4) + 8 !== bytes.length) throw Error(name + " 货架原图损坏");
  return [name, "data:image/webp;base64," + bytes.toString("base64")];
}));
// 后台线程的代码打成一段字串塞进 app.js，不用多下一个文件
const shared = { bundle: true, minify: true, target: ["safari16"], legalComments: "none", write: false }, inline = { name: "worker", setup(b) { b.onResolve({ filter: /^worker:/ }, (a) => ({ path: path.join(root, "src", a.path.slice(7)), namespace: "worker" })); b.onLoad({ filter: /.*/, namespace: "worker" }, async (a) => ({ contents: (await build({ ...shared, entryPoints: [a.path], format: "iife" })).outputFiles[0].contents, loader: "text" })); } };
// three.js 与附带的 fflate 共用 MIT 许可正文，保留两者的署名。
const license = `/* three.js (MIT) https://threejs.org
fflate (MIT) https://github.com/101arrowz/fflate — Copyright (c) 2023 Arjun Barrett
${fs.readFileSync(path.join(here, "node_modules/three/LICENSE"), "utf8")}*/`;
const r = await build({ ...shared, plugins: [inline], entryPoints: [path.join(root, "src/main.js")], format: "esm", nodePaths: [path.join(here, "node_modules")], define: { __FILES__: JSON.stringify(files), __SHELF__: JSON.stringify(shelf) }, banner: { js: license } }), js = Buffer.from(r.outputFiles[0].contents); fs.writeFileSync(path.join(root, "app.js"), js);
fs.writeFileSync(path.join(root, "index.html"), fs.readFileSync(path.join(root, "src/index.html"), "utf8").replaceAll("{{app.css}}", "app.css?v=" + files["app.css"][0]).replaceAll("{{app.js}}", "app.js?v=" + hash(js)));
const kb = (n) => Math.round(n / 1024) + "KB"; const by = {}; for (const [k, v] of Object.entries(files)) { const p = k.match(/^assets\/([^/]+)\//)?.[1] || "根目录资源"; by[p] = (by[p] || 0) + v[1]; } console.log("app.js", kb(js.length), Object.entries(by).map(([k, v]) => k + " " + kb(v)).join("，"));
