import { DISH_LAND, FOLEY, SR, cook, split } from "./foley.js";
import worker from "worker:./foley.worker.js";
import { decoded, url } from "./store.js";

const waves = new Map(), last = new Map(), playing = new Set();
let host = () => null, calm = false, clips, context, buffers, starts, pending, retryAt = 0;
export function link(fn, reduced = false) { host = fn; calm = reduced; }

// 缺少拟音时照常入场，网络恢复或下一次动作再试。载入期间的旧声音不排队。
export function warm() {
  if (clips) return Promise.resolve(true);
  return pending ||= decoded(url("assets/foley.wav"), wav => {
    clips = split(wav);
    return wav;
  }).then(wav => {
    prepare(wav);
    return true;
  }).catch(() => {
    retryAt = performance.now()+15000;
    return false;
  }).finally(() => { pending = null; });
}
addEventListener("online", () => { if (retryAt && !clips) warm(); });
function ready() {
  const h = host();
  if (!h || clips) return h;
  if (!pending && performance.now() >= retryAt) warm();
  return null;
}

// 后台线程未就绪或设备不允许 Blob Worker 时，第一声按需现算。
function prepare(wav) {
  let src, w;
  try {
    src = URL.createObjectURL(new Blob([worker], { type: "text/javascript" }));
    w = new Worker(src);
    w.onmessage = ({data:[key,wave]}) => {
      if (!waves.has(key)) waves.set(key,wave);
    };
    w.onerror = e => { e.preventDefault(); w.terminate(); };
    w.postMessage(wav);
  } catch {
    w?.terminate();
  } finally {
    if (src) URL.revokeObjectURL(src);
  }
}

// 合盖阻尼只作用于这只空腔的尾响。其他并发拟音不受影响。
let resonator;
function damp() {
  if (!resonator) return;
  const { source, gain } = resonator;
  resonator = null;
  if (!playing.has(source)) return;
  const t = source.context.currentTime;
  gain.gain.setTargetAtTime(0,t,.008);
  source.stop(t+.045);
}

export function silence() {
  resonator = null;
  for (const source of playing) { source.disconnect(); source.stop(); }
  playing.clear();
  starts?.clear();
}

function buffer(ctx, key, land = false) {
  if (ctx !== context) {
    context = ctx;
    buffers = new Map();
    starts = new Map();
  }
  const id = land ? key+":land" : key;
  if (!buffers.has(id)) {
    if (!waves.has(key)) waves.set(key,cook(key,clips));
    let wave = waves.get(key);
    if (key.startsWith("dish_")) {
      const cut = DISH_LAND*SR/1000;
      wave = land ? wave.subarray(cut) : wave.subarray(0,cut);
    }
    const b = ctx.createBuffer(1,wave.length,SR);
    b.copyToChannel(wave,0);
    buffers.set(id,b);
  }
  return buffers.get(id);
}

const metalSounds = new Set(["zipLift", "zipStop", "zipShut", "flint", "clingLift", "cling", "clingShut", "roll", "stone", "crownPress", "crownStrike", "crownReturn"]);
const vary = amount => 1+(Math.random()*2-1)*amount;
// 减少动态效果时从动作主体截取约 110ms，加淡入淡出，不改变音高。落稳和撞停保留原尾音。
const shortAt = {
  tape:.53, film:.075, foil:.32, slide:.13, slideIn:.09, zipGlide:.18, packGlide:.16, catchFire:.42,
  dish_tin:.16, dish_glass:.09, dish_china:.17, dish_brass:.2,
};
function play(name, vol = 1, pan = 0, land = false) {
  const h = ready();
  if (!h || vol <= 0) return;
  const {ctx} = h, t = ctx.currentTime;
  const out = metalSounds.has(name) ? h.metal : h.out;
  // 同一帧的重复碰撞仅响一次。不同材料和动作仍然可以重叠。
  const event = land ? name+":land" : name;
  if (ctx === context && t-(starts.get(event) ?? -1) < .035) return;
  let i = last.get(name) ?? 0;
  if (!land) {
    const [count] = FOLEY[name];
    i = Math.floor(Math.random()*count);
    if (i === last.get(name)) i = (i+1)%count;
    last.set(name,i);
  }
  const source = ctx.createBufferSource(), gain = ctx.createGain();
  source.buffer = buffer(ctx,name+i,land);
  starts.set(event,t);
  source.playbackRate.value = land ? 1 : vary(name === "zipStop" || name === "cling" ? .006 : .018);
  const level = land ? vol : vol*vary(.05);
  gain.gain.value = level;
  source.connect(gain);
  const panner = ctx.createStereoPanner?.();
  if (panner) {
    panner.pan.value = pan;
    gain.connect(panner).connect(out);
  } else gain.connect(out);
  if (name === "cling") { damp(); resonator = { source, gain }; }
  source.onended = () => {
    if (resonator?.source === source) resonator = null;
    playing.delete(source); gain.disconnect(); panner?.disconnect();
  };
  const offset = calm && !land && shortAt[name];
  if (offset) {
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(level,t+.008);
    gain.gain.setValueAtTime(level,t+.084);
    gain.gain.linearRampToValueAtTime(0,t+.11);
    source.start(t,offset);
    source.stop(t+.11);
  } else source.start(t);
  playing.add(source);
}

