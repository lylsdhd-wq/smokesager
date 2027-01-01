// 日版横盒。局部 y=0 在桌面，+z 是 OPEN 边，-z 是合页，+x 是银嘴。
import * as THREE from "three";
import { color, fromCanvas, gather, discard } from "./tex.js";
import { paperTexture } from "./ends.js";
import { leather } from "./look.js";
import { corner, bevel, wrapping } from "./sleeve.js";
import { SLIM, slimHomes, slimTray } from "../tools/village/ready/slim.js";

// 只传给定稿生成器所用的三个类，避免把整套 Three.js 一并打进移动包。
export const slimKit = { BufferGeometry:THREE.BufferGeometry,
  Float32BufferAttribute:THREE.Float32BufferAttribute, CircleGeometry:THREE.CircleGeometry };

const faces = ["front", "back", "side-open", "side-hinge", "end-tip", "end-logo", "lid-inside", "flap", "card-jp", "card-en"];
const V = (x,y,z) => new THREE.Vector3(x,y,z);
const PI = Math.PI;
export const leafAngle = 114 * PI/180;


const clamped = t => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const art = async name => clamped(await color(name, { aniso: 8 }));
// 皮面配起伏图，银徽页配金属遮罩，说明书只有印色。
const under = async (U, name) => name.startsWith("card") ? null
  : name==="flap" ? clamped(await color("flap-p", { srgb:false, aniso:8 }))
  : clamped(await U.planes(name+"-d"));

