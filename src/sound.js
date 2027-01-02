import { SOUNDS, SR, check, decode } from "./foley.js";
import { decoded, url } from "./store.js";

const last = new Map(), next = new Map(), playing = new Set();
let host = () => null, calm = false, clips, context, buffers, starts, pending, retryAt = 0;
export function link(fn, reduced = false) { host = fn; calm = reduced; }

// 缺少拟音时照常入场，网络恢复或下一次动作再试。载入期间的旧声音不排队。
export function warm() {
  if (clips) return Promise.resolve(true);
  return pending ||= decoded(url("assets/foley.bin"), check).then(bin => {
    clips = bin;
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

// 用到哪份才解哪份，一份不到一毫秒。
function buffer(ctx, name, i) {
  if (ctx !== context) {
    context = ctx;
    buffers = new Map();
    starts = new Map();
  }
  const id = name+i;
  if (!buffers.has(id)) {
    const wave = decode(clips,SOUNDS[name][i]), b = ctx.createBuffer(1,wave.length,SR);
    b.copyToChannel(wave,0);
    buffers.set(id,b);
  }
  return buffers.get(id);
}

// 减少动态效果时动作只剩一百多毫秒，跟着手走的声音也只留到位那一刻前后约 110 毫秒，淡入淡出，不改音高。
// 一碰就完的声音本来就短，保留原样。
const brief = /^(tape|film|foil|stripPull|paper|cigTake|cigBack|catchFire)|Glide/, HALF = 55;

// 下一次轮到哪份先定好，不跟上一次重复。这样还没响就知道它第几毫秒到位。
function pick(name) {
  if (!next.has(name)) {
    const count = SOUNDS[name].length, was = last.get(name);
    next.set(name,was === undefined ? Math.floor(Math.random()*count) : (was+1+Math.floor(Math.random()*(count-1)))%count);
  }
  return next.get(name);
}
// 从起头到贴平、落定那一下隔多少毫秒。要落在某一刻的声音，就提前这么久放。
export function lead(name) {
  const at = SOUNDS[name][pick(name)][2];
  return calm && brief.test(name) ? Math.min(at,HALF) : at;
}

const vary = amount => 1+(Math.random()*2-1)*amount;
function play(name, vol = 1, pan = 0) {
  const h = ready();
  if (!h || vol <= 0) return;
  const {ctx,out} = h, t = ctx.currentTime;
  // 同一帧的重复碰撞仅响一次。不同材料和动作仍然可以重叠。
  if (ctx === context && t-(starts.get(name) ?? -1) < .035) return;
  const i = pick(name), [,,at,loud] = SOUNDS[name][i];
  next.delete(name);
  last.set(name,i);
  const source = ctx.createBufferSource(), gain = ctx.createGain();
  source.buffer = buffer(ctx,name,i);
  starts.set(name,t);
  source.playbackRate.value = vary(name === "zipStop" || name === "cling" ? .004 : .012);
  const level = loud*vol*vary(.04);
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
  if (calm && brief.test(name)) {
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(level,t+.008);
    gain.gain.setValueAtTime(level,t+.084);
    gain.gain.linearRampToValueAtTime(0,t+.11);
    source.start(t,Math.max(0,at-HALF)/1000);
    source.stop(t+.11);
  } else source.start(t);
  playing.add(source);
}

// 循环有多响也在音量表里。低通跟着火苗和气息的强弱开合。
const LOOP = {
  flame: { key:"flameLoop", lo:600, hi:1400 },
  in: { key:"inhaleLoop", lo:2600, hi:6500 },
  out: { key:"exhaleLoop", lo:900, hi:2600 },
};
const silent = { set() {}, stop() {}, dead:true };
export function loop(kind) {
  const h = ready();
  if (!h) return silent;
  const {ctx,out} = h, c = LOOP[kind], vol = SOUNDS[c.key][0][3];
  let stopped = false, level = 0, bright = 0, driftAt = ctx.currentTime+2.5;
  const source = ctx.createBufferSource();
  source.buffer = buffer(ctx,c.key,0);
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
      gain.gain.setTargetAtTime(v*vol,ctx.currentTime,.08);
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
  film: () => play("film",1,Math.random()*.32-.16),
  foil: () => play("foil"),
  lidLift: () => play("lidLift"),
  lidStop: v => play("lidStop",impact(v,2.4)),
  lidShut: v => play("lidShut",impact(v,6)),
  // 扁盒的盖子慢得多：正常翻开，快到头时约 0.24，合上碰到时约 0.89
  coverLift: () => play("coverLift"),
  coverStop: v => play("coverStop",impact(v,.24)),
  coverShut: v => play("coverShut",impact(v,.88)),
  boxDown: () => play("boxDown"),
  packDown: () => play("packDown"),
  packGlide: () => play("packGlide",1,-.18),
  pick: () => play("pick"),
  stripPull: () => play("stripPull"),
  paperLift: () => play("paperLift"),
  paperLay: () => play("paperLay"),
  paperTuck: () => play("paperTuck"),
  cigTake: () => play("cigTake"),
  cigBack: () => play("cigBack"),
  cigRest: () => play("cigRest"),
  zipLift: () => play("zipLift"),
  zipStop: v => play("zipStop",impact(v,6)),
  zipShut: v => play("zipShut",impact(v,5.5)),
  zipGlide: () => play("zipGlide",1,.18),
  flint: () => play("flint"),
  clingLift: () => play("clingLift"),
  cling: v => play("cling",impact(v,6)),
  clingShut: v => play("clingShut",impact(v,5.5)),
  damp,
  crownPress: () => play("crownPress",1,-.06),
  crownStrike: () => play("crownStrike",1,.06),
  crownCatch: () => play("crownCatch",1,.12),
  crownReturn: v => play("crownReturn",impact(v,1),.08),
  crownGlide: () => play("crownGlide",1,.18),
  roll: () => play("roll"),
  stone: () => play("stone"),
  gas: () => play("gas"),
  whoomp: () => play("whoomp"),
  snuff: () => play("snuff"),
  catchFire: () => play("catchFire"),
  ashTap: () => play("ashTap"),
  ash: () => play("ash",1,-.25),
  stub: dish => play("stub_"+dish,1,-.24),
  claw: () => play("claw",1,.10),
  dish: dish => play("dishGlide_"+dish,1,-.24),
  dishLand: dish => play("dishLand_"+dish,1,-.24),
  bead: () => play("bead"),
};
