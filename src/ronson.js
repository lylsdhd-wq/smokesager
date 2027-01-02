// Ronson Crown，镀银棉芯款。坐标原点在毡垫中心，单位 cm。
// 实物 tools/village/lighter.jpg 的机位下左端压、右端起帽。量取依据见 tools/village/ronson.md。
// 驱动参照 US RE19023 的图 3、5、6 和 US 2481195 的单向离合。
import * as THREE from "three";
import { crown } from "./crown.js";
import { tau, pi, V, turned, sheet, surface, silver, add, joint, weld } from "./silversmith.js";
import { softFlame } from "./softflame.js";

const H=6.2, PIVOT=V(-1.836,5.655,0), AXLE=V(.824,5.675,0), WICK=V(1.902,5.524,0);
const {sin,cos,abs,pow,sign}=Math, half=pi/2, mix=THREE.MathUtils.lerp;
function metals(env) {
  const normal=(color,roughness)=>new THREE.MeshStandardMaterial({color,roughness});
  return {
    plate:silver(env,"bowl",.132,1.125,0xe9edf4),
    cast:silver(env,"moulding",.177,.94,0xdadddf),
    shell:silver(env,"head",.16,1.125,0xe7e9ee,false),
    steel:silver(env,"pin",.265,.68,0xb4b1ac,false),
    tooth:silver(env,"flint",.354,.57,0x736e68,false),
    patina:silver(env,"aged",.302,.54,0x9c8261,false),
    felt:normal(0x0f2419,.96), black:normal(0x191612,.87), wick:normal(0x282019,.97),
  };
}
function bolt(g,m,x,y,z,r,angle){
  // 开在螺钉顶面的直槽。两边是带小倒角的半圆，槽底陷入轴心。
  const a=joint(g,x,y,z);
  a.rotation.y=z<0?pi:0;
  a.rotation.z=angle;
  const disk=(r,d,metal,at)=>add(a,new THREE.CylinderGeometry(r,r,d,32).rotateX(half),metal,0,0,at);
  disk(r*1.15,.024,m.black,.002); disk(r*1.041,.021,m.steel,.017);
  disk(r,.015,m.black,.031);
  const profile=[];
  for(let j=0;j<=17;j++){
    const t=.157+(pi-.314)*j/17;
    profile.push([.91*r*cos(t),.91*r*sin(t)]);
  }
  const top=sheet(profile,.031,.006);
  add(a,top,m.shell,0,0,.047); add(a,top,m.shell,0,0,.047).rotation.z=pi;
}

