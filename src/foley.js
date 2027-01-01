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
  if (wav.byteLength < 44 || header.getUint32(0) !== 0x52494646 || header.getUint32(4, true) !== wav.byteLength - 8 ||
      header.getUint32(8) !== 0x57415645 || header.getUint32(12) !== 0x666d7420 || header.getUint32(16, true) !== 16 ||
      header.getUint16(20, true) !== 1 || header.getUint16(22, true) !== 1 ||
      header.getUint32(24, true) !== SR || header.getUint32(28, true) !== SR*2 ||
      header.getUint16(32, true) !== 2 || header.getUint16(34, true) !== 16 ||
      header.getUint32(36) !== 0x64617461 || header.getUint32(40, true) !== wav.byteLength - 44) throw Error("foley.wav 格式不符");
  const pcm = new Int16Array(wav, 44), clips = {};
  let start = 0;
  for (const [name, ms] of Object.entries(lengths)) {
    const end = start + ms * SR / 1000;
    clips[name] = pcm.subarray(start, end);
    if (!clips[name].some(Boolean)) throw Error("foley.wav 片段空白");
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

// 烟灰缸的摩擦和落稳共用配平，分界两边均收至零。落稳部分由位置动画的完成帧单独播放。
export const DISH_LAND = 850;
function glide(material, speed, ms = DISH_LAND, contact = DISH_LAND) {
  return ({layer,ring,random}) => {
    layer("rub", 0, 0.22, speed, 60*random(), ms, u => ease(u*10)*(1-u)**1.6);
    const surface = {glass:"stone", china:"ceramic", brass:"patina", hinge:"drag", flick:"insert"}[material];
    layer(surface, 0, .63, speed*(.84+random()*.08), 0, ms, u => ease(u*7)*(1-u)**.8);
    // 保留瓷底的低频，补一小段中频摩擦，在小扬声器上也能听见滑动。
    if (material === "china") layer("drag", 90, .36, .6, 95, 260, pulse);
    layer(material, contact, material === "china" ? .36 : .22, .95+random()*.06);
    ring(contact+9, 320, .035, 9);
  };
}

// 轻触缸底后只留第一下摩擦，迅速收住。
function stub(material, surface) {
  return [2, 295, .020, .095, ({layer,random}) => {
    layer(material, 0, .078, .88, 0, 106, u => ease(9*u)*(1-u));
    layer(surface, 8, .073, .95, 62+random()*24, 206, u => pulse(u)*(1-u));
    layer("rub", 6, .21, .53, 190+random()*145, 270, u => ease(6*u)*(1-u)**1.7);
  }];
}

// 份数、时长、短时均方根上限、峰值上限、分层方法
export const FOLEY = {
  tape: [2, 1190, .080, .39, ({layer}, i) => {
    layer("strip", 0, .92, .92, i*18, 1150, u => .18+.82*pulse(u)**2);
    layer("stock", i ? 333 : 316, .49, .73, 0, 515, pulse);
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
  // 抽出时只有中段贴着纸面，离开盒口前就淡出。
  slide: [3, 360, .023, .109, ({layer,random}) => {
    layer("stock", 45, .36, .65, 24+random()*64, 305, u => pulse(u)**1.6);
    layer("rub", 56, .13, .72, 160+random()*240, 278, pulse);
  }],
  slideIn: [2, 398, .056, .28, ({layer,random}) => {
    layer("insert", 0, .66, 1.04, 90+random()*120, 300, pulse);
    layer("flick", 262, .22, .73);
  }],
  put: [3, 235, .050, .28, ({layer,ring}, i) => {
    layer("base", 0, .5, .85, i*1.5);
    layer("tick", [20,13,24][i], .3, .78);
    ring(16, 265, .19, 13);
  }],
  pick: [2, 272, .046, .26, ({layer,random}) => {
    layer("flick", 0, .14, .89);
    layer("crease", 0, .42, 1.06, random()*30);
    layer("rub", 22, .32, .8, random()*620, 230, pulse);
  }],
  // 铰链先脱扣，撞停的那一帧才响盖子。裁掉原素材开头的空白。
  zipLift: [3, 135, .062, .36, ({layer,ring}, i) => {
    layer("hinge", 0, .77, 1.04, [28,27,29][i]);
    layer("spring", [6,4,7][i], .29, 1.02, 39);
    layer("tooth", 9, .12, .97, 15);
    ring(5, 1720, .083, 6);
    ring(6, 3940, .069, 4);
  }],
  zipStop: [3, 418, .092, .46, ({layer,ring,random}, i) => {
    layer("open", 0, .54, 1, 10);
    layer("knock", 0, .11, 1, 7);
    layer("chime"+i, 3, .61);
    // 薄金属盖有两个接近的共振频率。高次泛音先消退，留下轻微拍频。
    const pitch = 1 + (random()-.5)*.008;
    ring(4, 2420*pitch, .135, 65);
    ring(5, 2433*pitch, .062, 51);
    ring(3, 3025*pitch, .094, 43);
    ring(4, 4230*pitch, .105, 26);
    ring(3, 5560*pitch, .066, 10);
  }],
  zipShut: [3, 220, .071, .45, ({layer,ring}, i) => {
    layer("close", 0, .52, 1, [11,10,12][i]);
    layer("spring", [7.25,8.5,10][i], .32, 1, 40);
    layer("hinge", 9, .29, 1.02, 28, 27);
    layer("knock", 0, .31, .92, 6);
    // 合盖后被机身压住，金属声收得比开盖快。
    ring(5, 760, .192, 12);
    ring(6, 1370, .139, 12);
    ring(4, 2270, .17, 16);
    ring(3, 3780, .133, 9);
    ring(10, 3150, .078, 8);
  }],
  // Lucy · 解扣和撞限位分开发声。保留黄铜碰撞的起音，腔体的几个共振各自消退。
  clingLift: [3, 86, .029, .22, ({layer,ring}, i) => {
    layer("clasp",0,.38,1.17+i*.025,35,43);
    layer("hinge",2,.25,1.06,28+i,48);
    layer("tick",5,.24,.94,7,39);
    ring(4,1860,.033,6);
  }],
  cling: [3, 708, .074, .41, ({layer,ring,random}, i) => {
    layer("brass",0,.46,1.15+i*.018,29,146);
    layer("knock",0,.23,1.11,7+i,47);
    layer("open",1.6,.29,1.04,10,89);
    layer("tick",4,.19,1.20,8,37);
    const pitch = 1+(random()-.5)*.005;
    ring(1.3,1038*pitch,.078,11);
    ring(2.2,1873*pitch,.094,37);
    ring(2.9,2774*pitch,.167,116);
    ring(2.1,3428*pitch,.080,61);
    ring(1.2,4430*pitch,.105,36);
    ring(1.7,5760*pitch,.084,14);
  }],
  clingShut: [3, 161, .055, .34, ({layer,ring}, i) => {
    layer("close",0,.51,.91+i*.018,7,104);
    layer("clasp",1,.33,1.12,36,52);
    layer("knock",2,.44,.88,10-i,63);
    layer("hinge",4,.19,1.13,34,51);
    ring(2,710,.155,13);
    ring(4,1524,.126,16);
    ring(3,2774,.094,11);
    ring(1,4210,.067,5);
  }],
  // Crown 的小齿扇、单向离合和压回灯芯座的金属帽。各由机芯的实际行程触发。
  crownPress: [2, 92, .019, .098, ({layer}, i) => {
    layer("spring",1,.17,.95+i*.05,4,78,u=>pulse(u)*(1-u));
    layer("hinge",3,.29,.82+i*.03,19,85,pulse);
    layer("tooth",38,.13,.79,10,26);
  }],
  crownStrike: [3, 113, .046, .235, ({layer,ring,random}, i) => {
    layer(i===1?"wheel2":"wheel",0,.58,1.17+i*.025,51+i*7,62,pulse);
    layer("scrape",0,.32,1.07,105+random()*48,56,u=>ease(8*u)*(1-u));
    for(let j=0;j<5;j++)layer("tooth",5+j*8-j*j*.38,.075+.02*j,1.09,10,16);
    layer("insert",34,.27,1.16,20,63,u=>ease(u*14)*(1-u)**1.7);
    layer("knock",35,.23,.93,9,62);
    ring(36,1682,.088,11); ring(35,3340,.058,7);
  }],
  crownCatch: [2, 228, .021, .102, ({air,layer}, i) => {
    air(775,.24,u=>ease(u*11)*(1-u)**3);
    layer("breath",0,.29,.82+i*.04,85,221,u=>pulse(u)*(1-u)**2);
  }],
  crownReturn: [3, 121, .036, .174, ({layer,ring}, i) => {
    layer("clasp",0,.31,1.06+i*.021,29,48);
    layer("knock",0,.48,.78,7,61);
    layer("spring",3,.2,.86,10+i*2,70,u=>(1-u)**2);
    ring(1,846,.082,13); ring(2,2316,.057,9);
  }],
  // 先听到短短一截滚花擦过指腹。只有行程足够才触发火石和进气。
  roll: [4, 112, .033, .19, ({layer,random}, i) => {
    layer(i%2 ? "wheel" : "wheel2",0,.74,1.02,8+i*3,96,pulse);
    layer("scrape",3,.32,1.04,47,90,pulse);
    for (let j=0; j<8; j++) layer("tooth",j*(12-j*.48)+random(),.048+.007*j,1.14,10,17);
  }],
  stone: [3, 81, .041, .24, ({layer,ring}, i) => {
    layer("wheel",0,.61,1+i*.035,148,53);
    layer("scrape",0,.29,1.13,169+i,49,u => (1-u)**1.5);
    layer("tooth",2,.19,1,11,27);
    ring(2,3570,.051,4);
  }],
  gas: [3, 182, .024, .12, ({air,layer}, i) => {
    air(1280,.31,u => ease(u*16)*Math.exp(-u*3.6)*(1-u));
    layer("breath",2,.34,.9+i*.035,98,164,u => pulse(u)*(1-u)**2);
  }],
  zipGlide: [2, 730, .057, .30, glide("hinge", .86, 620, 575)],
  packGlide: [2, 730, .051, .28, glide("flick", .71, 620, 575)],
  dish_glass: [2, 1040, .049, .25, glide("glass", .79)],
  dish_brass: [2, 1110, .048, .25, glide("brass", .74)],
  dish_china: [2, 1040, .049, .25, glide("china", .68)],
  // 空铁皮桶拖过来放稳：桶底闷响一声，薄铁皮跟着轻轻一颤，吊环再碰一下。
  dish_tin: [2, 1120, .044, .22, ({layer,ring,random}) => {
    layer("rub", 0, .22, .70, 60*random(), DISH_LAND, u => ease(u*10)*(1-u)**1.6);
    layer("patina", 0, .50, .42+random()*.04, 0, 615, u => ease(u*7)*(1-u)**.8);
    layer("drag", 60, .10, .46, 0, 620, u => pulse(u)*(1-u));
    layer("base", DISH_LAND, .30, .88);
    ring(DISH_LAND+7, 236, .105, 24);
    ring(DISH_LAND+8, 497, .046, 19);
    ring(DISH_LAND+9, 912, .017, 14);
    layer("hinge", DISH_LAND+67+random()*14, .040, .66, 28, 70, u => (1-u)**1.5);
    ring(DISH_LAND+73, 1480, .009, 15);
  }],
  flint: [4, 230, .061, .30, ({layer,ring,random}, i) => {
    layer(i%2 ? "wheel" : "wheel2", 0, .69, i%2 ? 1.06 : 1.19, i%2 ? 12 : 40);
    layer("scrape", 0, .24, 1.05, 75, 147, pulse);
    for (let j=0; j<7; j++) layer("tooth", 15*j-j*j*.6+random()*2, .09+j*.012, .96+random()*.12, 13);
    ring(i%2 ? 135 : 139, 3290, .068, 6);
  }],
  whoomp: [3, 350, .063, .3, ({air,layer}) => {
    air(790, .48, u => ease(u*13)*Math.exp(-u*3.4)*(1-u));
    layer("breath", 2, .28, .93, 80, 335, u => pulse(u)*(1-u)**2);
    layer("coal", 6, .054, .73);
  }],
  snuff: [2, 165, .035, .17, ({air}) => air(890, .43, u => pulse(u)*(1-u)**2)],
  // 点着烟头时只留一小股气流，吸气和静置时都不播放火星声。
  catchFire: [3, 1040, .028, .15, ({air}) => air(1530, .072, u => pulse(u)**1.5)],
  // 弹指只响一下，截取接触瞬间，纸面摩擦随即淡出。
  tap: [3, 65, .021, .145, ({layer,random}) => {
    layer("flick", 0, .34, .67+random()*.06, 15, 60, u => (1-u)**1.4);
    layer("knock", 2, .22, 1.08, 0, 45, u => (1-u)**1.5);
    layer("rub", 2, .13, .56, 170+random()*140, 56, u => ease(6*u)*(1-u)**2);
  }],
  ash: [3, 280, .022, .11, ({layer,random}) => {
    for (let i=0; i<7; i++) layer("dust", i*24+random()*14, .32*(1-i/7), .8+random()*.28);
  }],
  stub_glass: stub("glass", "stone"),
  // 烟头按进酒里：先是火碰到酒的一声哧，几粒水泡炸开，再闷闷地收掉
  stub_wine: [3, 430, .024, .11, ({air, ring, random}) => {
    air(3100 + random()*400, .30, u => ease(u*45) * Math.exp(-9*u) * (1-u));
    air(1250, .22, u => ease(u*12) * Math.exp(-5*u) * (1-u)**2);
    for (let t = 22; t < 260; t += 16 + random()*34) ring(t, 720 + random()*1500, .05*Math.exp(-t/120)*(.5+random()), 2.4);
  }],
  // 夫人的爪子：刀带起一阵风，碰到烟的那一下是长钢刃的一声「铮」，尾音细细地散掉。不刺耳
  claw: [2, 960, .026, .15, ({air, ring, random}) => {
    air(2100, .34, u => u < .13 ? ease(u/.13)**2 * (1 - ease((u-.09)/.04)*.6) : .4*Math.exp(-26*(u-.13)));
    const hz = 2380 + random()*160;
    for (const [k, g, d] of [[1, .050, 92], [1.006, .034, 84], [1.52, .040, 70], [2.31, .026, 52], [3.17, .014, 34], [.41, .018, 40]]) ring(88, hz*k, g, d);
  }],
  stub_brass: stub("brass", "patina"),
  stub_china: stub("china", "ceramic"),
  // 烟头压在铁皮上，只有很轻的一声闷响，剩下是灰和纸在铁面上蹭。
  stub_tin: [2, 295, .020, .095, ({layer,ring,random}) => {
    layer("knock", 0, .070, .94, 5, 60, u => (1-u)**1.3);
    ring(3, 430+random()*24, .014, 13);
    ring(4, 905, .005, 9);
    layer("patina", 8, .062, .90, 52+random()*24, 190, u => pulse(u)*(1-u));
    layer("rub", 6, .21, .53, 190+random()*145, 270, u => ease(6*u)*(1-u)**1.7);
  }],
  // 隔着棉芯把小珠捏破：短短一声闷的「啪」，跟着一点汁水渗开。不尖，也不响。
  bead: [3, 150, .028, .16, ({layer,ring,random}) => {
    layer("pop", 0, .25, .68+random()*.08, 6, 52, u => (1-u)**1.7);
    layer("knock", 1, .34, 1.30+random()*.10, 4, 46, u => (1-u)**1.8);
    ring(3, 930+random()*130, .052, 5);
    ring(4, 410, .080, 8);
    layer("crush", 24, .070, .58, 150+random()*130, 110, u => pulse(u)*(1-u));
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
