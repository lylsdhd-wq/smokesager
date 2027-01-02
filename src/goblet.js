// 杯壁、银胎和液面共用一把尺。tools/village/goblet.py 从原片导出轮廓和金属浮雕采样。
import * as THREE from "three";
import { gunzipSync } from "three/addons/libs/fflate.module.js";
import { finish } from "./metal.js";
import { add } from "./silversmith.js";
import { mountings, sampler } from "./goblet-silver.js";
import { thin } from "./goblet-thin.js";
import { decoded, own } from "./store.js";
import { color, gather } from "./tex.js";

const unit=.013, lip=890;
// 与 tools/village/goblet_mesh.py 的 export 对应，单位为厘米。
async function read(bytes) {
  if(typeof DecompressionStream==="function") {
    const stream=new Response(bytes).body.pipeThrough(new DecompressionStream("gzip"));
    bytes=await new Response(stream).arrayBuffer();
  } else {
    // 旧版 WebKit 直接用打进 app.js 的解压器，离线时不额外取文件。
    bytes=gunzipSync(new Uint8Array(bytes)).buffer;
  }
  const n=new DataView(bytes).getUint32(0,true);
  const {parts,meshes:layout,profile,captures,line}=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,n)));
  let cursor=4+n;
  function take(Type,count,channels=1) {
    const data=new Type(bytes,cursor,count*channels);
    // 与 goblet.py 的差分互逆，原位宽加法自动回绕，不改变纹理、顶点或索引精度。
    for(let j=channels;j<data.length;j++) data[j]+=data[j-channels];
    cursor+=data.byteLength;
    return data;
  }
  for(const p of Object.values(parts)) p.data=take(Uint8Array,p.w*p.h,p.channels);
  cursor=Math.ceil(cursor/4)*4;
  const meshes={};
  for(const [name,{n,i}] of Object.entries(layout)) {
    const geo=new THREE.BufferGeometry();
    const position=Float32Array.from(take(Int16Array,n,3),x=>x/2400);
    geo.setAttribute("position",new THREE.BufferAttribute(position,3));
    geo.setAttribute("uv",new THREE.BufferAttribute(take(Uint16Array,n,2),2,true));
    geo.setAttribute("normal",new THREE.BufferAttribute(take(Int8Array,n,3),3,true));
    geo.setAttribute("patina",new THREE.BufferAttribute(take(Uint8Array,n),1,true));
    geo.setIndex(new THREE.BufferAttribute(take(Uint16Array,i),1));
    meshes[name]=geo;
  }
  for(const [name,{n,relief}] of Object.entries(layout)) {
    if(relief) meshes[name].setAttribute("relief",new THREE.BufferAttribute(take(Uint8Array,n,relief),relief,true));
  }
  const complete=["outer","inner","wine","stem","foot","plinth","apron","cross","drops"].every(k=>meshes[k]);
  if(cursor!==bytes.byteLength || !complete || !(line>412 && line<lip) || !profile?.length || captures?.length !== 8 || !parts.glass ||
      !["stem","foot","apron","cross","plinth","inner","window","claret","shoulder","low"].every(k=>parts[k])) throw Error("酒杯模型数据不全");
  const inner=profile.filter((_,i)=>i%2===1), wall=y=>y<inner[0][1]*unit?0:radiusAt(inner,y/unit)*unit;
  for(const k of ["stem","apron","cross","drops"]) thin(meshes[k],wall);
  return {parts,meshes,profile,captures,line};
}
export async function loadGoblet() {
  const [data, atlas] = await gather([
    decoded(own("goblet.bin"),read), color("goblet-silver",{srgb:false,aniso:1}),
  ]);
  return { ...data, atlas };
}

function radiusAt(profile,y) {
  for(let i=1;i<profile.length;i++)if(profile[i][1]>=y) {
    const [a,b]=profile[i-1],[c,d]=profile[i];
    return a+(c-a)*(y-b)/(d-b);
  }
  return profile.at(-1)[0];
}

// 原片为显示色，场景最后还会做反差和中性灰映射。在写入线性光照缓冲前反解暗部。
const colorTransform=`
  vec3 lightSpace(vec3 rgb) {
    vec3 x=mix(vec3(dot(rgb,vec3(.30,.59,.11))),rgb,.9434);
    x=clamp(x-.16*x*(1.-x)*(2.*x-1.),0.,1.);
    x=mix(x/12.92,pow((x+.055)/1.055,vec3(2.4)),step(.04045,x));
    float k=max(.0,min(x.x,min(x.y,x.z)));
    float offset=k<.04?sqrt(k*.16)-k:.04;
    return (x+offset)*(.875+.219*smoothstep(.75,1.,x.x));
  }`;

