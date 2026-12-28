// 拟音底片是单声道 PCM16。按顺序标记每段长度（毫秒），片段已经滤波、修过尖峰和边缘。
export const SR = 16000;
const lengths = {
  hinge: 137,
  open: 359,
  close: 203,
  spring: 92,
  scrape: 335,
  tooth: 82,
  clasp: 107,
  flap: 275,
  crease: 320,
  tick: 100,
  flick: 100,
  rip: 435,
  strip: 1101,
  wrap: 740,
  fold: 840,
  crush: 530,
  rub: 970,
  drag: 290,
  glass: 165,
  china: 159,
  base: 150,
  knock: 80,
  inlet: 610,
  outlet: 830,
  coal: 62,
  pop: 64,
  dust: 80,
  stone: 353,
  ceramic: 450,
  stock: 372,
  insert: 680,
  wheel: 231,
  wheel2: 305,
  breath: 740,
  brass: 230,
  patina: 258,
  // 沿用原版开盖叮声的三份余响，和铰链、撞停分开控制。
  chime0: 243,
  chime1: 243,
  chime2: 243,
};

export function split(wav) {
  const header = new DataView(wav);
  // assets/foley.wav 是固定格式的 44 字节头 WAV，避免手机解码时重采样影响剪辑点。
  if (header.getUint16(20, true) !== 1 || header.getUint16(22, true) !== 1 ||
      header.getUint32(24, true) !== SR || header.getUint16(34, true) !== 16 ||
      header.getUint32(36) !== 0x64617461) throw Error("foley.wav 格式不符");
  const pcm = new Int16Array(wav, 44), clips = {};
  let start = 0;
  for (const [name, ms] of Object.entries(lengths)) {
    const end = start + ms * SR / 1000;
    clips[name] = pcm.subarray(start, end);
    start = end;
  }
  if (start !== pcm.length) throw Error("foley.wav 长度不符");
  return clips;
}

// 从同一块材料上取不同位置、力度、速度。时间单位统一为毫秒。
const samples = ms => Math.round(ms * SR / 1000);
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x*x*(3-2*x);
const pulse = u => Math.sin(Math.PI*u);
const read = (x, pos) => {
  const i = Math.floor(pos);
  return (x[i] + (x[i+1] - x[i]) * (pos-i)) / 32768;
};

function studio(clips, ms, random) {
  const out = new Float32Array(samples(ms));
  function layer(key, at, gain, speed = 1, offset = 0, duration = ms, shape = null) {
    const x = clips[key], start = samples(at), from = samples(offset);
    const span = Math.min(samples(duration), Math.floor((x.length-from-1)/speed));
    const n = Math.min(out.length-start, span);
    for (let i=0; i<n; i++) {
      const fade = ease(i/32) * ease((n-1-i)/120);
      out[start+i] += read(x, from+i*speed) * gain * fade * (shape ? shape(i/span) : 1);
    }
  }
  // 被手掌、纸板或桌面阻尼的短共振。先起振，避免起音就是最大值。
  function ring(at, hz, gain, decay) {
    const start = samples(at), n = Math.min(out.length-start, samples(decay*6));
    const w = 2*Math.PI*hz/SR;
    for (let i=0; i<n; i++) out[start+i] += gain*ease(i/36)*Math.sin(i*w)*Math.exp(-i/samples(decay));
  }
  // 气流有低频的主体和一层较细的摩擦声，随火苗和呼吸的强弱变化。
  function air(hz, gain, envelope) {
    let bass = 0, top = 0;
    const k = 1-Math.exp(-2*Math.PI*hz/SR);
    for (let i=0; i<out.length; i++) {
      const x = random()*2-1;
      top += (x-top)*k;
      bass += (top-bass)*0.065;
      out[i] += (top-bass)*gain*envelope(i/out.length);
    }
  }
  return { out, layer, ring, air, random };
}

// 先按最响的 50 毫秒配平，再限制瞬时峰值。避免仅按峰值归一让持续声显得过响。
function master(x, rms, peak) {
  let sum=0, max=0, top=0;
  const window = samples(50);
  for (let i=0; i<x.length; i++) {
    sum += x[i]*x[i];
    if (i>=window) sum -= x[i-window]*x[i-window];
    max = Math.max(max, sum);
    top = Math.max(top, Math.abs(x[i]));
  }
  if (!top) throw Error("空白音效");
  const gain = Math.min(rms/Math.sqrt(max/window), peak/top);
  for (let i=0; i<x.length; i++) x[i] *= gain;
  return x;
}