function pressKey() {
  // 连续的拱顶、圆头，前沿随着压杆内收。从左侧转轴向右到齿扇。
  const sections=[
    [-2.326,5.724,5.744,.012],[-2.315,5.65,5.841,.11],[-2.266,5.583,5.943,.208],
    [-2.188,5.555,6.003,.271],[-2.079,5.553,6.066,.301],[-1.92,5.562,6.117,.317],
    [-1.742,5.589,6.15,.32],[-1.425,5.652,6.187,.32],[-1.059,5.682,6.2,.32],
    [-.72,5.66,6.198,.318],[-.39,5.629,6.18,.316],[-.15,5.641,6.169,.313],
    [.108,5.68,6.157,.307],[.292,5.742,6.146,.295],[.361,5.769,6.131,.276],
    [.396,5.785,6.108,.251],[.406,5.819,6.075,.205],[.406,5.933,5.941,.007],
  ];
  return surface(40,sections.length-1,(u,v,j)=>{
    const [x,lo,hi,w]=sections[j],cs=cos(tau*u),sn=sin(tau*u);
    const end=x < PIVOT.x ? .683 : 1;
    return [(x-PIVOT.x)*end,mix(lo,hi,.5+.5*sign(cs)*pow(abs(cs),.44))-PIVOT.y,w*sign(sn)*pow(abs(sn),.52)*(.91+.09*end)];
  });
}
function wheelTeeth() {
  // 斜齿刀轮为实几何，随单向离合转动。轴向是 Z。
  const teeth=36;
  return surface(teeth*4,12,(u,v,k,i)=>{
    const a=tau*u+.18*(v-.5),radius=[.25,.277,.274,.259][i%4]-(k===0 || k===12 ? .017 : 0);
    return [radius*cos(a),radius*sin(a),.317*(v-.5)];
  });
}
function gear(n,r,wide,arc=tau){
  // 齿尖收窄，转轴不随压杆移动。
  let path=[];
  for(let j=0;j<n;j++)for(const [s,v] of [[0,-1],[.2,-1],[.32,1],[.58,1],[.78,-1]]) {
    const b=arc*((j+s)/n-.5),d=r+v*.034;
    path.push([cos(b)*d,sin(b)*d]);
  }
  if(arc!==tau) {
    for(const a of [arc/2,-arc/2])path.push([cos(a)*(r-.158),sin(a)*(r-.158)]);
  }
  return sheet(path,wide,.004);
}
// 颊板是绕左端一整圈的 U 形银片。内外壁之间卷出圆沿，手柄在槽内下沉。
function cheeks(){
  const shape=[
    [-1.87,5.931],[-1.704,5.939],[-1.54,5.94],[-1.27,5.932],[-1.05,5.909],
    [-.795,5.868],[-.49,5.794],[-.183,5.741],[-.018,5.723],[.117,5.73],
    [.247,5.767],[.355,5.821],[.433,5.892],[.565,6.03],[.627,6.068],[.701,6.089],
    [.783,6.097],[.931,6.097],[1.013,6.085],[1.064,6.055],[1.1,6.017],
    [1.113,5.959],[1.134,5.919],[1.181,5.901],[1.201,5.871],[1.209,5.819]
  ];
  const arc=Array.from({length:25},(_,i)=>{
    const t=pi*i/24;
    return [-1.87,0,-sin(t),-cos(t),5.931-.064*sin(t)**2];
  });
  const line=z=>shape.slice(1).map(([x,y])=>[x,0,0,z,y]);
  const curve=[...line(-1).reverse(),...arc,...line(1)];
  const lo=5.119, section=[
    [.351,lo,.17],[.425,lo,.36],[.452,lo+.014,.78],[.463,lo+.038,1],
    [.468,lo+.085,1],[.468,null,1],[.464,-.071,1],[.46,-.037,1],[.45,-.018,1],
    [.437,-.005,1],[.418,0,1],[.372,0,.92],[.354,-.006,.78],[.345,-.019,.68],
    [.342,-.05,.45],[.342,lo+.039,.26],[.351,lo,.17],
  ];
  const geo=surface(curve.length-1,section.length-1,(u,v,k,i)=>{
    const [x,z,nx,nz,top]=curve[i], [r,h,a]=section[k];
    const y=h===null?(lo+top)/2:h>0?h:top+h;
    const indent=x>1.07 ? .057*THREE.MathUtils.smoothstep(x,1.07,1.21)*(1-THREE.MathUtils.smoothstep(y,5.31,5.75)) : 0;
    return [x+r*nx-indent,y,z+r*nz,a];
  },false);
  const index=Array.from(geo.index.array), n=curve.length;
  for(let k=1;k<section.length-2;k++){
    index.push(0,(k+1)*n,k*n,n-1,n-1+k*n,n-1+(k+1)*n);
  }
  geo.setIndex(index);
  return geo;
}

function bridge(g,m,L,hat,wheel) {
  add(g,cheeks(),m.cast,0,0,0,"ronson-cheek");
  const floor=[[-1.87,-.362],[1.15,-.362],[1.15,.362],[-1.87,.362]];
  for(let i=1;i<17;i++)floor.push([-1.87-.36*sin(i*pi/17),.362*cos(i*pi/17)]);
  add(g,sheet(floor,.057,.009).rotateX(half),m.steel,0,5.148);
  add(g,new THREE.BoxGeometry(3.056,.021,.677),m.black,-.45,5.18);
  const l=add(L,pressKey(),m.shell,0,0,0,"ronson-key");
  const pin=(x,y,r,len,mt)=>add(g,new THREE.CylinderGeometry(r,r,len,32).rotateX(half),mt,x,y);
  pin(PIVOT.x,PIVOT.y,.08,.844,m.steel); pin(AXLE.x,AXLE.y,.087,.877,m.steel);
  add(wheel,wheelTeeth(),m.tooth,0,0,0,"ronson-wheel");
  for(const end of [-1,1]){
    bolt(g,m,PIVOT.x,PIVOT.y,end*.46,.093,-.67);
    bolt(g,m,AXLE.x,AXLE.y,end*.46,.135,.46);
    add(wheel,new THREE.CylinderGeometry(.21,.21,.029,32).rotateX(half),m.patina,0,0,end*.164);
    add(hat,gear(14,.38,.058),m.tooth,0,0,end*.316).rotation.z=pi/14;
    add(L,gear(4,2.28,.05,pi/10.5),m.steel,0,0,end*.301).rotation.z=.082;
    add(hat,sheet([[-.193,-.065],[-.184,.079],[-.114,.249],[.04,.405],[.662,.405],
      [.84,.381],[.924,.297],[.923,-.072],[.702,-.09],[.29,-.107],[.142,-.193],[-.095,-.185]],.083,.012),
      m.shell,0,0,end*.228);
  }
  return l;
}

