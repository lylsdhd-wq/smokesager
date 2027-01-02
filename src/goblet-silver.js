// 模型在 Blender 内成形。这里直接取求值后的三角面、法线、UV、各处的氧化深浅。
// 杯底到银托是一个连续网格。按材质拆批，接缝处使用相同的顶点和法线。
import * as THREE from "three";
import { finish } from "./metal.js";
import { add, joint } from "./silversmith.js";
import { pick } from "./goblet-thin.js";

export function sampler(part) {
  const map=new THREE.DataTexture(part.data,part.w,part.h,part.channels===4?THREE.RGBAFormat:THREE.RedFormat);
  map.magFilter=THREE.LinearFilter; map.minFilter=THREE.LinearMipmapLinearFilter;
  map.generateMipmaps=true;
  // 银饰的 UV 沿实体表面展开。玻璃的反光是按视角取样，剪影处横向导数会为零，
  // 在 WebKit 上强制各向异性过滤会让这几列变黑。
  map.anisotropy=part.channels===1 ? 4 : 1;
  map.needsUpdate=true;
  return map;
}

function chased(env,part,key,baseMap) {
  const flower=key==="cross", cradle=key==="apron";
  const map=sampler(part);
  const mat=new THREE.MeshStandardMaterial({
    color:0xffffff,map,metalness:1,roughness:.26,
    envMap:env,envMapIntensity:.84
  });
  const material=finish(mat,{key:"silver-cup-"+key,from:.72,to:1.3,
    vpars:"attribute float patina; varying float vFace;",
    vertex:"vFace=patina;",
    pars:"varying float vFace;"+(key==="stem"?"uniform sampler2D uBase;":""),
    shade:`
      float tarnish=mn3(vPos*9.12), grit=mn3(vPos*62.)-.50;
      float grey=diffuseColor.r;
      float silverMask=1.;
      ${flower?`
        float castEdge=smoothstep(.08,.86,vFace);
        grey=mix(.20+.16*tarnish,grey,castEdge);
        silverMask=castEdge;`:cradle?`
        float reach=smoothstep(5.1,5.82,vPos.y);
        grey=mix(.163+.044*tarnish,grey,reach);
        grey+=.091*(tarnish-.5);
        grey=mix(grey,grey*1.16-.042,reach);
        grey=mix(.24+.063*tarnish,grey,vFace);
        silverMask=vFace;`:key==="stem"?`
        grey=mix(.163+.044*tarnish,grey,smoothstep(.0,.029,vMapUv.y));
        float root=1.-smoothstep(.273,.526,vPos.y);
        float plate=texture2D(uBase,.5+vPos.xz/4.082).r*(.89+.32*grit+.12*tarnish);
        grey=mix(grey,plate,root);`:key==="plinth"?`
        grey*=.89+.32*grit+.12*tarnish;`:`
        grey=.01+grey*1.014;
        grey=mix(.106+.035*tarnish,grey,smoothstep(.0,.16,vMapUv.y));`}
      grey=clamp(grey+.032*grit,.0,1.);
      ${flower||cradle?`
        grey=clamp(1.074*grey-.032,0.,1.);`:""}
      diffuseColor.rgb=vec3(.78,.764,.71)*(.38+.62*silverMask);
      roughnessFactor=clamp(.417-.265*grey+.093*grit,.124,.551);
      normal=normalize(normal+vec3(grit*.051,.041*(tarnish-.50),0.));`,
    after:`
      vec3 light=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.26,.61,.13))),.66);
      light=light/(1.+.32*light);
      float img=pow(grey,2.22)+.028*smoothstep(.04,.25,grey)+.006;
      vec3 base=img*vec3(1.021,.991,.889)*(.96+.155*grit+.075*tarnish);
      float k=(.036+.155*grey)*(.31+.69*silverMask);
      ${flower||cradle?`
        // 外翻的卷边在斜光下露出亮面。高光在金属上走，氧化斑的位置固定。
        vec3 refl=reflect(-normalize(vViewPosition),normal);
        float box=pow(max(0.,dot(refl,normalize(vec3(.9,.45,-.13)))),32.)
          +.81*pow(max(0.,dot(refl,normalize(vec3(-.865,.44,.24)))),38.);
        base+=vec3(.54,.502,.413)*box*mix(.068,.91,grey)*silverMask;
        k+=.04*grey;`:""}
      ${cradle||key==="stem"?`
        float neck=smoothstep(3.57,4.37,vPos.y)*(1.-smoothstep(5.,5.8,vPos.y));
        k+=.13*neck;
        float roll=pow(abs(dot(reflect(-normalize(vViewPosition),normal),normalize(vec3(.91,.16,-.328)))),12.);
        base+=vec3(.062,.058,.052)*roll*neck;
        float foot=1.-smoothstep(.273,.526,vPos.y);
        k*=mix(1.,.32,foot);
        base*=mix(1.,.75+.44*grit+.28*tarnish,foot);
      `:key==="plinth"?`
        k*=.32;
        base*=.75+.44*grit+.28*tarnish;
      `:key==="foot"?`
        k*=.66;
      `:""}
      outgoingLight=base*${flower?".925":cradle?".835":key==="stem"?".858":".832"}+light*k;
      ${flower?`outgoingLight*=mix(.72,1.,castEdge);`:""}
      ${cradle?`
        float border=1.-smoothstep(.11,.42,abs(normal.z));
        vec3 dir=normalize(reflect(-normalize(vViewPosition),normal));
        float spark=pow(max(.0,dot(dir,normalize(vec3(-.21,.58,.66)))),44.);
        float fringe=pow(abs(dot(dir,normalize(vec3(.74,.27,-.34)))),31.);
        float turn=smoothstep(5.73,6.64,vPos.y)*smoothstep(.47,.85,abs(normalize(vPos.xz).x));
        float polished=turn*pow(1.-abs(normal.z),3.);
        outgoingLight+=vec3(.87,.812,.73)*((.53*spark+.46*fringe)*(.16+.88*grey)*vFace
          +turn*grey*grey*.18+polished*(.14+.29*grey)*vFace);
        outgoingLight*=mix(.28,1.,vFace)*(.90+.19*border);
        // 侧面纹样是实铸的，利用起伏和光源的窄反射区分翻边、绞筋和底面。
        float medal=smoothstep(.657,.91,abs(normalize(vPos.xz).x))*smoothstep(5.52,6.28,vPos.y);
        float glint=pow(max(.0,dot(dir,normalize(vec3(.281,.896,.35)))),62.)
          +.89*pow(max(.0,dot(dir,normalize(vec3(-.40,.054,.918)))),81.);
        outgoingLight+=vec3(.98,.946,.838)*medal*glint*(.11+.36*grey)*vFace;
        outgoingLight*=1.+medal*(.08+.18*grit+.083*(tarnish-.5));`:""}`});
  if(key==="stem") {
    const init=material.onBeforeCompile;
    material.onBeforeCompile=shader=>{init(shader);shader.uniforms.uBase={value:baseMap};};
  }
  return material;
}