function glide(material, ms, speed) {
  return ({layer,ring,random}) => {
    layer("rub", 0, 0.22, speed, 60*random(), ms, u => ease(u*10)*(1-u)**1.6);
    const surface = {glass:"stone", china:"ceramic", brass:"patina", hinge:"drag", flick:"insert"}[material];
    layer(surface, 0, .63, speed*(.84+random()*.08), 0, ms, u => ease(u*7)*(1-u)**.8);
    layer(material, ms-45, 0.22, 0.95+random()*0.06);
    ring(ms-36, 320, 0.035, 9);
  };
}

function stub(material) {
  return ({layer,random}) => {
    layer(material, 0, 0.15, 0.92);
    layer({glass:"stone", china:"ceramic", brass:"patina"}[material], 5, .15, .78, 0, 500, u => Math.abs(Math.cos(14*u))*(1-u));
    layer("crush", 0, 0.11, 0.86, 0, 610, u => (1-u)**1.6);
    // 620 毫秒内左右碾动，转向时摩擦减弱。
    layer("rub", 0, 0.15, 0.76, random()*340, 620,
      u => Math.abs(Math.cos(17*u))*(1-u)**0.7);
    layer("stock", 0, .16, .65, 0, 555, u => Math.abs(Math.cos(15*u))*(1-u));
    for (let i=0; i<5; i++) layer("coal", 12+i*74+random()*36, 0.044*(1-i/5), 0.69+random()*0.3);
  };
}

// 份数、时长、短时均方根上限、峰值上限、分层方法
export const FOLEY = {
  tape: [2, 1190, .080, .39, ({layer,random}) => {
    layer("strip", 0, .92, .92, 0, 1150, u => .18+.82*pulse(u)**2);
    layer("stock", 300+random()*35, .49, .73, 0, 515, pulse);
    layer("tick", 1086, .27, .94);
  }],
  film: [3, 895, .058, .32, ({layer,random}, i) => {
    layer(["wrap","fold","crush"][i], 0, .7, .94+random()*.06, 0, 880, u => ease(u*12)*(1-u)**.55);
    layer("strip", 170, .28, .89, random()*390, 685, pulse);
  }],
  foil: [2, 690, .077, .38, ({layer,random}) => {
    layer("rip", 0, .37, .88+random()*.09);
    layer("fold", 80, .72, 1, 170+random()*90, 555, pulse);
  }],
  lidLift: [3, 285, .053, .27, ({layer,random}) => {
    layer("flap", 0, .8, 1+random()*.07);
    layer("tick", 8, .19, .8);
    layer("rub", 26, .23, .83, random()*480, 220, pulse);
  }],
  lidStop: [2, 145, .030, .17, ({layer,ring,random}) => {
    layer("flick", 0, .42, .75+random()*.09);
    ring(14, 510, .15, 6);
  }],
  lidShut: [3, 220, .061, .32, ({layer,ring,random}) => {
    layer("clasp", 0, .7, .92);
    layer("flap", 5, .23, 1, 150+random()*35);
    ring(9, 355+random()*40, .22, 8);
    ring(12, 730, .1, 5);
  }],
  slide: [3, 430, .057, .29, ({layer,random}) => {
    layer("rub", 0, .19, .85, random()*510, 420, u => pulse(u)**1.4);
    layer("stock", 0, .82, .875, 0, 420, pulse);
  }],
  slideIn: [2, 398, .056, .28, ({layer,random}) => {
    layer("insert", 0, .66, 1.04, 90+random()*120, 300, pulse);
    layer("flick", 262, .22, .73);
  }],
  put: [3, 235, .050, .28, ({layer,ring,random}) => {
    layer("base", 0, .5, .85);
    layer("tick", 12+random()*12, .3, .78);
    ring(16, 265, .19, 13);
  }],
  pick: [2, 272, .046, .26, ({layer,random}) => {
    layer("flick", 0, .14, .89);
    layer("crease", 0, .42, 1.06, random()*30);
    layer("rub", 22, .32, .8, random()*620, 230, pulse);
  }],
  zipLift: [3, 163, .065, .36, ({layer,random}) => {
    layer("hinge", 0, .85);
    layer("scrape", 0, .14, 1.04, 85, 125, pulse);
    layer("spring", 12+random()*12, .22, .85);
  }],
  zipStop: [3, 418, .083, .46, ({layer,random}, i) => {
    layer("open", 0, .48, .96);
    layer("knock", 4+random()*5, .21, .94);
    layer("chime"+i, 15, .67);
  }],
  zipShut: [3, 270, .078, .46, ({layer,ring,random}) => {
    layer("close", 0, .7, .94);
    layer("spring", 6+random()*7, .37);
    layer("knock", 5, .38, .81);
    ring(14, 635, .27, 13);
    ring(15, 1030, .09, 8);
  }],
  zipGlide: [2, 730, .057, .30, glide("hinge", 620, .86)],
  packGlide: [2, 730, .051, .28, glide("flick", 620, .71)],
  dish_glass: [2, 1040, .049, .25, glide("glass", 900, .79)],
  dish_brass: [2, 1110, .048, .25, glide("brass", 900, .74)],
  dish_china: [2, 1040, .049, .25, glide("china", 900, .68)],
  flint: [4, 230, .069, .33, ({layer,random}, i) => {
    layer(i%2 ? "wheel" : "wheel2", 0, .69, i%2 ? 1.06 : 1.19, i%2 ? 12 : 40);
    layer("scrape", 0, .31, 1.05, 75, 155, pulse);
    for (let i=0; i<6; i++) layer("tooth", i*13+random()*3, .062+i*.012, .92+random()*.16);
  }],
  whoomp: [3, 350, .063, .3, ({air,layer}) => {
    air(790, .48, u => ease(u*13)*Math.exp(-u*3.4)*(1-u));
    layer("breath", 2, .28, .93, 80, 335, u => pulse(u)*(1-u)**2);
    layer("coal", 6, .054, .73);
  }],
  snuff: [2, 165, .035, .17, ({air}) => air(890, .43, u => pulse(u)*(1-u)**2)],
  catchFire: [3, 1040, .045, .25, ({air,layer,random}) => {
    air(1530, .072, u => pulse(u)**1.5);
    for (let i=0; i<13; i++) {
      const u = (i+random())/14;
      layer(i%3 ? "coal" : "pop", 950*u, (.04+random()*.14)*pulse(u), .73+random()*.28);
    }
  }],
  tap: [3, 302, .061, .32, ({layer,ring,random}) => {
    for (const [t,v] of [[0,1],[162,.68]]) {
      layer("flick", t, .65*v, .88+random()*.12);
      ring(t+17, 395+random()*45, .21*v, 7);
    }
  }],
  ash: [3, 280, .022, .11, ({layer,random}) => {
    for (let i=0; i<7; i++) layer("dust", i*24+random()*14, .32*(1-i/7), .8+random()*.28);
  }],
  stub_glass: [2, 655, .055, .28, stub("glass")],
  stub_brass: [2, 655, .055, .28, stub("brass")],
  stub_china: [2, 655, .055, .28, stub("china")],
  ember: [9, 120, .019, .11, ({layer,random}, i) => {
    layer(["dust","coal","pop"][i%3], 0, .57, .72+random()*.26);
    if (i%2) layer("dust", 23+random()*8, .16, 1);
  }],
};