// 原稿的 u 沿圆周重复，v=1 是银嘴。颜色、粗糙度与金属、高低分别读取。
async function slimMap(tag) {
  const t = await color("slim-"+tag, { srgb:tag==="c", aniso:8 });
  t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export async function prepareFolio(U, th, { sheet, cig }) {
  const [panels, side, slab] = await gather([
    sheet ? gather(faces.map(name => gather([art(name), under(U,name)]))) : null,
    cig ? gather(["c","f","h"].map(slimMap)) : null,
    sheet ? color("stone",{srgb:false}) : null,
  ]);
  if(slab)slab.wrapS=slab.wrapT=THREE.MirroredRepeatWrapping;
  const q = { panels, cig:side, slab, drop() { discard([panels, side, slab, q.leaf]); } };
  try {
    if (cig) {
      q.leaf = fromCanvas(paperTexture(th.paper),{up:false});
      q.leaf.magFilter = q.leaf.minFilter = THREE.NearestFilter;
    }
    return q;
  } catch (e) { q.drop(); throw e; }
}

// 一个浅盘从外面板连续绕到内壁。盖子的外棱和两边的合缝露出皮子底下的灰，定稿里这几道线把盒形勾出来。长边贴图横跨合缝，开合时仍与底座各自对齐。
function shell({width:w, depth:d, height:h, lid, wall}, top) {
  const joint=h-lid, base=top?h:0, sign=top?-1:1, edge=joint-sign*.01, half=w/2, span=d/2;
  const groups=Array.from({length:9},()=>[]), p=[], n=[], uv=[];
  const coord = [
    (x,y,z)=>[.5+x/w,.5-z/d], (x,y,z)=>[.5+x/w,.5+z/d],
    (x,y,z)=>[.5+x/w,y/h], (x,y,z)=>[.5-x/w,y/h],
    (x,y,z)=>[.5-z/d,y/h], (x,y,z)=>[.5+z/d,y/h],
    (x,y,z)=>[.5+x/(w-2*wall),.5+z/(d-2*wall)], ()=>[0,0], ()=>[0,0]
  ];
  function tri(m,a,b,c) {
    const dot=V().subVectors(b.at,a.at).cross(V().subVectors(c.at,a.at)).dot(a.normal);
    for (const v of dot < 0 ? [a,c,b] : [a,b,c]) {
      groups[m].push(p.length/3); p.push(...v.at.toArray()); n.push(...v.normal.toArray());
      uv.push(...coord[m](v.at.x,v.at.y,v.at.z));
    }
  }
  const outer=top?0:1, inner=top?6:7;
  let prev;
  function loop(y, r, slope, mat, cap) {
    const points=[], nx=Math.sin(slope), ny=-sign*Math.cos(slope);
    for(let k=0;k<4;k++) for(let j=0;j<=6;j++) {
      const a=(k+j/6)*PI/2, x=Math.sin(a), z=Math.cos(a);
      const X=(k<2?1:-1)*(half-corner), Z=(k===0||k===3?1:-1)*(span-corner);
      points.push({at:V(X+(corner-r)*x,y,Z+(corner-r)*z), normal:V(nx*x,ny,nx*z)});
    }
    for(let i=0;i<points.length;i++) {
      const j=(i+1)%points.length, a=points[i], b=points[j];
      if(cap!=null) tri(cap,{at:V(0,y,0),normal:V(0,ny,0)},a,b);
      if(!prev) continue;
      const m=mat ?? (Math.abs(a.normal.x+b.normal.x)>Math.abs(a.normal.z+b.normal.z) ? (a.at.x>0?4:5) : (a.at.z>0?2:3));
      tri(m,prev[i],prev[j],a); tri(m,prev[j],b,a);
    }
    prev=points;
  }
  const b=bevel;
  for(let j=0;j<=4;j++){
    const a=j*PI/8;
    loop(base+sign*b*(1-Math.cos(a)),b*(1-Math.sin(a)),a,top?8:j<3?outer:null,j===0?outer:null);
  }
  loop(edge-sign*b,0,PI/2);
  for(let j=1;j<=4;j++){
    const a=j*PI/8;
    loop(edge-sign*b*(1-Math.sin(a)),b*(1-Math.cos(a)),PI/2+a,8);
  }
  for(let j=0;j<=3;j++){
    const a=j*PI/6;
    loop(edge-sign*b*(1-Math.cos(a)),wall-b*(1-Math.sin(a)),PI+a,8);
  }
  loop(base+sign*(wall+b),wall,PI*1.5,7);
  for(let j=1;j<=3;j++){
    const a=j*PI/6;
    loop(base+sign*(wall+b*(1-Math.sin(a))),wall+b*(1-Math.cos(a)),1.5*PI-a,7,j===3?inner:null);
  }
  const g=new THREE.BufferGeometry(), ix=[];
  for (const [i,v] of groups.entries()) if(v.length) {g.addGroup(ix.length,v.length,i); ix.push(...v);}
  g.setIndex(ix);
  for(const [name,arr,stride] of [["position",p,3],["normal",n,3],["uv",uv,2]])
    g.setAttribute(name,new THREE.Float32BufferAttribute(arr,stride));
  return g;
}

// 银徽页和说明页都可拿到手里。两面各自印刷，从短边翻过来仍能正读。
// 以中性面弧长求弯曲，纸厚沿弧面法线偏移，四条边都能离开盒子。
function slip(w,d,thick,front,back,edge){
  const g=new THREE.BoxGeometry(w,thick,d,24,1,28);
  const {position:p,uv,normal}=g.attributes,flat=p.array.slice();
  for(let i=0;i<p.count;i++) if(normal.getY(i)<-.9)
    uv.setXY(i,1-uv.getX(i),1-uv.getY(i));
  const sheet=new THREE.Mesh(g,[edge,edge,front,back,edge,edge]);
  sheet.bend=(lift,twist=0)=>{
    const k=8*lift/(d*d);
    for(let i=0;i<p.count;i++){
      const x=flat[i*3],y=flat[i*3+1],z=flat[i*3+2],a=k*z;
      const dz=k?Math.sin(a)/k:z, dy=k?(1-Math.cos(a))/k:0;
      p.setY(i,dy+y*Math.cos(a)+twist*4*x*z/(w*d));
      p.setZ(i,dz-y*Math.sin(a));
    }
    p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  };
  return sheet;
}

export function folioSlots(f) {
  return slimHomes().map(({layer,y,z},i)=>({
    row:layer, col:i%SLIM.PER_ROW, x:0, y:f.top+y, z,
  }));
}

export function buildFolio(f, panels, coat) {
  const {width:w,depth:d,height:h,wall,lid,inset,neck}=f;
  const group=new THREE.Group(), pivot=new THREE.Group(), deck=new THREE.Group();
  const sizes=[[w,d],[w,d],[w,h],[w,h],[d,h],[d,h],[w-2*wall,d-2*wall]];
  const mats=panels.slice(0,7).map(([map,data],i)=>leather(map,data,sizes[i],i<6?coat:null));
  // 两张薄塑料片都是细哑面。压低薄片反光，徽章仍按原稿的金属遮罩单独反射。
  const satin=opts=>new THREE.MeshPhysicalMaterial({roughness:.56,specularIntensity:.59,...opts});
  const [foil,mask]=panels[7];
  const leafFace=satin({map:foil,roughness:1,roughnessMap:mask,metalness:1,metalnessMap:mask});
  const jp=satin({map:panels[8][0]}), en=satin({map:panels[9][0]});
  const ink=new THREE.MeshStandardMaterial({color:0x19191a,roughness:.63});
  const edge=new THREE.MeshStandardMaterial({color:new THREE.Color(.085,.090,.100),roughness:.42});
  const white=satin({color:0xd4d2cc,roughness:.80,specularIntensity:.45});
  const paperEdge=new THREE.MeshStandardMaterial({color:0xbbb6ab,roughness:.76});
  mats.push(ink,edge);
  const box=new THREE.Mesh(shell(f,false),mats), cap=new THREE.Mesh(shell(f,true),mats);
  box.name="village-base";cap.name="village-lid";deck.name="village-deck";
  const j=h-lid;
  pivot.position.set(0,j,-d/2); cap.position.copy(pivot.position).negate();pivot.add(cap);
  group.add(box,pivot,deck);
  // 每层一张连在一起的黑纸托。上层用完才整张取走，空槽不会直接露出下一支。
  const paper = new THREE.MeshStandardMaterial({color:new THREE.Color(.0075,.0075,.0085), roughness:.62});
  const grooves = slimTray(slimKit);
  const trays = f.rows.map((_,i)=>{
    const tray = new THREE.Mesh(grooves,paper);
    tray.name="village-tray-"+i;
    tray.position.y=f.top-i*SLIM.LAYER;
    tray.visible=false;
    group.add(tray);
    return tray;
  });
  function showLayer(row) {
    for (const [i,tray] of trays.entries()) tray.visible=i===row;
  }
  const walls=[];
  function frame(W,H,D,X,Y,Z) {
    const o=new THREE.Mesh(new THREE.BoxGeometry(W,H,D),ink);
    o.position.set(X,Y,Z);group.add(o);walls.push(o);
  }
  for (const sign of [-1,1]){
    frame(w-2*inset,neck-wall,.05,0,(neck+wall)/2,sign*(d/2-inset-.025));
    frame(.05,neck-wall,d-2*inset-.10,sign*(w/2-inset-.025),(neck+wall)/2,0);
  }
  frame(w-.05,.095,.05,0,j,-d/2+.008);
  const flap=slip(12.05,5.75,.018,leafFace,white,paperEdge);
  const card=slip(10.95,5.06,.03,jp,en,ink);
  flap.name="village-leaf";card.name="village-card";
  const sheets=[flap,card], skin=wrapping(f);group.add(skin.root);
  // 盒内日文朝上，银徽页在最上方。桌上给两张纸各留一个位置，拿起时不会穿过另一张。
  function place(o,desk){
    if(o===flap) return desk
      ? {p:V(-1.76,.012,6.86),turn:-.064,bend:.016}
      : {p:V(0,1.407,-.075),turn:0,bend:.026};
    return desk
      ? {p:V(.28,.018,15.42),turn:.077,bend:.014}
      : {p:V(0,1.343,.16),turn:0,bend:.008};
  }
  function seat(o,desk){
    const {p,turn,bend}=place(o,desk);
    group.add(o); o.position.copy(p);o.rotation.set(0,turn,0);
    o.bend(bend);o.onDesk=desk;o.landing=null;
  }
  let angle=-1;
  function moveLid(at){
    const a=Math.min(1.035,Math.max(0,at)); if(a===angle)return;angle=a;
    pivot.rotation.x=-a*leafAngle;
    pivot.position.set(0,j+.056*a,-d/2-.014*a);
    deck.visible=at>.001;
  }
  function reset(stage,leafOut){
    skin.root.visible=stage===0;
    if(!stage)skin.reset();
    seat(flap,stage===3 || (stage===2 && !!leafOut));
    seat(card,stage===3);
    moveLid(0);
  }
  // 把当前盒盖、卡片和桌上烟斗投到相机平面，给透视缩短和上下两排按钮留量。
  // 只量实际的角点。横向看时，合页和烟斗的间隔会变成画面所需的宽度。
  const v=V(), up=V(0,1,0), signs=[-1,1];
  function bounds(view,cam,room,pad,rest){
    const tan=Math.tan(cam.fov*PI/360),tx=tan*room.w/room.h;
    const top=tan*(1-2*pad.t/room.h),bottom=tan*(1-2*pad.b/room.h);
    const c=Math.cos(view.yaw),s=Math.sin(view.yaw),a=Math.cos(view.pitch),b=Math.sin(view.pitch);
    let l=Infinity,r=-Infinity,t=-Infinity,lo=Infinity;
    function include(p,base,rad=0){
      const x=c*p.x+s*p.z, dz=c*p.z-s*p.x;
      const y=a*(base+p.y)-b*dz, z=b*(base+p.y)+a*dz-1;
      l=Math.min(l,x-tx*z-rad);r=Math.max(r,x+tx*z+rad);
      t=Math.max(t,y+top*z+rad);lo=Math.min(lo,y-bottom*z-rad);
    }
    pivot.updateMatrix();
    for(const sheet of sheets)if(sheet.parent===group)sheet.updateMatrix();
    for(const i of signs)for(const k of signs) {
      for(const j of [0,1]) {
        include(v.set(i*w/2,j*neck,k*d/2),group.position.y);
        include(v.set(i*w/2,j*lid,k>0?d:0).applyMatrix4(pivot.matrix),group.position.y);
      }
      for (const o of sheets) if(o.landing || (o.parent===group && o.onDesk)){
        const {width,depth}=o.geometry.parameters;
        v.set(i*width/2,0,k*depth/2);
        // 下降时让取景提前跟到落点，避免纸落桌后才突然拉远。
        if(o.landing)v.applyAxisAngle(up,o.landing.turn).add(o.landing.p);
        else v.applyMatrix4(o.matrix);
        include(v,group.position.y,.09);
      }
    }
    if(rest)for(const p of rest.ends)include(p,0,.25);
    return {x:(r+l)/2,y:(t+lo)/2,w:Math.max(14.1,r-l+1.64),h:Math.max(13.9,t-lo+2.3)};
  }
  const shellParts=[box,cap,...walls];
  return {
    group, deck, card, flap, skin, cap, moveLid, seat, place, reset, shellParts, showLayer, bounds,
    // 在盒子的截面内给出合页和盖子外沿，阴影跟着真实的开合角度移动。
    cover(v) {
      const p=pivot.position, c=Math.cos(pivot.rotation.x), s=Math.sin(pivot.rotation.x);
      return v.set(p.y,p.z,p.y+lid*c-d*s,p.z+lid*s+d*c);
    },
    get topPage(){return sheets.find(o=>!o.onDesk);},
    drop(){
      deck.clear();group.removeFromParent();
      const materials=new Set();
      group.traverse(o=>{
        o.geometry?.dispose();
        if(o.material) for(const m of [o.material].flat()) materials.add(m);
      });
      for(const m of materials)m.dispose();
      discard([panels,skin.mark]);
    }
  };
}