function beads(env) {
  const metal=new THREE.MeshStandardMaterial({color:0xb0aca3,roughness:.24,metalness:1,envMap:env,envMapIntensity:1.17});
  return finish(metal,{key:"goblet-drops",from:.66,to:1.2,
    vpars:"attribute float patina; varying float vFace;",vertex:"vFace=patina;",pars:"varying float vFace;",
    after:`
      float grit=mn3(vPos*57.);
      float row=smoothstep(1.52,1.93,vPos.z)*(1.-smoothstep(.81,1.04,abs(vPos.x)));
      float middle=row*(1.-smoothstep(.11,.21,abs(vPos.x)));
      float drop=middle*(1.-smoothstep(5.843,5.889,vPos.y));
      float oxide=mn3(vPos*12.83);
      vec3 wear=vec3(oxide,grit,mn3(vPos.zxy*18.49))-.5;
      vec3 worn=normalize(normal+row*wear*vec3(.142,.128,.074));
      vec3 burnished=reflect(-normalize(vViewPosition),worn);
      float sheen=pow(max(0.,dot(normal,normalize(vec3(-.29,.51,.76)))),17.);
      float band=pow(max(0.,1.-abs(dot(normal,normalize(vec3(.21,.97,.001))))),4.6);
      float polish=mix(.39,.69,smoothstep(5.85,7.59,vPos.y));
      vec3 fleck=vec3(1.,.982,.938)*(.013+.024*grit+sheen*.87+band*.092);
      float tip=1.-smoothstep(6.55,7.18,vPos.y);
      vec3 reflection=reflect(-normalize(vViewPosition),normal);
      float ray=pow(max(0.,dot(reflection,normalize(vec3(-.4,.92,.165)))),11.);
      // 两道窗光分别压在珠腰和末端的斜面。末珠从指尖后转出时仍保留窄亮条。
      float ribbon=exp(-10.3*abs(reflection.y+.17))*(.42+.51*max(.0,reflection.z));
      float line=exp(-12.5*abs(reflection.x-.28))*smoothstep(-.33,.38,reflection.z);
      vec3 glimmer=vec3(.013,.012,.012)+vec3(.59,.56,.51)*(ray+.86*ribbon+.25*line);
      vec3 links=polish*(outgoingLight*.32+fleck*vFace)+glimmer*(.69+.46*tip);
      // 垂链的左上方映窗，水滴上沿着棱脊收成窄亮边，槽内和接头留着氧化银的黑色。
      float broad=pow(max(.0,dot(burnished,normalize(vec3(-.61,.58,.61)))),11.);
      float small=pow(max(.0,dot(burnished,normalize(vec3(-.51,.62,.60)))),54.);
      float opposite=pow(max(.0,dot(burnished,normalize(vec3(.81,.16,.26)))),25.);
      float fold=exp(-14.6*abs(burnished.x+.58)) * smoothstep(-.26,.74,burnished.z);
      float sheenB=(.56*oxide+.34*grit+.49)*(.26+.74*vFace);
      float bounce=exp(-6.*abs(burnished.y-.38))*(.28+.45*burnished.z);
      float lamp=.15*broad+.89*small+.15*opposite+(.043+.47*drop)*fold+.149*max(.0,bounce);
      vec3 silver=outgoingLight*.071+vec3(1.,.974,.907)*(.014+.009*grit+lamp)*sheenB;
      outgoingLight=mix(links,silver,row);`});
}