function burner(g,m,L,hat) {
  // 盖帽下面是盲孔。下沿压在灯芯座的唇边，抬起时露出发黑的芯线。
  const cup=joint(hat,WICK.x-AXLE.x,-AXLE.y,0,"ronson-snuffer");
  add(cup,turned([
    [.001,5.683],[.16,5.678],[.194,5.609],[.197,5.336],[.22,5.311],
    [.254,5.311],[.27,5.332],[.273,5.475],[.28,5.489],[.283,5.51],
    [.301,5.521],[.322,5.541],[.328,5.576],[.328,6.032],[.316,6.08],
    [.27,6.101],[.001,6.102],
  ],48),m.shell);
  const cover=sheet([[.208,.287],[.437,.325],[1.083,.31],[1.097,.377],[1.051,.414],
    [.443,.422],[-.163,.416],[-.221,.393],[-.221,.28]],.635,.018);
  add(hat,cover,m.shell);
  add(cup,turned([[.001,5.68],[.16,5.665],[.19,5.591],[.191,5.356]],36),m.black);
  add(cup,new THREE.TorusGeometry(.277,.008,8,40).rotateX(half),m.tooth,0,5.505);
  add(g,turned([[.398,5.115],[.358,5.145],[.298,5.15],[.247,5.184],
    [.231,5.255],[.261,5.273],[.271,5.294],[.268,5.307],[.242,5.318],
    [.13,5.323],[.13,5.232]],48),m.steel,WICK.x);
  add(g,turned([[.193,5.26],[.19,5.34],[.123,5.366],[.112,5.352]],36),m.patina,WICK.x);
  const wick=surface(27,8,(u,v,j,k)=>{
    const a=u*tau, f=sin(3*a+v*4)+.6*cos(8*a-v)+.35*sin(a*13);
    const r=(.101+.008*f)*(j===8 ? .01 : 1);
    return [r*sin(a),5.276+v*.278+.014*f*v*v,r*cos(a)];
  });
  add(g,wick,m.wick,WICK.x,0,0,"ronson-cotton");
  add(g,new THREE.CylinderGeometry(.092,.114,.247,20),m.patina,AXLE.x,5.273);
  add(g,new THREE.CylinderGeometry(.069,.069,.066,20),m.tooth,AXLE.x,5.373);
  // 回位簧顶住压杆的短柱。两端封闭，按压时仅改变圈距。
  const lift=1.375;
  add(L,new THREE.CylinderGeometry(.17,.138,.264,24),m.steel,lift,.019);
  const spring=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(
    Array.from({length:85},(_,j)=>V(.117*cos(j*pi/7),.604*j/84,.117*sin(j*pi/7)))
  ),112,.024,6,false);
  return add(g,spring,m.steel,PIVOT.x+lift,5.15,0,"ronson-return");
}
function linkage(base,m) {
  const pivot=(p,name)=>joint(base,...p.toArray(),name);
  const lever=pivot(PIVOT,"ronson-lever"), cap=pivot(AXLE,"ronson-cap"), wheel=pivot(AXLE,"ronson-axle");
  const key=bridge(base,m,lever,cap,wheel), spring=burner(base,m,lever,cap);
  // 模型用六倍角位移带起灭火帽。回程离合滑脱，刀轮不倒转。
  const apply=(q,advance)=>{
    cap.rotation.z=1.527*q;
    lever.rotation.z=-cap.rotation.z/6;
    wheel.rotation.z+=1.527*advance;
    spring.scale.y=(PIVOT.y-.112+sin(lever.rotation.z)*1.375-5.15)/.604;
    spring.position.x=PIVOT.x+1.375*cos(lever.rotation.z);
  };
  for(const o of [key,spring])o.geometry.setAttribute("aAt",o.geometry.attributes.position);
  weld(lever,[key]); weld(cap); weld(wheel); weld(base,[lever,cap,wheel,spring]);
  return {apply,key,lever,cap,wheel};
}

