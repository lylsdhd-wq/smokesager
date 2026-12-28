// 存到手机里。所有网址都带指纹，存过的直接从手机拿（sw.js）；平时用到哪张就顺手存哪张，这里是一次全部存好。
import { el, btn, toast, sPad } from "./ui.js";
const BOX = "smokesager", abs = (u) => new URL(u, location.href).href, mb = (b) => (b / 1048576).toFixed(1).replace(/\.0$/, "") + " MB";
const list = async () => { const r = await fetch("files.json", { cache: "no-store" }).catch(() => null) || (await caches.match(abs("files.json"))); return (await r.json()).files; };
async function look() { const files = await list(), box = await caches.open(BOX), have = new Set((await box.keys()).map((r) => r.url)), all = Object.entries(files), miss = all.filter(([u]) => !have.has(abs(u))); return { all, miss, box, total: all.reduce((a, [, b]) => a + b, 0) }; }
export function offlineBox() {
  const note = el("p", "note", ""), meter = el("div", "meter"), fill = el("i"), row = el("div", "off"); meter.append(fill); meter.hidden = true; meter.setAttribute("role", "progressbar"); meter.setAttribute("aria-label", "下载进度");
  const paint = async () => { try { const s = await look(); note.textContent = s.miss.length ? `一共 ${mb(s.total)}` : `已经存好，${mb(s.total)}，没网也能用`; get.disabled = !s.miss.length; } catch { note.textContent = "现在连不上网"; } };
  const get = btn("下载到本地", "download", "", async () => {
    get.disabled = true; let fail = 0, done = 0, got = 0; try { await navigator.storage?.persist?.(); const { miss, box, total } = await look(), size = miss.reduce((a, [, b]) => a + b, 0) || total, q = miss.slice(); meter.hidden = false; fill.style.width = "0";
      await Promise.all(Array.from({ length: 4 }, async () => { while (q.length) { const [u, b] = q.shift(); try { const r = await fetch(u); if (!r.ok) throw 0; await box.put(abs(u), r); got += b; } catch { fail++; } done++; fill.style.width = ((got / size) * 100).toFixed(1) + "%"; note.textContent = `${mb(got)} / ${mb(size)}`; } }));
      const home = await fetch("./"); if (home.ok) await box.put(abs("./"), home); const f = await fetch("files.json"); if (f.ok) await box.put(abs("files.json"), f); } catch { fail++; }
    meter.hidden = true; toast(fail ? "有几个没下好，再点一次补上" : "存好了"); paint(); });
  const del = btn(null, "trash", "", async () => { await caches.delete(BOX); toast("删掉了"); paint(); }); del.setAttribute("aria-label", "删掉存在本地的"); row.append(get, del); if (!self.caches) { get.disabled = del.disabled = true; note.textContent = "这个浏览器存不了"; } else paint(); return sPad(row, note, meter);
}