// 盘面反侧在照片中有手指和桌布，转动后只让有对应方向的高光留在前面。
// 柄头、卷花和盘面共用轮廓，倒角反光由模型本身提供。
function pedestalShade(key) {
  // 柄和托之间仅因展开方式不同而分批。沿同一条母线，在接头两边
  // 用相同的法线和空间氧化纹反光，等曲面转平再露出银托的压花。
  const shoulder=key==="apron" || key==="stem" ? `{
    float joint=smoothstep(4.69,5.28,vPos.y)*(1.-smoothstep(5.33,5.67,vPos.y));
    if(joint>0.) {
      vec3 ray=reflect(-normalize(vViewPosition),normal);
      float crown=1.-vFace;
      float throat=1.-smoothstep(4.64,5.64,vPos.y);
      float dark=.042+.028*throat+.046*(tarnish-.5)+.017*grit;
      float glint=pow(max(.0,dot(ray,normalize(vec3(-.21,.58,.66)))),39.);
      float east=pow(max(.0,dot(ray,normalize(vec3(-.77,.29,.34)))),17.);
      float west=pow(max(.0,dot(ray,normalize(vec3(.35,-.52,.61)))),27.);
      float polish=pow(max(.0,dot(normal,normalize(vec3(-.33,-.16,.85)))),8.);
      float shine=(.214*glint+.087*east+.046*west+.047*roll)*(.92+1.8*crown);
      shine+=crown*(.031+.187*polish);
      vec3 silver=vec3(.996,.962,.881)*(dark+shine*(.86+.32*tarnish+.4*grit));
      outgoingLight=mix(outgoingLight,silver,joint);
      confidence*=1.-joint;
    }
  }` : "";
  if (key !== "stem" && key !== "plinth" && key !== "foot") return shoulder;
  return `{
    vec2 direction=normalize(uStandEye.xz+vec2(.00001));
    vec2 local=normalize(vPos.xz+vec2(.00001));
    float facing=dot(direction,local);
    float angle=dot(vec2(direction.y,-direction.x),local);
    float aligned=1.-smoothstep(.015,.221,distance(uAxis[0].xyz,uStandEye));
    float above=smoothstep(.55,.86,uStandEye.y);
    float floorLight=smoothstep(-.4,.36,facing)*(1.-above);
    // 两张正片虽机位相近，手持的实物仍有轻微转动。保留较近的反光，避免双边。
    vec3 weight = uWeight*uWeight;
    vec4 glint=finishA*weight.x+finishB*weight.y+finishC*weight.z;
    reflected=mix(reflected,lightSpace(glint.rgb/max(.0001,glint.a)),smoothstep(.004,.11,glint.a));
    ${key==="foot"?`
      // 抛光刃在足沿上端。合并小于像素的反光，远看不跳闪。
      float sigma=sqrt(.00014+.15*pow(fwidth(vPos.y),2.));
      float band=(vPos.y-.146)/sigma;
      float lip=exp(-band*band)*.013/sigma;
      float center=.406+.46*smoothstep(.25,.79,abs(direction.x))-.82*smoothstep(.39,.64,uStandEye.y);
      float glare=.19+1.17*exp(-24.*(angle-center)*(angle-center))
          +.72*exp(-28.*(angle+.829)*(angle+.829));
      float polish=.69+.65*tarnish+.67*grit;
      float sheen=(.005+.216*exp(-12.*(angle-.494)*(angle-.494))+.034*exp(-48.*(angle+.72)*(angle+.72)))*smoothstep(-.26,.23,facing);
      outgoingLight=outgoingLight*.78+vec3(.991,.956,.839)*(lip*glare*smoothstep(-.78,.04,facing)+sheen)*polish;
      confidence*=aligned*floorLight*(.33+.38*smoothstep(.22,.59,abs(direction.x)));`:`
      float edge=length(vPos.xz);
      float plateLight=1.09+.26*above+.39*(1.-smoothstep(.13,.31,uStandEye.y))-.52*exp(-69.*(uStandEye.y-.4)*(uStandEye.y-.4));
      float light=(.94+.22*angle)*(.81+.36*(1.-facing))+.11*above;
      float pool=exp(-2.9*(angle+.55)*(angle+.55));
      light=mix(light,.72+.25*facing+.38*pool,above);
      float gray=mix(grey,.74*grey+.037,above)+max(0.,grey-.20)*above*pool;
      vec3 disk=lightSpace(vec3(1.102,.983,.897)*gray*plateLight*light)*.87+outgoingLight*.16;
      confidence*=aligned*floorLight*(1.-smoothstep(1.679,1.91,edge));
      ${key==="plinth"?`
        outgoingLight=disk;`:`
        float crown=1.-vFace;
        float cap=1.-smoothstep(3.62,5.29,vPos.y);
        vec3 ray=reflect(-normalize(vViewPosition),normal);
        float front=pow(max(.0,dot(ray,normalize(vec3(.31,.47,.68)))),15.);
        float left=pow(max(.0,dot(ray,normalize(vec3(-.77,.29,.34)))),22.);
        float strip=pow(max(.0,dot(ray,normalize(vec3(.85,-.31,.16)))),15.);
        float panel=pow(max(0.,dot(ray,normalize(vec3(.22,.035,.96)))),38.);
        float polish=(.82*front+.83*left+.36*strip+1.02*panel)*(.073+.96*crown);
        polish*=.72+.28*smoothstep(.33,.90,vPos.y);
        float beam=exp(-23.*(angle-.31)*(angle-.31))+.44*exp(-35.*(angle+.57)*(angle+.57));
        float spot=.017+.168*exp(-6.7*(vPos.y-.902)*(vPos.y-.902));
        outgoingLight*=1.-.22*cap;
        outgoingLight+=vec3(.982,.953,.891)*cap*(polish+spot*beam)*(.85+.33*tarnish+.56*grit);
        outgoingLight=mix(disk,outgoingLight,smoothstep(.285,.493,vPos.y));
        float reach=mix(4.14,3.46,smoothstep(.18,.55,abs(uStandEye.x)));
        confidence*=1.-smoothstep(reach-.43,reach,vPos.y);
      `}
    `}
  }${shoulder}`;
}