// 从按头位移取点火时刻，不依赖帧率或一个另起的延时器。
export function buildRonson(env,room) {
  const group=new THREE.Group(), base=joint(group,0,-H/2,0,"ronson-crown"), m=metals(env);
  // 保留机芯各零件的实物坐标。桌面上整台缩一成，火焰用同样的局部尺度。
  const scale=.9;
  group.name="ronson";
  group.scale.setScalar(scale);
  crown(base,m);
  const {apply,key,lever,cap,wheel}=linkage(base,m);
  const materials=Object.values(m), lights=materials.filter(m=>m.envMap).map(m=>[m,m.envMapIntensity]);
  const parts=[], unique=new Set(), probe=V();
  group.traverse(o=>{ if(o.isMesh){parts.push(o);unique.add(o.geometry);} });
  const flame=softFlame(), u=flame.material.uniforms;
  flame.scale.setScalar(scale);
  let at=0, goal=0, struck=false;
  const frame={h:10.42,w:8.8,x:0,y:.81};
  const machine={
    group,parts,lever,cap,key,wheel,flame,press:true,hit:null,strike:null,
    size:{w:7.5*scale,h:H*scale,d:4.5*scale,split:5.11*scale},
    foot:[2.91*scale,1.77*scale],
    // 按住时机身不从指下滑走，未按下就给火苗留好画面。
    frame:{shut:frame,open:frame},
    stand:{x:-.72,approach:V(.96,1.12,1.06).multiplyScalar(scale),frame:{h:11.9,w:10.16,x:0,y:.28-H*(1-scale)/2}},
    get open(){return goal===1;},
    get gap(){return at;},
    get canStrike(){return goal===1 && at>=.72 && struck;},
    onKey(hit) {
      if(hit.object===key)return true;
      const p=base.worldToLocal(probe.copy(hit.point));
      return p.y>5.56 && p.x<.385;
    },
    set(value) { goal=value; },
    snap(value) { if(!value)m.wick.emissive.setRGB(0,0,0); struck=!!value; goal=at=value; apply(at,0); },
    step(ms) {
      if(at===goal)return false;
      const before=at;
      // 起初预压，接着越过阻力，行程末端碰限位；松手后由小弹簧复位。
      const angle=Math.acos(1-2*at);
      at=goal ? .5-.5*cos(Math.min(pi,angle+pi*ms/146)) : .5-.5*cos(Math.max(0,angle-pi*ms/111));
      apply(at,Math.max(at-before,0));
      if(!struck && at>=.72 && goal) {
        struck=true; machine.strike?.();
      }
      if(at===goal){
        if(!goal)struck=false;
        machine.hit?.(!!goal,1);
      }
      return true;
    },
    wick(v){return base.localToWorld(v.copy(WICK));},
    spark(v){return base.localToWorld(v.set(AXLE.x+.032,AXLE.y-.262,0));},
    aim(v){return base.localToWorld(v.copy(WICK).add(V(.034,1.48,.014)));},
    heat(t,on){
      const breeze=.6*sin(t*3.87+.63)+.23*sin(t*6.58)+.17*sin(t*16.9);
      const h=2.47+.135*sin(t*12.8)+.127*sin(t*9.1)+.112*sin(t*20.4)+.16*breeze-.18*u.uPull.value;
      u.uProfile.value.set(h*(.03+.97*on),0,.235*breeze+.84*u.uLean.value,0);
      u.uBreath.value.set(sin(2.64*t)*2,.053*sin(4.1*t+2),.92+.151*sin(t*8.3+1));
      m.wick.emissive.setRGB(.112*on,.018*on,.0012*on);
    },
    touches(point,radius) {
      if(!machine.canStrike||u.uOn.value<.8)return false;
      const {x,y,z}=base.worldToLocal(probe.copy(point)).sub(WICK);
      const q=y/u.uProfile.value.x,t=u.uT.value;
      if(y<.1||q>.97)return false;
      const sway=.091*sin(y*2.6-t*9)+.058*sin(y*4.9-t*15.7+1);
      const drift=.036*sin(y*3.2-t*7.3+u.uBreath.value.x);
      const curl=sin(7.1*q-t*5.4);
      return Math.hypot(x-((u.uProfile.value.z+.037*curl)*q+sway)*q,
        z-((.053*curl+.11*u.uPull.value)*q+drift)*q)*scale<radius;
    },
    drop(){
      group.removeFromParent(); flame.removeFromParent();
      for(const g of unique)g.dispose();
      for(const material of materials)material.dispose();
      room?.dispose();
      flame.geometry.dispose();flame.material.dispose();
    },
    lit(k){for(const [material,v] of lights)material.envMapIntensity=v*k;},
  };
  machine.snap(0);
  return machine;
}

