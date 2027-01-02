// 暖机：盒子里的烟、纸、打火机、杯子、爪子，开场都藏着。显卡要等它们第一次真的画出来，才把着色器编成自己的机器码、把贴图和几何搬进显存，
//   不提前做，这些就全挤在掀盖、取烟、点烟、灭烟的头一帧里，顿一下。所以趁没人动的时候，把藏着的东西挨个往一张 1×1 的小图上画一遍，屏幕上什么都看不到。
//   小图的格式、抗锯齿、有没有深度都得跟真画的时候一样，换一种就要重编，等于白画。
import * as THREE from "three"; import { target } from "./stage.js";
const ONLY = 7; // 专门的一层，暖机的镜头只看得见正在暖的那一样
export function warmer(renderer, scene, lights) {
  const eye = new THREE.PerspectiveCamera(); eye.layers.set(ONLY); for (const l of lights) l.layers.enable(ONLY); // 灯的数目也编在着色器里，少一盏就不是同一份了
  let turn = 0;
  const gl = renderer.getContext();
  // 命令交出去不等于显卡干完了。等它真干完再给下一样，不然一百样排成长队，手一碰要等整队过完
  const settled = () => new Promise((ok) => {
    const f = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); let n = 0; if (!f) return void setTimeout(ok, 0); gl.flush();
    const ask = () => { if (gl.isContextLost() || ++n > 120 || gl.getSyncParameter(f, gl.SYNC_STATUS) === gl.SIGNALED) { gl.deleteSync(f); ok(); } else setTimeout(ask, 8); };
    setTimeout(ask, 0);
  });
  const one = (o, to) => {
    const g = o.geometry, range = { ...g.drawRange }, { mask } = o.layers, { frustumCulled, count } = o, hid = [];
    for (let p = o; p; p = p.parent) if (!p.visible) { hid.push(p); p.visible = true; }
    o.layers.enable(ONLY); o.frustumCulled = false; if (o.isInstancedMesh) o.count = 1; if (!Array.isArray(o.material)) g.setDrawRange(0, 3); // 有一个三角形就够了，几何照样整份送进去
    const auto = scene.matrixWorldAutoUpdate; scene.matrixWorldAutoUpdate = false;
    try { for (const t of to) { renderer.setRenderTarget(t); renderer.render(scene, eye); } }
    finally { renderer.setRenderTarget(null); scene.matrixWorldAutoUpdate = auto; for (const p of hid) p.visible = false; o.layers.mask = mask; o.frustumCulled = frustumCulled; if (o.isInstancedMesh) o.count = count; g.setDrawRange(range.start, range.count); }
  };
  const like = (o) => target(1, 1, o);
  return {
    // samples：真画面抗锯齿几倍。first：先暖哪几样，越早要用的越靠前。front：不进倒影的，少画一张。apart：单独画到别的图上的 [东西, 那张图的格式]。extra：还没进场景的 [几何, 材质]。skip：这一款用不上的
    // idle：等到没人动了再往下，返回 false 就不做了。last：最后再做的一件小事
    async run({ samples, first = [], front = [], apart = [], extra = [], skip = [], idle, last }) {
      const me = ++turn, seen = new Set(), list = [], spare = new THREE.Group(), both = [like({ depthBuffer: true, samples, resolveDepthBuffer: false, resolveStencilBuffer: false }), like({ depthBuffer: true })], all = [...both]; // 真画面一张，倒影一张
      const walk = (o, to) => {
        if (skip.includes(o)) return; if (front.includes(o)) to = [both[0]]; const own = apart.find(([x]) => x === o); if (own) all.push(...(to = [like(own[1])]));
        if ((o.isMesh || o.isLine || o.isPoints) && o.geometry.attributes.position) { const key = o.geometry.id + ":" + [o.material].flat().map((m) => m.id); if (!seen.has(key)) { seen.add(key); list.push([o, to]); } }
        for (const c of o.children) walk(c, to);
      };
      for (const [g, m] of extra) spare.add(new THREE.Mesh(g, m));
      for (const o of [...first, scene, spare]) walk(o, both);
      try {
        for (const [o, to] of list) {
          if (!await idle() || me !== turn) return;
          if (!o.parent) continue;
          if (o.parent === spare) scene.add(spare);
          try { one(o, to); } finally { spare.removeFromParent(); }
          await settled();
        }
        if (await idle() && me === turn) last?.();
      } finally { for (const t of all) t.dispose(); }
    },
  };
}
