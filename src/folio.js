// 日版横盒。盒子自己的坐标里 y=0 是盒底，+z 是 OPEN 边，-z 是合页，+x 是银嘴。
// 在场景里竖着立：银嘴朝上，正面朝人，合页在左手边。
import * as THREE from "three";
import { color, fromCanvas, gather, discard } from "./tex.js";
import { paperTexture } from "./ends.js";
import { leather } from "./look.js";
import { corner, bevel, wrapping } from "./sleeve.js";
import { SLIM, slimHomes } from "../tools/village/ready/slim.js";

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

// 银徽正对着看几乎是黑的，一转才泛银。白纸边比一个像素还细，按露出来多宽补在正面的边上，不会断成一截一截。
function crested(m,w,d,thick) {
  m.onBeforeCompile=s=>{
    s.uniforms.uSize={value:new THREE.Vector3(w,d,thick)};
    s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vAcross, vDown;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\n vAcross=normalMatrix*vec3(1.,0.,0.); vDown=normalMatrix*vec3(0.,0.,1.);");
    s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vAcross, vDown; uniform vec3 uSize;")
      .replace("#include <opaque_fragment>",`{
 vec3 V=normalize(vViewPosition), N=normalize(vNormal), face=reflect(-V,N);
 float ink=dot(diffuseColor.rgb,vec3(.333)), turn=face.z+(ink-.35)*.05;
 float crest=max(metalnessFactor,smoothstep(.03,.10,ink));
 outgoingLight*=mix(1.,mix(1.25,.09,smoothstep(.84,.985,turn)),crest);
 vec2 q=vMapUv*uSize.xy, px=max(fwidth(q),vec2(1e-4));
 vec4 seen=vec4(-dot(vAcross,V),dot(vAcross,V),dot(vDown,V),-dot(vDown,V))*uSize.z/max(dot(N,V),.2);
 vec4 near=vec4(q.x/px.x,(uSize.x-q.x)/px.x,q.y/px.y,(uSize.y-q.y)/px.y);
 vec4 line=clamp(seen/px.xxyy,0.,.8)*(1.-smoothstep(.7,1.9,near));
 outgoingLight+=vec3(.20,.19,.175)*max(max(line.x,line.y),max(line.z,line.w));
}
#include <opaque_fragment>`);
  };
  return m;
}
function paperSide(m) {
  m.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying float vThick;").replace("#include <begin_vertex>","#include <begin_vertex>\n vThick=uv.y;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying float vThick;")
      .replace("#include <map_fragment>","#include <map_fragment>\n diffuseColor.rgb*=mix(1.,.02,smoothstep(.5,1.1,fwidth(vThick)));");
  };
  return m;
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
  const group=new THREE.Group(), stand=new THREE.Group(), pivot=new THREE.Group(), deck=new THREE.Group();
  stand.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)));
  stand.position.set(0,w/2,-h/2);
  const sizes=[[w,d],[w,d],[w,h],[w,h],[d,h],[d,h],[w-2*wall,d-2*wall]];
  const mats=panels.slice(0,7).map(([map,data],i)=>leather(map,data,sizes[i],i<6?coat:null));
  // 两张薄塑料片都是细哑面。压低薄片反光，徽章仍按原稿的金属遮罩单独反射。
  const satin=opts=>new THREE.MeshPhysicalMaterial({roughness:.56,specularIntensity:.59,...opts});
  const [foil,mask]=panels[7];
  const leafFace=crested(satin({map:foil,roughness:1,roughnessMap:mask,metalness:1,metalnessMap:mask}),12.05,5.75,.018);
  const jp=satin({map:panels[8][0]}), en=satin({map:panels[9][0]});
  const ink=new THREE.MeshStandardMaterial({color:0x19191a,roughness:.63});
  const edge=new THREE.MeshStandardMaterial({color:new THREE.Color(.085,.090,.100),roughness:.42});
  const white=satin({color:0xd4d2cc,roughness:.80,specularIntensity:.45});
  const paperEdge=paperSide(new THREE.MeshStandardMaterial({color:0xbbb6ab,roughness:.76}));
  mats.push(ink,edge);
  const box=new THREE.Mesh(shell(f,false),mats), cap=new THREE.Mesh(shell(f,true),mats);
  box.name="village-base";cap.name="village-lid";deck.name="village-deck";
  const j=h-lid;
  pivot.position.set(0,j,-d/2); cap.position.copy(pivot.position).negate();pivot.add(cap);
  stand.add(box,pivot,deck);group.add(stand);
  const walls=[];
  function frame(W,H,D,X,Y,Z) {
    const o=new THREE.Mesh(new THREE.BoxGeometry(W,H,D),ink);
    o.position.set(X,Y,Z);stand.add(o);walls.push(o);
  }
  for (const sign of [-1,1]){
    frame(w-2*inset,neck-wall,.05,0,(neck+wall)/2,sign*(d/2-inset-.025));
    frame(.05,neck-wall,d-2*inset-.10,sign*(w/2-inset-.025),(neck+wall)/2,0);
  }
  frame(w-.05,.095,.05,0,j,-d/2+.008);
  // 开口那边的压纸连着内框前壁的上沿，折过来盖住外边四支。实拍里它占盒里的四成宽。
  const cover=2.6, strip=new THREE.Group(), press=new THREE.Mesh(
    new THREE.BoxGeometry(w-2*inset-.02,.020,cover).translate(0,.010,-cover/2),
    new THREE.MeshStandardMaterial({color:new THREE.Color(.0105,.0105,.0115),roughness:.66}));
  strip.position.set(0,neck,d/2-inset);strip.add(press);stand.add(strip);
  press.name="village-strip";
  const flap=slip(12.05,5.75,.018,leafFace,white,paperEdge);
  const card=slip(10.95,5.06,.018,jp,en,ink);
  flap.name="village-leaf";card.name="village-card";
  const sheets=[flap,card], skin=wrapping(f);stand.add(skin.root);
  // 在盒里：银徽页盖在最上面，底下是日文朝上的说明书。放到桌上：银徽页靠右先放下，说明书压着它的左半边，银徽露在外面。
  function place(o,desk){
    if(o===flap) return desk
      ? {p:V(2.2,.014,7.9),turn:1.50,bend:.008}
      : {p:V(.03,1.458,-.075),turn:0,bend:.010};
    return desk
      ? {p:V(-.1,.046,8.7),turn:1.66,bend:.014}
      : {p:V(0,1.434,.16),turn:0,bend:.006};
  }
  function seat(o,desk){
    const {p,turn,bend}=place(o,desk);
    (desk?group:stand).add(o); o.position.copy(p);o.rotation.set(0,turn,0);
    o.bend(bend);o.onDesk=desk;
  }
  let angle=-1;
  function moveLid(at){
    const a=Math.min(1.035,Math.max(0,at)); if(a===angle)return;angle=a;
    pivot.rotation.x=-a*leafAngle;
    pivot.position.set(0,j+.056*a,-d/2-.014*a);
    deck.visible=strip.visible=at>.001;
  }
  // 压纸往开口那边翻出去，翻到底正好靠在盒子侧面的棱上。
  const rest=PI+Math.atan2(neck-(h-lid),inset)-.03;
  const fold=at=>{ strip.at=at; strip.rotation.x=at*rest; };
  function reset(stage,leafOut){
    skin.root.visible=stage===0;
    if(!stage)skin.reset();
    seat(flap,stage===3 || (stage===2 && !!leafOut));
    seat(card,stage===3);
    fold(0);moveLid(0);
  }
  const shellParts=[box,cap,...walls];
  return {
    group, stand, deck, card, flap, press, strip, skin, cap, moveLid, fold, seat, place, reset, shellParts,
    // 合页和盖子外沿落在桌面上的两个点，影子跟着真实的开合角度走。
    cover(v) {
      const p=pivot.position, c=Math.cos(pivot.rotation.x), s=Math.sin(pivot.rotation.x);
      return v.set(p.z,p.y-h/2,p.z+lid*s+d*c,p.y+lid*c-d*s-h/2);
    },
    // 从上往下看的轮廓点：盒身四角、盖子外沿、翻出去的压纸。取景按它来，开到哪算到哪。
    outline() {
      const p=pivot.position, c=Math.cos(pivot.rotation.x), s=Math.sin(pivot.rotation.x), a=strip.rotation.x;
      return [[-d/2,-h/2],[-d/2,h/2],[d/2,-h/2],[d/2,h/2],[p.z+lid*s+d*c,p.y+lid*c-d*s-h/2],[p.z+d*c,p.y-d*s-h/2],
        [strip.position.z-cover*Math.cos(a),strip.position.y+cover*Math.sin(a)-h/2]];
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
      discard([panels]);
    }
  };
}
