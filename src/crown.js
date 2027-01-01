// Ronson Crown 镀银台座。截面 y 从毡垫往上量，长轴沿 X，正面在 +Z。
// 肚子沿椭圆的弧长分瓣，窄边的银珠和宽边的银珠才不会相互挤压。
import * as THREE from "three";
import { add, surface, turned, beads, tau, pi } from "./silversmith.js";

const {sin,cos,abs,sqrt,pow,sign}=Math;
const mix=THREE.MathUtils.lerp, smooth=THREE.MathUtils.smoothstep;
function oval(rx,rz) {
  const s=[0], N=512;
  for (let i=1;i<=N;i++) {
    const t=tau*(i-.5)/N;
    s.push(s[i-1]+Math.hypot(rx*cos(t),rz*sin(t))*tau/N);
  }
  return fraction => {
    const d=(fraction-Math.floor(fraction))*s[N];
    let a=0,b=N;
    while(b-a>1) { const m=(a+b)>>1; if (s[m]<d) a=m; else b=m; }
    return tau*(a+(d-s[a])/(s[b]-s[a]))/N;
  };
}
function onOval(a,rx,rz) {
  return [rx*sin(a),rz*cos(a),Math.atan2(rz*sin(a),rx*cos(a))];
}
function foot(g,m) {
  // 底边的每一个方形凹槽里铸着三粒珠。凹槽之间留出光滑的银面。
  const angle=oval(2.91,1.74), pearls=[], notches=10;
  const base=surface(280,10,(u,v,k)=>{
    const arc=u*notches, mid=abs(arc-Math.round(arc));
    const inv=1-smooth(mid,.243,.266);
    const [r,y,depth=0,ao=1]=[
      [1.93,.032,0,.38],[2.783,.032,0,.43],[2.842,.05],[2.883,.085],
      [2.89,.113],[2.89,.124,1],[2.876,.32,1],[2.87,.343],
      [2.866,.372],[2.847,.396],[2.802,.423],
    ][k];
    const [x,z,t]=onOval(angle(u),r,r*.609), cut=depth*inv;
    return [x-.104*cut*sin(t),y,z-.104*cut*cos(t),ao*(1-.84*cut)];
  });
  add(g,base,m.cast);
  for (let j=0;j<notches;j++) for (let i=-1;i<=1;i++) {
    const [x,z,a]=onOval(angle((j+i*.149)/notches),2.796,1.674);
    pearls.push([x,.226,z,.095,.098,.104,a]);
  }
  add(g,turned([
    [2.802,.413,1.715],[2.793,.444,1.708],[2.733,.51,1.67],[2.61,.568,1.57],[2.46,.617,1.49],
    [2.25,.652,1.332],[2.105,.701,1.26,.78],[2.047,.75,1.206,.6],[2.01,.857,1.182,.46],
    [2.024,.934,1.191,.34],[2.17,.965,1.277,.39],[2.109,1.135,1.239,.32],
    [2.007,1.204,1.197,.54],[2.016,1.345,1.233,.35],
  ]),m.plate);
  const neck=oval(2.10,1.27);
  for (let i=0;i<18;i++) {
    const [x,z,a]=onOval(neck((i+.5)/18),2.088,1.251);
    pearls.push([x,1.135,z,.285,.18,.192,a]);
  }
  add(g,beads(pearls,16,10),m.cast);
  add(g,turned([[1.95,1.28,1.18,.27],[2.14,1.286,1.32,.63],[2.192,1.313,1.37],
    [2.213,1.353,1.39],[2.207,1.394,1.388],[2.16,1.424,1.36,.67],[2.08,1.437,1.31,.33]]),m.plate);
  // 底面铺深绿毡垫，在桌面上只能看到一线绿色。
  add(g,turned([[.001,.005,.001],[2.733,.005,1.634],[2.787,.019,1.663],[2.79,.046,1.67]]),m.felt);
}
function bowl(g,m) {
  const count=12, angle=oval(3.67,2.201);
  // 从腰下围边翻上去，再收进肩线。用同一组样条定位珠心和珠槽。
  const curve=new THREE.CatmullRomCurve3([
    [2.047,1.387,1.267],[2.527,1.577,1.57],[3.048,1.862,1.873],
    [3.465,2.233,2.143],[3.684,2.682,2.235],[3.747,3.066,2.254],
    [3.665,3.488,2.19],[3.468,3.839,2.019],[3.16,4.008,1.845],
  ].map(p=>new THREE.Vector3(...p)));
  const at=(u,t,pearl=false)=>{
    const a=angle(u+.014+.047*pow(1-t,1.52));
    const {x:rx,y,z:rz}=curve.getPoint(t);
    const [x,z,b]=onOval(a,rx,rz), dy=curve.getTangent(t), nx=sin(b), nz=cos(b);
    const slope=Math.atan2(-dy.x*sin(a)*nx-dy.z*cos(a)*nz,dy.y);
    const height=sin(slope), width=cos(slope);
    const side=abs(sin(pi*u*count));
    const groove=1-smooth(side,.19,.57);
    const fluting=.92*smooth(t,0,.46)+.08;
    const reach=smooth(t,0,.15)*(1-.24*smooth(t,.83,1));
    const ridge=.036+fluting*.108;
    const recess=(pearl?-ridge*.96:ridge*(pow(side,1.62)-1)-.117*groove)*reach;
    const lum=(.087+.913*smooth(side,.28,.66))*(.23+.77*smooth(t,0,.18))*(1-.59*smooth(t,.93,1));
    return [x+nx*width*recess,y+height*recess,z+nz*width*recess,lum,b];
  };
  add(g,surface(24*count,40,(u,t)=>at(u,t)),m.plate,0,0,0,"ronson-lobes");
  const list=[];
  // 沟底珠子由小到大，越过肩线后稍稍收小，背面也有完整的珠串。
  const strand=[.075,.087,.101,.114,.124,.14,.153,.169,.18,.186,.184,.157];
  const size=strand.reduce((s,r)=>s+2*r,0);
  for(let k=0;k<count;k++){
    let d=0;
    for(const r of strand){
      const t=curve.getUtoTmapping(.034+.946*(d+r)/size);
      const [x,y,z,,b]=at(k/count,t,true);
      list.push([x,y,z,r,r,r,b,.78+.22*smooth(t,.1,.56)]);
      d+=2*r;
    }
  }
  add(g,beads(list,14,9),m.cast);
}
function shoulder(g,m) {
  // 肩上卷边、暗线和高光边。最上面的台面从椭圆逐渐过渡成两端半圆的长槽形。
  const rows=[
    [3.106,3.969,1.808,.42],[3.202,4.004,1.89,.65],[3.235,4.039,1.928],
    [3.229,4.079,1.922],[3.205,4.103,1.902],[3.165,4.108,1.871,.37],
    [3.163,4.13,1.866,.57],[3.171,4.156,1.881],[3.152,4.199,1.86],
    [3.081,4.252,1.799],[2.966,4.29,1.665],[2.833,4.318,1.464],
    [2.732,4.356,1.221],[2.654,4.421,1.04],[2.608,4.511,.923],
    [2.562,4.726,.825],[2.53,4.95,.751],[2.504,5.027,.72],
    [2.461,5.071,.687],[2.411,5.101,.638],[2.372,5.115,.603,.84],[2.33,5.119,.557,.77],
    [2.278,5.119,.508,.57],[.001,5.119,.001,.37],
  ];
  const lip=surface(128,rows.length-1,(u,v,k)=>{
    const [rx,y,rz,ao=1]=rows[k], a=tau*u, f=smooth(k,9,17);
    const x=sin(a),z=cos(a);
    return [rx*x,y,rz*mix(z,sign(z)*sqrt(Math.max(0,1-pow(Math.max(0,abs(rx*x)-rx+rz)/rz,2))),f),ao];
  });
  add(g,lip,m.plate);
}
export function crown(g,m) {
  foot(g,m); bowl(g,m); shoulder(g,m);
}