// 银件在每张原片上的取样区域和深度由导出时的真实网格决定。
// 同一处卷草转到斜光中时，平滑混合最接近的三组实测反光。
function photographicFinish(records, atlas, colorTransform) {
  const lenses = records.map(({ direction, matrix, bounds }, i) => ({
    axis: new THREE.Vector3(...direction), lens: new THREE.Matrix4().set(...matrix),
    frame: new THREE.Vector4(...bounds), d: 0, w: 0,
    // 背侧两张小图的分辨率不到正面的一半。相机离开原机位时应尽早露出真实细雕。
    spread: i === 4 || i === 5 ? .034 : .096,
  }));
  const previous = new THREE.Vector3(), eye = new THREE.Vector3(), inverse = new THREE.Matrix4();
  const uniforms = {
    uStandEye: { value: eye },
    uSilver: { value: atlas },
    uLens: { value: [0,1,2].map(i => lenses[i].lens) },
    uAxis: { value: [0,1,2].map(() => new THREE.Vector4()) }, // 每个机位的朝向，第四个数是侧壁要让掉几成。整帧只有一个值，不用每个像素算
    uCrop: { value: [0,1,2].map(i => lenses[i].frame) },
    uWeight: { value: new THREE.Vector3() },
    uWindowLight: { value: new THREE.Vector2() },
  };
  function orient(renderer, scene, camera, geometry, object) {
    eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(inverse.copy(object.matrixWorld).invert());
    eye.y -= 5.785;
    eye.normalize();
    if (previous.distanceToSquared(eye) < 1e-10) return;
    previous.copy(eye);
    // 补拍是窗前仰视，银件朝观察者的一面在背光里。与玻璃按同一俯仰角过渡。
    const pitch = Math.asin(THREE.MathUtils.clamp(eye.y,-1,1));
    const azimuth = Math.atan2(eye.x, eye.z);
    const window = 1-THREE.MathUtils.smoothstep(Math.abs(azimuth-.81),.218,.735);
    const flank = THREE.MathUtils.smoothstep(Math.sin(azimuth),.857,.939)
      *(1-THREE.MathUtils.smoothstep(azimuth,1.46,1.92));
    uniforms.uWindowLight.value.set(window*(1-flank)*(1-THREE.MathUtils.smoothstep(pitch,0,.162)),
      flank*(1-THREE.MathUtils.smoothstep(pitch,-.016,.126)));
    for (const q of lenses) q.d = q.axis.distanceToSquared(eye);
    lenses.sort((a, b) => a.d - b.d);
    const margin = lenses[3].d;
    let total = 0;
    for (let i = 0; i < 3; i++) {
      const q = lenses[i];
      q.w = (1 - q.d / margin) ** 2 / ((.002 + q.d) * Math.sqrt(.05 + q.d));
      uniforms.uLens.value[i] = q.lens;
      uniforms.uCrop.value[i] = q.frame;
      total += q.w;
      // 斜向拍到的灯光不能拖过侧章。占比随每个机位的夹角连续衰减。
      q.w /= 1 + (q.d / q.spread) ** 1.35;
    }
    uniforms.uWeight.value.set(lenses[0].w, lenses[1].w, lenses[2].w)
      .multiplyScalar(1 / Math.max(total, 1e-9));
    const { x, y, z } = uniforms.uWeight.value, lean = 1 - THREE.MathUtils.smoothstep(x + y + z, .76, 1);
    uniforms.uAxis.value.forEach((v, i) => { const m = lenses[i].lens.elements, l = Math.hypot(m[2], m[6], m[10]); v.set(m[2] / l, m[6] / l, m[10] / l, (1 - THREE.MathUtils.smoothstep(m[6] / l, .52, .88)) * lean); });
  }
  const reflection = colorTransform + `
    uniform vec3 uStandEye;
    uniform sampler2D uSilver;
    uniform mat4 uLens[3];
    uniform vec4 uAxis[3];
    uniform vec4 uCrop[3];
    uniform vec3 uWeight;
    uniform vec2 uWindowLight;
    vec4 exposureAt(vec3 pt,mat4 lens,vec4 crop,vec4 sourceAxis) {
      vec4 q=lens*vec4(pt,1.);
      vec2 uv=q.xy/q.w;
      vec4 light=texture2D(uSilver,clamp(uv,crop.xy,crop.zw));
      // 深度图屏蔽背面、指套和前方银件造成的遮挡。没有可信样本处保留底材。
      vec2 inBounds=step(crop.xy,uv)*step(uv,crop.zw);
      float valid=(1.-smoothstep(.0047,.0179,abs(q.z-light.a)))*inBounds.x*inBounds.y;
      // 投影掠过弯曲银片时不能把剪影外的一行颜色沿侧壁拉长。
      float depth=dot(pt.xz,sourceAxis.xz);
      float angle=depth/max(.00001,length(pt.xz));
      float fall=smoothstep(4.98,5.97,pt.y)*sourceAxis.w;
      valid*=mix(1.,smoothstep(-.04,.31,angle),fall);
      return vec4(light.rgb,1.)*valid;
    }
  `;
  const carving = `
    float sky=vRelief.x, ridge=vRelief.y;
    float lit=sky*sky;
    vec3 reflectionDir=reflect(-normalize(vViewPosition),normal);
    // 宽面反射窗外的天空，亮边只落在起花的圆脊上，沟底由模型的环境遮蔽压暗。
    float panel=pow(max(.0,dot(reflectionDir,normalize(vec3(.49,.69,.79)))),9.);
    float edgeA=pow(max(.0,dot(reflectionDir,normalize(vec3(-.46,.61,.51)))),39.);
    float edgeB=pow(max(.0,dot(reflectionDir,normalize(vec3(.72,.18,.08)))),35.);
    float edgeC=pow(max(.0,dot(reflectionDir,normalize(vec3(.12,-.54,.88)))),38.);
    float show=sky*(.32+.68*sky);
    float bank=(edgeA+.73*edgeB+.43*edgeC)*(.37+.63*ridge);
    float silverFlash=.088*panel*(.23+.77*ridge)+.54*bank;
    outgoingLight*=.37+.66*lit;
    outgoingLight+=vec3(1.,.967,.897)*silverFlash*show*(.62+.38*vFace);
    outgoingLight+=vec3(.033,.032,.03)*lit*ridge*smoothstep(.67,.96,vFace);
  `;
  return (material, key) => {
    const base = material.onBeforeCompile;
    material.onBeforeRender = orient;
    material.onBeforeCompile = shader => {
      base(shader);
      Object.assign(shader.uniforms, uniforms);
      const relief=key==="apron" || key==="cross" || key==="drops";
      if(relief) {
        shader.vertexShader=shader.vertexShader
          .replace("#include <common>", "#include <common>\nattribute vec2 relief; varying vec2 vRelief;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvRelief=relief;");
        shader.fragmentShader="varying vec2 vRelief;\n"+shader.fragmentShader;
      }
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\n" + reflection)
        .replace("#include <opaque_fragment>", `
          ${relief ? carving : ""}
          vec4 finishA=exposureAt(vPos,uLens[0],uCrop[0],uAxis[0])*uWeight.x;
          vec4 finishB=exposureAt(vPos,uLens[1],uCrop[1],uAxis[1])*uWeight.y;
          vec4 finishC=exposureAt(vPos,uLens[2],uCrop[2],uAxis[2])*uWeight.z;
          vec4 exposed=finishA+finishB+finishC;
          vec3 reflected=lightSpace(exposed.rgb/max(.0001,exposed.a));
          float confidence=smoothstep(.012,.933,exposed.a);
          ${relief ? "reflected*=.94+.06*sky;" : ""}
          ${key==="drops"?`
            // 正面右穗的末珠和小叶被手套遮住。按两侧各颗珠心反投左侧相同的部位，
            // 只在右侧缺少有效银面样本时接上，离开正面则用真实棱面反射。
            float matched=row*smoothstep(.19,.30,vPos.x)*(1.-smoothstep(7.06,7.26,vPos.y));
            vec3 paired=vec3(-vPos.x,vPos.yz)+mix(vec3(-.123,.045,.015),vec3(-.133,.055,.015),
              smoothstep(6.78,6.98,vPos.y));
            vec4 peer=exposureAt(paired,uLens[0],uCrop[0],uAxis[0])*uWeight.x
                +exposureAt(paired,uLens[1],uCrop[1],uAxis[1])*uWeight.y;
            float pairedLight=smoothstep(.045,.85,peer.a)*smoothstep(.83,.974,uStandEye.z);
            outgoingLight=mix(outgoingLight,lightSpace(peer.rgb/max(.0001,peer.a)),.89*pairedLight*matched);
            confidence*=1.-middle*(1.-smoothstep(6.928,7.007,vPos.y));`:""}
          ${key==="apron"?`
            // 掠过手指的亮线只到叶缘。越接近两串下的银托，越以实体浮雕为准。
            vec2 plateAxis=normalize(vPos.xz+vec2(.00001));
            float face=1.-smoothstep(.367,.704,abs(plateAxis.x));
            float join=face*smoothstep(.34,.79,plateAxis.y)*(1.-smoothstep(6.18,6.864,vPos.y));
            float low=(1.-smoothstep(5.53,6.05,vPos.y))*smoothstep(5.24,5.42,vPos.y);
            confidence*=1.-.965*max(join,low);
            float struck=join*ridge;
            outgoingLight*=1.+struck*(-.08+.39*grit+.22*(tarnish-.5));
          `:""}
          ${pedestalShade(key)}
          outgoingLight=mix(outgoingLight,reflected,.945*confidence);
          if(uWindowLight.x>0.) { // 只有转到窗前那个角度才有
          vec3 windowRay=reflect(-normalize(vViewPosition),normal);
          float narrow=pow(max(.0,dot(windowRay,normalize(vec3(-.42,.88,-.42)))),22.);
          float amber=pow(max(.0,dot(windowRay,normalize(vec3(.876,.22,-.18)))),28.);
          vec3 bronze=vec3(.0175,.0158,.0167)+outgoingLight*vec3(.134,.105,.093);
          bronze+=vec3(.91,.772,.58)*narrow*(.18+outgoingLight.r*.52);
          bronze+=vec3(.49,.21,.063)*amber*(.27+outgoingLight.r*.33);
          outgoingLight=mix(outgoingLight,bronze,uWindowLight.x); }
          outgoingLight+=vec3(.042,.055,.077)*uWindowLight.y;
          #include <opaque_fragment>`);
    };
  };
}

export function mountings(parent,env,{parts,meshes,atlas,captures},colorTransform) {
  const enamel=photographicFinish(captures,atlas,colorTransform);
  const g=joint(parent,0,0,0,"village-cup-silver");
  let baseMap;
  for(const key of ["foot","plinth","stem","apron","cross","drops"]) {
    const mat=key==="drops"?beads(env):chased(env,parts[key],key,baseMap);
    if(key==="plinth")baseMap=mat.map;
    enamel(mat,key);
    const mesh=add(g,meshes[key],mat,0,0,0,"village-cup-"+(key==="apron"?"socket":key));
    if(meshes[key].userData.thin) mesh.onBeforeRender=pick;
  }
}