const LOOP = {
  flame: { key:"flame", vol:.23, lo:520, hi:1150 },
  in: { key:"inhale", vol:.34, lo:1150, hi:2750 },
  out: { key:"exhale", vol:.36, lo:720, hi:2150 },
};
const silent = { set() {}, stop() {}, dead:true };
export function loop(kind) {
  const h = ready();
  if (!h) return silent;
  const {ctx,out} = h, c = LOOP[kind];
  let stopped = false, level = 0, bright = 0, driftAt = ctx.currentTime+2.5;
  const source = ctx.createBufferSource();
  source.buffer = buffer(ctx,c.key);
  source.loop = true;
  const rate = vary(.028);
  source.playbackRate.value = rate;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.value = -3;
  filter.frequency.value = c.lo;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  source.connect(filter).connect(gain).connect(out);
  source.onended = () => { playing.delete(source); filter.disconnect(); gain.disconnect(); };
  source.start(0,Math.random()*source.buffer.duration);
  playing.add(source);
  return {
    get dead() { return stopped || !playing.has(source) || host()?.ctx !== ctx; },
    set(v,tone = v) {
      if (stopped || !playing.has(source)) return;
      // 长时间燃烧时，火声相对于 4.6 秒底片缓缓漂移。短促点火与呼吸保持原速。
      const t = ctx.currentTime;
      if (kind === "flame" && t >= driftAt) {
        source.playbackRate.setTargetAtTime(rate*(1+.012*Math.sin(t*1.27)+.007*Math.sin(t*2.17)),t,.34);
        driftAt = t+.45;
      }
      v = Math.min(1,Math.max(0,v));
      tone = Math.min(1,Math.max(0,tone));
      if (Math.abs(v-level)+Math.abs(tone-bright)<.01 && v !== 0) return;
      level = v;
      bright = tone;
      gain.gain.setTargetAtTime(v*c.vol,ctx.currentTime,.08);
      filter.frequency.setTargetAtTime(c.lo+(c.hi-c.lo)*tone,ctx.currentTime,.12);
    },
    stop() {
      if (stopped || !playing.has(source)) return;
      stopped = true;
      if (ctx.state === "closed") return;
      gain.gain.setTargetAtTime(0,ctx.currentTime,.045);
      source.stop(ctx.currentTime+.36);
    }
  };
}

const impact = (v, full) => Math.min(1,Math.max(0,v/full))**.8;
export const sfx = {
  tape: () => play("tape"),
  leafOpen: () => play("film",.47,-.08),
  cardLift: () => play("slideIn",.68,.08),
  cardTurn: () => play("slide",.56,.12),
  cardSet: () => play("put",.22,.19),
  holderSet: () => play("put",.24,-.03),
  film: () => play("film",1,Math.random()*.32-.16),
  foil: () => play("foil"),
  lidLift: () => play("lidLift"),
  lidStop: v => play("lidStop",impact(v,2.4)),
  lidShut: v => play("lidShut",impact(v,6)),
  slide: () => play("slide"),
  slideIn: () => play("slideIn"),
  put: () => play("put"),
  pick: () => play("pick"),
  zipLift: () => play("zipLift"),
  zipStop: v => play("zipStop",impact(v,6)),
  zipShut: v => play("zipShut",impact(v,5.5)),
  zipGlide: () => play("zipGlide",1,.18),
  packGlide: () => play("packGlide",1,-.18),
  flint: () => play("flint"),
  clingLift: () => play("clingLift"),
  cling: v => play("cling",impact(v,6)),
  clingShut: v => play("clingShut",impact(v,5.5)),
  damp,
  roll: () => play("roll"),
  stone: () => play("stone"),
  crownPress: () => play("crownPress",.85,-.06),
  crownStrike: () => play("crownStrike",.90,.06),
  crownCatch: () => play("crownCatch",.83,.12),
  crownReturn: v => play("crownReturn",.9*impact(v,1),.08),
  gas: () => play("gas"),
  whoomp: () => play("whoomp"),
  snuff: () => play("snuff"),
  catchFire: () => play("catchFire"),
  tap: () => play("tap"),
  ash: () => play("ash",1,-.25),
  stub: dish => play("stub_"+dish,1,-.24),
  dish: dish => play("dish_"+dish,1,-.24),
  dishLand: dish => play("dish_"+dish,1,-.24,true),
  bead: () => play("bead"),
};