function glass(env,inside,line,width,swatch,lighting,shoulder) {
  const m=new THREE.MeshStandardMaterial({color:0x350605,roughness:.137,metalness:0,
    envMap:env,envMapIntensity:.15,transparent:true,depthWrite:!inside});
  // 以杯口和酒面为基准，按视线和曲面法线读取不同方向的玻璃反光。液面单独绘制。
  const material=finish(m,{key:inside?"garnet-in":"garnet-out",from:1.04,to:1.35,
    vpars:"varying vec3 vEye,vN;",
    vertex:"vEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz; vN=normal;",
    pars:colorTransform+`
    uniform sampler2D uGlass,uLight,uShoulder;
    varying vec3 vEye,vN;
    // 原片酒面在 624。保留杯唇和上半束窗光的位置，向下延续干杯壁到实际液面。
    const float fill=${line.toFixed(5)};
    float photoHeight(float h) {
      float f=clamp((775.-h)/(775.-fill),0.,1.);
      return h+(624.-fill)*f*f;
    }
    // RGB 为酒面上方的透射与反射，A 为下方被吸收后仍可见的反光。
    vec4 wallLight(float sector,float az,float h) {
      vec2 size=vec2(textureSize(uGlass,0));
      float rows=size.y/6.;
      float u=.5+.5*(1.-1./size.x)*clamp(az/.993,-1.,1.);
      float t=h>fill ? (885.-photoHeight(h))/261. : 1.-(fill-h)/137.;
      float v=(4.5+(rows-9.)*clamp(t,0.,1.)+rows*sector)/size.y;
      return texture2D(uGlass,vec2(u,v));
    }
${inside?`    // 内壁在斜俯和俯视下透出不同的窗光和酒色。先算好放着，两条路都用它。
    vec3 within;
    void innerLight(float az,float high,float side,float elev,float tilt) {
      vec2 wallUV=vec2(.5+.5*az,clamp((886.-photoHeight(vPos.y/.013))/261.,0.,1.));
      vec2 size=vec2(textureSize(uGlass,0));
      vec4 values=texture2D(uGlass,(.5+wallUV*(size-1.))/size);
      float second=smoothstep(.055,.451,side);
      vec2 glow=mix(values.rg,values.ba,second);
      vec4 low=texture2D(uLight,wallUV);
      vec2 warm=mix(low.rg,low.ba,smoothstep(.405,.652,elev));
      float lipGlow=1.-smoothstep(.075,.74,high);
      vec3 amber=vec3(glow,glow.y*(.884+.177*lipGlow));
      amber+=vec3(-.017,.018,.029)*lipGlow;
      amber.x*=1.-.135*second;
      within=mix(vec3(warm,.554*warm.y),amber,tilt);
    }
    // 隔着外壁看内壁，只透过来不到百分之二，颗粒和反光都看不出来，给个底色就够。从杯口直接看到的照旧全算。
    bool behindWall() {
      const float top=${(lip*unit-.12).toFixed(5)};
      vec2 facing=normalize(vEye.xz+vec2(.00001)),axis=normalize(vPos.xz+vec2(.00001));
      float elev=atan(vEye.y-5.785,length(vEye.xz));
      innerLight(dot(axis,vec2(facing.y,-facing.x)),(${(lip*unit).toFixed(5)}-vPos.y)/(${(lip*unit).toFixed(5)}-fill*.013),facing.x,elev,smoothstep(.63,1.073,elev));
      vec3 I=normalize(vPos-vEye);
      vec2 h=-I.xz; float l=max(length(h),.00001),q=dot(vPos.xz,h)/l;
      float leave=sqrt(max(0.,q*q+5.9-dot(vPos.xz,vPos.xz)))-q; // 视线水平走多远才出杯子
      float c=clamp(dot(-I,normalize(vN)),0.,1.);
      if(vPos.y>top || vPos.y-leave*I.y/l>top || c<.3) return false; // 轮廓边上外壁未必盖得严，也照旧
      gl_FragColor=vec4(lightSpace(within)*mix(.67,1.,smoothstep(.02,.159,c)),clamp(.982+.345*pow(1.-c,5.)+.0148,.0,.999));
      return true;
    }`:""}
    // 两张补拍中，低机位的窗光透过杯壁，在背光面留下窄的金红反射。
    vec3 windowThrough(float az,float high,float side,float grain) {
      float broad=smoothstep(.56,.847,side);
      float center=mix(.108,.102,broad)+.077*high;
      float tilt=high-mix(.664,.267,broad);
      float line=(az-center+.027*(mn3(vPos*5.9)-.5))/.038;
      float glint=exp(-line*line-tilt*tilt*mix(71.,15.,broad));
      glint*=1.1-.19*broad+.47*(mn3(vPos*15.)-.5)+.22*grain;
      float edgeLight=exp(-pow(abs(az+.85+.228*high)/.040,2.))*exp(-1.67*high);
      float cloud=.128*(mn3(vPos*3.2)-.5)+.083*(mn3(vPos*10.7)-.5);
      vec3 red=mix(vec3(.564,.326,.316),vec3(.705,.188,.139),clamp(high,.0,1.));
      red+=vec3(.122,.052,.037)*(1.-broad)*exp(-pow(abs(high-.61)/.296,2.));
      red*=1.-.221*az*az-.145*pow(abs(az),6.)-.079*az-.35*exp(-high*15.);
      red+=vec3(.36,.339,.141)*glint+vec3(.085,.05,.029)*exp(-line*line*.123-tilt*tilt*3.6);
      red+=vec3(.049,.022,.018)*exp(-pow(abs(high-.466)/.26,2.));
      red+=vec3(.083,.086,.094)*exp(-pow(abs(az+.77)/.25,2.)-high*3.5);
      red+=vec3(.978,1.34,1.39)*(1.-broad)*edgeLight;
      return red*(1.+grain*.047+cloud);
    }
    `,after:`
    vec3 I=normalize(vPos-vEye),N=normalize(vN);
    float c=clamp(dot(-I,N),0.,1.);
    float fres=.041+.959*pow(1.-c,5.);
    float level=fill*.013, rim=${(lip*unit).toFixed(5)};
    vec3 ray=refract(I,N,.655);
    vec3 p=vPos+ray*.074/max(.31,-dot(ray,N));
    float d=(level-p.y)/(abs(I.y)<.001?.001:I.y);
    // 射线穿过液面范围的远端高度。由此判定湿区，避免近侧接触点一圈明线。
    float above=smoothstep(.0,.051,(vEye.y-level)/max(.001,length(vEye.xz)));
    float span=max(.0001,dot(I.xz,I.xz));
    float mid=max(0.,-dot(p.xz,I.xz)/span);
    float closest=length(p.xz+mid*I.xz);
    float width=${width.toFixed(5)};
    float leave=mid+sqrt(max(0.,width*width-closest*closest)/span);
    float frontWet=1.-smoothstep(-.024,.035,p.y-level+.431*max(0.,I.y));
    float distant=1.-smoothstep(-.10,.122,p.y+I.y*leave-level);
    float wet=mix(frontWet,distant,above*(1.-smoothstep(width-.11,width+.21,closest)));
    float band=1.-smoothstep(.014,.1,rim-vPos.y);
    vec2 facing=normalize(vEye.xz+vec2(.00001));
    vec2 axis=normalize(vPos.xz+vec2(.00001));
    float az=dot(axis,vec2(facing.y,-facing.x));
    float high=(rim-vPos.y)/(rim-level);
    float elev=atan(vEye.y-5.785,length(vEye.xz));
    float tilt=smoothstep(.63,1.073,elev);
    float grain=mn3(vPos*77.)-.5;
    float fine=mn3(vPos*153.)-.5;
    float edge=smoothstep(.36,.97,abs(az));
    vec3 pigment;
    ${inside?"pigment=within;":`{
      float h=vPos.y/.013;
      // 正面两组窗光略有错位。先把高光的中心配准，再在两个角度之间平滑移动。
      float second=smoothstep(.038,.066,-facing.x)*(.46+.54*(1.-smoothstep(.19,.35,elev)));
      float shift=.078*exp(-pow(abs(az-.328)/.245,2.))-.011*exp(-pow(abs(az+.78)/.165,2.));
      shift+=.033*(1.-smoothstep(.31,.84,high))*exp(-pow(abs(az-.82)/.136,2.));
      vec4 a=wallLight(0.,az+shift*second,h);
      vec4 b=second>0. ? wallLight(1.,az-shift*(1.-second),h) : a; // 占比是零的反光不去取，下面也一样
      // 高度决定了通过酒液的光程，窗光还和绕杯角有关。正对银花时红玻璃
      // 保留正面那一束暖光，至侧面再逐渐换入暗光。
      float central=1.-smoothstep(.19,.695,abs(facing.x));
      float angle=elev-.083*central;
      vec2 mixAt=vec2(smoothstep(.17,.405,angle),smoothstep(.406,.653,elev));
      vec4 forward=mix(a,b,second);
      if(mixAt.x>0.) forward=mix(forward,wallLight(2.,az,h),mixAt.x);
      if(mixAt.y>0.) forward=mix(forward,wallLight(3.,az,h),mixAt.y);
      float viewAz=atan(facing.x,facing.y);
      float narrowLight=1.-smoothstep(.218,.735,abs(viewAz-.81));
      float reverse=smoothstep(.857,.939,facing.x)*(1.-smoothstep(.15,.378,elev))
        *(1.-smoothstep(1.46,1.92,viewAz));
      float inverseLight=1.-smoothstep(-.016,.126,elev);
      vec4 measured=forward;
      if (reverse>0.) {
        float slide=.36*exp(-pow(abs(az-.39+.36*inverseLight)/.485,2.));
        vec4 r0=wallLight(4.,az+inverseLight*slide,h);
        vec4 r1=wallLight(5.,az-(1.-inverseLight)*slide,h);
        measured=mix(measured,mix(r0,r1,inverseLight),reverse);
        float backlit=1.-smoothstep(-.09,.25,p.y-level);
        wet=mix(wet,backlit,reverse*inverseLight*(1.-above));
      }
      float lower=narrowLight*(1.-reverse)*(1.-smoothstep(.0,.162,elev));
      vec3 raw=measured.rgb;
      float crown=1.-smoothstep(.018,.517,high);
      raw*=1.+(.045+(.037+.063*edge)*crown)*(1.-.673*mixAt.x);
      raw+=vec3(.021,.021,.023)*crown*(1.-mixAt.x);
      raw*=1.-.094*reverse*inverseLight;
      raw+=vec3(.067,.093,.102)*smoothstep(.39,.78,raw.g);
      if (lower>0.) raw=mix(raw,windowThrough(az,high,facing.x,grain),lower);
      float azimuth=atan(az,dot(axis,facing));
      vec3 rich=vec3(0.);
      if(tilt>0.) {
        vec2 shoulderUV=vec2(.5+azimuth/4.92,(887.-h)/363.);
        vec4 swatch=texture2D(uShoulder,clamp(shoulderUV,.002,.998));
        vec2 rg=mix(swatch.rg,swatch.ba,smoothstep(.055,.451,facing.x));
        rich=vec3(rg,rg.g*.915);
        raw=mix(raw,rich,tilt);
      }
      // 只有相机高于液面，才能隔着前壁看到酒面远侧的一圈亮边。
      vec2 hit=(p+d*I).xz/${width.toFixed(5)};
      vec2 xy=vec2(dot(hit,vec2(facing.y,-facing.x)),dot(hit,facing));
      vec4 beam=texture2D(uLight,clamp(.5+.5*xy,.001,.999));
      float through=smoothstep(.17,.405,elev);
      float flux=mix(mix(mix(beam.x,beam.y,through),beam.z,mixAt.y),beam.w,reverse);
      float film=above*smoothstep(-.046,.097,p.y-level);
      float meniscus=exp(-pow(abs(high-.978)/.056,2.));
      vec3 claret=vec3(.963,.333,.251)*measured.a;
      claret+=vec3(.038,.003,.002)*(1.-mixAt.x)*meniscus;
      claret+=vec3(.004,.048,.091)*reverse*inverseLight;
      vec3 tintRay=mix(vec3(.986,.291,.209),vec3(1.,.216,.147),mixAt.x)*flux;
      tintRay+=vec3(.006,.006,.005)*mixAt.x;
      float spec=smoothstep(.59,.95,raw.r);
      float lateral=smoothstep(.49,.86,az);
      vec3 specularTint=vec3(.201,.148,.122)+vec3(.389,.233,.367)*lateral*raw.g;
      tintRay+=specularTint*second*(1.-mixAt.x)*spec;
      tintRay+=vec3(-.262,.089,.107)*reverse*max(0.,flux-.161);
      tintRay+=raw*.169*reverse*spec;
      claret=mix(claret,tintRay,film);
      // 暗部仍能看到透过酒红玻璃的金色反光，随高光延伸到液面以下。
      float glow=smoothstep(.127,.518,claret.r);
      claret+=mix(vec3(-.017,-.017,-.013),vec3(.027,.133,.084),glow)
        *(1.-mixAt.x)*(1.-reverse)*(1.-.84*lateral*(1.-film));
      if(lower>0.) claret=mix(claret,vec3(.126,.053,.073)+vec3(.036,.021,.017)*edge+vec3(.021,.016,.012)*(mn3(vPos*2.9)-.5),lower);
      pigment=mix(raw,mix(claret,rich,tilt),wet);
      pigment+=vec3(.021,.003,.002)*meniscus*wet*(1.-tilt)*(1.-lower);
      pigment*=1.-.25*(1.-smoothstep(.008,.19,pigment.r))*mixAt.x*(1.-tilt);
      pigment*=1.-.038*tilt*(1.-smoothstep(1.,1.45,abs(azimuth)));
    }`}
    float micro=grain*(.061+.105*smoothstep(.15,.64,pigment.r))+.071*fine;
    micro*=mix(.37,1.,smoothstep(.0,.146,elev));
    pigment*=1.+micro;
    // 原片在正面窗光中能看清细颗粒。颗粒随杯身转，远看或快速转动时消隐。
    float pixel=max(length(dFdx(vPos)),length(dFdy(vPos)));
    float detail=(1.-smoothstep(.018,.056,pixel))*(.37+.63*uCalm);
    detail*=smoothstep(.051,.151,elev)*(1.-smoothstep(.221,.419,elev))*(1.-smoothstep(.71,.938,facing.x));
    float sparkle=smoothstep(.224,.635,pigment.r*(1.+.82*wet));
    float frost=mix(1.-.514*smoothstep(.038,.066,-facing.x),1.3,wet);
    sparkle*=frost;
    sparkle*=1.-smoothstep(.825,1.,pigment.g)*.58;
    pigment+=(.151*grain+.094*fine)*sparkle*detail;
    vec3 tint=lightSpace(pigment);
    float cut=smoothstep(.02,.159,c);
    tint*=mix(.67,1.,cut)*(1.-.57*band);
    vec3 shine=outgoingLight/(1.+outgoingLight*3.);
    float absorb=1.-.713*(1.-smoothstep(.038,.141,pigment.r))*wet;
    outgoingLight=tint+absorb*(shine*(.033+.04*tilt)+fres*vec3(.034,.011,.009));
    float rimLight=pow(max(0.,dot(normalize(-I+vec3(.38,.49,.26)),N)),124.);
    float polish=.021+.169*tilt*max(0.,N.y);
    float sideGlimmer=pow(abs(az),8.)*(1.-smoothstep(.016,.04,abs(rim-vPos.y)));
    float rimWindow=exp(-pow(abs(az+.6)/.132,2.))*smoothstep(.2,.54,elev);
    outgoingLight+=vec3(.99,.916,.885)*band*(rimLight*.59+polish*(.127+.079*grain)
      +(.053*sideGlimmer+.14*rimWindow)*max(0.,N.y));
    diffuseColor.a=clamp(.982+.011*wet+.12*band+.36*fres,.0,.999);
`});
  const base=material.onBeforeCompile;
  material.onBeforeCompile=shader=>{
    base(shader);
    // 内壁隔着外壁只透过来不到百分之二，细颗粒和反光看不出来，只算底色。从杯口直接看到的那一块照旧全算。
    if(inside) shader.fragmentShader=shader.fragmentShader.replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\n if(behindWall()) return;");
    shader.uniforms.uGlass={value:swatch};
    shader.uniforms.uLight={value:lighting||swatch};
    shader.uniforms.uShoulder={value:shoulder||swatch};
  };
  material.addEventListener("dispose",()=>{swatch.dispose();lighting?.dispose();shoulder?.dispose();});
  return material;
}