// 从气流素材的不同位置重叠取样，速度略有变化。最后 300ms 与开头等功率交叉淡化。
export const LOOPS = ["flame", "inhale", "exhale"];
function bed(clips, name, random) {
  const ms = 4900, {out,air,layer} = studio(clips, ms, random);
  if (name === "flame") {
    air(460, .58, u => .68+.13*Math.sin(89*u)+.11*Math.sin(227*u+.8)+.08*Math.sin(354*u));
    air(1160, .06, u => .64+.3*Math.sin(143*u));
  } else {
    const inhale = name === "inhale";
    const span = inhale ? 440 : 625;
    for (let t=-span/2; t<ms; t+=span/2) {
      const speed = .88+random()*.13, start = Math.max(0,-t);
      layer(inhale ? "inlet" : "outlet", t+start, .54+random()*.11, speed,
        random()*140+start*speed, span-start, u => Math.sin(Math.PI*(start+u*(span-start))/span));
    }
    if (!inhale) {
      for (let t=0; t<ms; t+=330) layer("breath", t, .33, .86+random()*.12, random()*70, 660, pulse);
    }
    air(inhale ? 1600 : 1020, .069, u => .75+.18*Math.sin(31*u));
  }
  const overlap = samples(300), loop = out.slice(overlap);
  for (let i=0; i<overlap; i++) {
    const j = loop.length-overlap+i, a = i/(overlap-1)*Math.PI/2;
    loop[j] = loop[j]*Math.cos(a)+out[i]*Math.sin(a);
  }
  return master(loop,.14,.64);
}

export const ALL = [
  ...Object.entries(FOLEY).flatMap(([name,[count]]) => Array.from({length:count}, (_,i) => name+i)),
  ...LOOPS,
];
export function cook(key, clips) {
  // 每个变体使用固定种子，方便复查峰值，后台和主线程算出来一致。
  let seed = 42;
  for (const ch of key) seed = Math.imul(seed,31)+ch.charCodeAt(0);
  const random = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  if (LOOPS.includes(key)) return bed(clips,key,random);
  const [,ms,rms,peak,make] = FOLEY[key.replace(/\d+$/, "")];
  const mix = studio(clips,ms,random);
  make(mix,Number(key.match(/\d+$/)[0]));
  return master(mix.out,rms,peak);
}
