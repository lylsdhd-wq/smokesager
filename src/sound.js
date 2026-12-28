import { FOLEY, SR, cook, split } from "./foley.js";
import worker from "worker:./foley.worker.js";
import { grab, url } from "./store.js";

const waves = new Map(), last = new Map();
let host = () => null, clips, context, buffers, starts;
export const link = fn => (host = fn);

// 和画面并行读取已缓存的拟音。后台线程未就绪时，第一声按需现算。
export async function warm() {
  const wav = await (await grab(url("assets/foley.wav"))).arrayBuffer();
  clips = split(wav);
  const src = URL.createObjectURL(new Blob([worker], { type: "text/javascript" }));
  try {
    const w = new Worker(src);
    w.onmessage = ({data:[key,wave]}) => {
      if (!waves.has(key)) waves.set(key,wave);
    };
    w.onerror = () => w.terminate();
    w.postMessage(wav);
  } catch {
    // 不允许 Blob Worker 的设备仍可走 buffer()。
  } finally {
    URL.revokeObjectURL(src);
  }
}

function buffer(ctx, key) {
  if (ctx !== context) {
    context = ctx;
    buffers = new Map();
    starts = new Map();
  }
  if (!buffers.has(key)) {
    if (!waves.has(key)) waves.set(key,cook(key,clips));
    const wave = waves.get(key), b = ctx.createBuffer(1,wave.length,SR);
    b.copyToChannel(wave,0);
    buffers.set(key,b);
  }
  return buffers.get(key);
}

const vary = amount => 1+(Math.random()*2-1)*amount;
function play(name, vol = 1, pan = 0) {
  const h = host();
  if (!h || !clips || vol <= 0) return;
  const {ctx,out} = h, t = ctx.currentTime;
  // 同一帧的重复碰撞仅响一次。不同材料和动作仍然可以重叠。
  if (ctx === context && t-(starts.get(name) ?? -1) < .035) return;
  const [count] = FOLEY[name];
  let i = Math.floor(Math.random()*count);
  if (i === last.get(name)) i = (i+1)%count;
  last.set(name,i);
  const source = ctx.createBufferSource(), gain = ctx.createGain();
  source.buffer = buffer(ctx,name+i);
  starts.set(name,t);
  source.playbackRate.value = vary(name === "ember" ? .14 : .018);
  gain.gain.value = vol*vary(.05);
  source.connect(gain);
  const panner = ctx.createStereoPanner?.();
  if (panner) {
    panner.pan.value = pan;
    gain.connect(panner).connect(out);
  } else gain.connect(out);
  source.onended = () => { gain.disconnect(); panner?.disconnect(); };
  source.start(t);
}

const LOOP = {
  flame: { key:"flame", vol:.23, lo:520, hi:1150 },
  in: { key:"inhale", vol:.34, lo:1150, hi:2750, spark:7 },
  out: { key:"exhale", vol:.36, lo:720, hi:2150 },
  ember: { spark:1.4 },
};
const silent = { set() {}, stop() {}, dead:true };
export function loop(kind) {
  const h = host();
  if (!h || !clips) return silent;
  const {ctx,out} = h, c = LOOP[kind];
  let source, filter, gain, timer, stopped = false, level = 0, bright = 0;
  if (c.key) {
    source = ctx.createBufferSource();
    source.buffer = buffer(ctx,c.key);
    source.loop = true;
    source.playbackRate.value = vary(.028);
    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = -3;
    filter.frequency.value = c.lo;
    gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(out);
    source.onended = () => { filter.disconnect(); gain.disconnect(); };
    source.start(0,Math.random()*source.buffer.duration);
  }
  // 只在当前时刻点火星，不预排到松手以后，也不在切回前台时补发。
  if (c.spark) timer = setInterval(() => {
    if (host()?.ctx !== ctx || ctx.state !== "running") return;
    if (Math.random() < .065*c.spark*level**1.5)
      play("ember", (.22+.55*Math.random())*level, Math.random()*.2-.1);
  },65);
  return {
    get dead() { return stopped || host()?.ctx !== ctx; },
    set(v,tone = v) {
      if (stopped) return;
      v = Math.min(1,Math.max(0,v));
      tone = Math.min(1,Math.max(0,tone));
      if (Math.abs(v-level)+Math.abs(tone-bright)<.01 && v !== 0) return;
      level = v;
      bright = tone;
      if (!source) return;
      gain.gain.setTargetAtTime(v*c.vol,ctx.currentTime,.08);
      filter.frequency.setTargetAtTime(c.lo+(c.hi-c.lo)*tone,ctx.currentTime,.12);
    },
    stop() {
      if (stopped) return;
      stopped = true;
      clearInterval(timer);
      if (!source || ctx.state === "closed") return;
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
  whoomp: () => play("whoomp"),
  snuff: () => play("snuff"),
  catchFire: () => play("catchFire"),
  tap: () => play("tap"),
  ash: () => play("ash",1,-.25),
  stub: dish => play("stub_"+dish,1,-.24),
  dish: dish => play("dish_"+dish,1,-.24),
};