function cellar(g,env,level,width,surface,windowLight) {
  const wave={value:new THREE.Vector4(0,0,10,0)};
  // 杯壁处有一圈弯月面。用酒自身的法线折弯窗光，不往酒上画圆圈。
  const material=finish(new THREE.MeshStandardMaterial({
    color:0x150204,metalness:0,roughness:.07,envMap:env,envMapIntensity:1.16,
  }),{key:"claret",from:.6,to:1.23,
    vpars:"varying vec3 slopeX,slopeZ,localEye;",
    vertex:"localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz; slopeX=normalMatrix[0]; slopeZ=normalMatrix[2];",
    pars:colorTransform+"uniform vec4 uWave;uniform sampler2D uWindow; varying vec3 slopeX,slopeZ,localEye;",shade:`
    vec2 p=vPos.xz-uWave.xy;
    float d=max(.001,length(p)), t=uWave.z, x=d-4.3*t;
    float dy=exp(-1.96*t-2.55*x*x)*sin(14.*x)*uWave.w*smoothstep(0.,.17,d);
    vec2 slope=dy*p/d;
    normal=normalize(normal-slopeX*slope.x-slopeZ*slope.y);`,
    after:`
    float width=${width.toFixed(5)};
    float r=length(vPos.xz)/width;
    vec3 eye=normalize(vViewPosition);
    vec2 facing=normalize(localEye.xz+vec2(.00001));
    vec2 right=vec2(facing.y,-facing.x);
    vec2 loc=vPos.xz/width;
    float elevation=atan(localEye.y-5.785,length(localEye.xz));
    float reflection=smoothstep(.735,1.08,elevation);
    // 波面法线同时扰动两组实测反光，液面静下来后不再有同心圆。
    vec2 distorted=loc+.24*slope;
    vec2 uv=vec2(dot(distorted,right),dot(distorted,facing));
    float second=smoothstep(.055,.451,facing.x);
    uv.y+=clamp((mix(1.123,1.149,second)-elevation)*.22,-.15,.16);
    vec4 sampleLight=texture2D(uWindow,.5+.5*(1.-1./float(textureSize(uWindow,0).x))*clamp(uv,-1.,1.));
    vec2 rg=mix(sampleLight.rg,sampleLight.ba,second);
    float amber=smoothstep(.044,.36,rg.x-rg.y)*(1.-smoothstep(-.28,.21,uv.x));
    vec3 glint=lightSpace(vec3(rg,rg.y*(.982-.39*amber)));
    float pulse=clamp(dot(normal,eye),.0,1.);
    vec3 tint=vec3(.0033,.00077,.00084)+vec3(.015,.0008,.0014)*smoothstep(.73,1.,r);
    outgoingLight=outgoingLight*.049+mix(tint,glint,reflection)+max(0.,dy)*vec3(.155,.077,.069);
    outgoingLight+=vec3(.013,.002,.002)*pow(1.-pulse,3.);
    outgoingLight+=vec3(.004,.002,.001)*smoothstep(.913,.997,r)*reflection;
`});
  const previous=material.onBeforeCompile;
  material.onBeforeCompile=shader=>{previous(shader);shader.uniforms.uWave=wave;shader.uniforms.uWindow={value:windowLight};};
  material.addEventListener("dispose",()=>windowLight.dispose());
  add(g,surface,material,0,0,0,"village-wine");
  return {
    level, width, mouth:124*unit,
    ripple(x,z,amplitude) { wave.value.set(x,z,0,amplitude); },
    step(dt) { wave.value.z=Math.min(3,wave.value.z+dt); },
    clear() { wave.value.set(0,0,3,0); },
  };
}

export function goblet(g,th,env,data) {
  const {parts,meshes,profile,line}=data;
  // 内壁与导出酒液用同一组环，弯月面紧贴内壁、略留压缩余量。
  const inner=profile.filter((_,i)=>i%2===1);
  const width=(radiusAt(inner,line)-6.6)*unit;
  g.name="village-goblet";
  add(g,meshes.inner,glass(env,true,line,width,sampler(parts.inner),sampler(parts.low)),0,0,0,"village-cup-inner").renderOrder=0;
  add(g,meshes.outer,glass(env,false,line,width,sampler(parts.glass),sampler(parts.claret),sampler(parts.shoulder)),0,0,0,"village-cup").renderOrder=4;
  const wine=cellar(g,env,line*unit,width,meshes.wine,sampler(parts.window));
  wine.radius=y=>Math.max(wine.mouth,unit*(radiusAt(inner,y/unit)-6.5));
  mountings(g,env,data,colorTransform);
  Object.assign(g.userData,{wine,r:157*unit,reach:207*unit,rim:lip*unit,tall:lip*unit,floor:405*unit});
}