// 机身比普通打火机宽一倍，靠近桌面。单独烘焙银器所见的长窗、烛台和桌面倒影。
// 只在载入时计算一次，使用与其余金属相同的预过滤。不会改变烟支和盒子的环境光。
export const palace=`
uniform sampler2D t;
float block(vec2 a,vec2 p,vec2 h,float soft){
  vec2 m=abs(a-p)-h;
  return 1.-smoothstep(-soft,soft,max(m.x,m.y));
}
float windowPane(vec2 a,float x,float y,float w,float h){
  vec2 s=(a-vec2(x,y))/vec2(w,h);
  float edge=block(a,vec2(x,y),vec2(w,h),1.7);
  float crossbar=smoothstep(.024,.048,abs(s.y-.26))*smoothstep(.031,.077,abs(s.x));
  return edge*crossbar*(.37+.58*smoothstep(-1.,1.,s.y)+.14*cos(s.x*3.14));
}
void main(){
 vec3 base=pow(texture2D(t,vec2(v.x,1.-v.y)).rgb,vec3(2.2));
 base=base/(1.-base*.985);
 float az=mod(90.-360.*(v.x-.5)+180.,360.)-180.;
 float el=180.*(v.y-.5);
 vec2 a=vec2(az,el);
 vec3 c=base*vec3(.139,.156,.193)+vec3(.007,.006,.006);
 // 镜面底腹映出磨光石面的暖色，低角度过渡到卧室暗部。
 float tableLight=.082+.052*cos(.031*az-.065*el)+.106*smoothstep(24.,70.,-el);
 c+=vec3(1.,.645,.436)*tableLight*smoothstep(6.,39.,-el);
 c*=1.-.63*block(a,vec2(6.,-4.),vec2(25.,4.),3.);
 c+=vec3(.71,.827,1.)*(2.3*windowPane(a,-53.,19.,22.,28.)+1.45*windowPane(a,54.,26.,13.,37.)
    +1.23*windowPane(a,146.,7.,19.,40.)+.5*windowPane(a,103.,-27.,36.,13.));
 c+=vec3(.927,.956,1.)*(1.5*block(a,vec2(-87.,12.),vec2(3.,52.),1.7)
    +2.7*block(a,vec2(-19.,8.),vec2(2.,25.),.92)+.56*block(a,vec2(90.,42.),vec2(6.,29.),1.8)
    +.69*block(a,vec2(33.,-32.),vec2(15.,4.),1.2)
    +.72*block(a,vec2(-110.,-24.),vec2(30.,8.),3.));
 c+=vec3(.76,.82,.94)*(.7*block(a,vec2(3.,60.),vec2(49.,7.),2.)+.25*smoothstep(66.,83.,el));
 c+=vec3(1.,.45,.176)*(.81*block(a,vec2(20.,15.),vec2(6.,22.),6.)+.36*block(a,vec2(-131.,5.),vec2(17.,22.),4.));
 gl_FragColor=vec4(c,1.);
}`;
