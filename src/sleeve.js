// 日版单盒的塑封，照 tools/village/real/wrap.jpg。膜紧贴着盒子，一圈透明撕带跟银线垂直，离银嘴那头约 28%。单位厘米。
import * as THREE from "three";
import { calm } from "./metal.js";

export const corner=.036, bevel=.030; // 定稿的盒子是硬挺的直角，棱上只磨掉 0.3 毫米
const gap=.003, bandWidth=.20, bandAt=.28;
const clamp=t=>Math.max(0,Math.min(t,1)), smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};

// 撕带把膜断成两截，银嘴那头像个帽，另一头像个套。盒沿集中布点，平面没有褶。
function sleeveGeometry(f,dx,cut){
  const X=f.width/2+gap, Y=f.height/2+gap, Z=f.depth/2+gap, r=corner+gap, b=bevel+gap;
  const nx=dx>0?24:48, ny=8, nz=30, geo=new THREE.BoxGeometry(2,2,2,nx,ny,nz);
  const {position:p,normal:n}=geo.attributes, edge=[0,b*.35,b*.7,r];
  const grid=(steps,width,both)=>Array.from({length:steps+1},(_,i)=>{
    const e=edge.length-1, last=both?steps-e:steps;
    if(i<=e)return edge[i];
    if(both && i>=last)return width-edge[steps-i];
    return r+(width-(both?2:1)*r)*(i-e)/(last-e);
  });
  const gx=grid(nx,X-dx*cut,false), gy=grid(ny,2*Y,true), gz=grid(nz,2*Z,true);
  const round=(v,k,R)=>Math.sign(v)*Math.max(0,Math.abs(v)-k+R);
  for(let i=0;i<p.count;i++){
    const x=dx*(X-gx[Math.round((1-dx*p.getX(i))*nx/2)]), y=gy[Math.round((1+p.getY(i))*ny/2)]-Y, z=gz[Math.round((1+p.getZ(i))*nz/2)]-Z;
    const ex=round(x,X,r), ey=round(y,Y,b), ez=round(z,Z,r), u=Math.max(Math.abs(ex),Math.abs(ez)), len=Math.hypot(ex,ez)||1;
    const ax=ex/len, az=ez/len, out=Math.max(0,u-r+b), h=Math.hypot(out,ey)||1;
    const mx=ax*out/h, my=ey/h, mz=az*out/h;
    p.setXYZ(i,x-ex+ax*(u-out)+b*mx,y-ey+b*my,z-ez+az*(u-out)+b*mz);
    n.setXYZ(i,mx,my,mz);
  }
  const open=geo.groups[dx>0?1:0], idx=Array.from(geo.index.array); // 断口那头是空的
  idx.splice(open.start,open.count);geo.clearGroups();geo.setIndex(idx);geo.deleteAttribute("uv");
  return geo;
}

function filmMaterial(f,band) {
  return new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,premultipliedAlpha:true,
    defines:band?{BAND:""}:{},
    uniforms:{uCalm:calm,uSlide:{value:0},uFade:{value:1},uSize:{value:new THREE.Vector3(f.width/2,f.height/2,f.depth/2)}},
    vertexShader:`
      uniform float uSlide; uniform vec3 uSize;
      varying vec3 vLocal,vN,vP; varying float vFree;
      #ifdef BAND
      attribute float aFree; varying float vAcross;
      #endif
      void main(){
        vec3 p=position; vLocal=p;
        #ifdef BAND
        vFree=aFree; vAcross=uv.y;
        #else
        // 还套在盒上的一直绷着，滑过盒顶的才塌下来、起皱。
        vFree=smoothstep(0.,2.2,p.x+uSlide-uSize.x);
        vec3 w=vec3(sin(p.z*2.3+p.x*1.1)+.6*sin(p.x*3.7-p.y*2.),sin(p.x*1.9+p.z*1.3)+.7*sin(p.z*4.1+p.x*2.6),sin(p.x*2.4+p.y*3.)+.6*sin(p.x*4.6-p.z*1.7));
        p.yz*=1.-vec2(.38,.16)*vFree; p+=vFree*w*vec3(.07,.15,.13);
        #endif
        vN=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(p,1.); vP=mv.xyz; gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform float uCalm,uFade; uniform vec3 uSize;
      varying vec3 vLocal,vN,vP; varying float vFree;
      #ifdef BAND
      varying float vAcross;
      #endif
      float line(float d,float w){ float aa=w+fwidth(d); return (1.-smoothstep(0.,aa,abs(d)))*w/aa; }
      // 房间里斜着的几片柔光。盒子一转，光就从膜上扫过去，一边是齐的，往另一头慢慢淡掉。
      float room(vec3 R){
        float a=(R.x+.55*R.y)*1.22+.31, k=floor(a), t=a-k, soft=.02+.14*(1.-uCalm)+fwidth(a);
        float pane=smoothstep(0.,soft,t)*(1.-smoothstep(.10,.62,t));
        return pane*(.62+.38*sin(k*2.4+.6))*smoothstep(-.95,-.2,R.y);
      }
      // 揉皱的膜是一片片平面，中间折着硬棱。
      vec3 crush(vec3 p){
        vec3 g=vec3(0.); p+=.16*sin(p.yzx*2.7);
        for(int i=0;i<5;i++){ float f=float(i); vec3 d=normalize(vec3(sin(f*2.1+.4),cos(f*1.3+2.),sin(f*3.7+1.)))*(2.+f*1.15);
          float a=dot(d,p)+f*1.7; g+=d*cos(a)*sign(sin(a))*(.34-.045*f); }
        return g;
      }
      void main(){
        vec3 V=normalize(-vP), N=normalize(vN);
        #ifndef BAND
        N=normalize(N+crush(vLocal)*min(.55,vFree*.8));
        #endif
        N*=sign(dot(N,V));
        float nv=clamp(dot(N,V),0.,1.), F=.045+.955*pow(1.-nv,5.);
        float light=room(reflect(-V,N)), k=min(F,.075)*1.30*light+.05*F, veil=.0010;
        #ifdef BAND
        veil+=.0035; k*=1.25; k+=.045*(line(vAcross-.06,.03)+line(vAcross-.94,.03))+.10*light*vFree;
        #else
        float tight=1.-vFree; vec3 q=abs(vLocal);
        float end=smoothstep(uSize.x-.01,uSize.x+.001,q.x)*step(.5,abs(normalize(cross(dFdx(vLocal),dFdy(vLocal))).x));
        // 短端像包礼物：两侧先折进去，上下两片再压过来，叠出两个叉和两道平行的封口。
        float s=uSize.z-q.z, y=vLocal.y, flap=.26, w=.010, folds=0.;
        folds+=line(s-(y+uSize.y),w)*step(y,flap)+line(s-(uSize.y-y),w)*step(-flap,y);
        folds+=(line(y-flap,w)+line(y+flap,w))*step(uSize.y-flap,s)+.6*line(s-1.18,w);
        float layers=step(s,1.18)+step(-flap,y)*step(uSize.y-y,s)+step(y,flap)*step(uSize.y+y,s);
        k+=end*tight*(.20*folds+.0045*layers+F*.30*light*layers);
        // 背着开口那条长边上，膜自己搭了一道。
        k+=.045*line(y-.30,w)*step(vLocal.z,-uSize.z+.001)*(1.-end)*tight;
        #endif
        k+=vFree*(.004+.45*light*F+.055*light); veil+=.007*vFree;
        gl_FragColor=vec4((vec3(1.,.97,.93)*k+vec3(.80,.86,.95)*veil)*uFade,clamp(veil*2.+k*.5,0.,.9)*uFade);
      }`
  });
}

export function wrapping(f){
  const {width:w,height:h,depth:d}=f, seam=w/2-w*bandAt;
  const root=new THREE.Group(); root.name="village-wrap"; root.position.y=h/2;
  const [cap,tube]=[1,-1].map(dx=>{
    const o=new THREE.Mesh(sleeveGeometry(f,dx,seam+dx*bandWidth/2),filmMaterial(f));
    o.name=dx>0?"village-wrap-cap":"village-wrap-tube"; o.renderOrder=3; o.frustumCulled=false; root.add(o); return o;
  });
  // 撕带绕盒一圈的路线，从开口那边的正中起，按弧长走。a 是深度方向，b 是厚度方向。
  const lift=gap+.002, sa=d/2+lift, sb=h/2+lift, rad=bevel+lift, path=[{a:sa,b:0,s:0}];
  const point=(a,b)=>{const o=path.at(-1);path.push({a,b,s:o.s+Math.hypot(a-o.a,b-o.b)});};
  for(let j=0;j<4;j++)for(let i=0;i<=8;i++){
    const t=(j+i/8)*Math.PI/2;
    point((j===0||j===3?1:-1)*(sa-rad)+rad*Math.cos(t),(j<2?1:-1)*(sb-rad)+rad*Math.sin(t));
  }
  point(sa,0);
  const length=path.at(-1).s;
  const read=s=>{
    s=Math.min(s,length-1e-6);let i=1;while(s>path[i].s)i++;
    const p=path[i-1],q=path[i],l=q.s-p.s,k=(s-p.s)/l;
    return {a:p.a+(q.a-p.a)*k,b:p.b+(q.b-p.b)*k,ta:(q.a-p.a)/l,tb:(q.b-p.b)/l};
  };
  const N=180,M=90, strips=[N,M].map((count,k)=>{
    const g=new THREE.PlaneGeometry(1,1,count,1);
    g.setAttribute("aFree",new THREE.Float32BufferAttribute(new Float32Array(2*(count+1)).fill(k),1));
    const o=new THREE.Mesh(g,filmMaterial(f,true));
    o.name=k?"village-tab":"village-band"; o.renderOrder=4+k; o.frustumCulled=false; root.add(o); return o;
  });
  const P=new THREE.Vector3(), D=new THREE.Vector3(), W=new THREE.Vector3(), O=new THREE.Vector3(), T=new THREE.Vector3();
  const lay=(o,i,count)=>{
    const {position:p,uv}=o.geometry.attributes;
    for(const j of [0,1]){ const n=i+j*(count+1), e=(j-.5)*bandWidth; p.setXYZ(n,P.x+W.x*e,P.y+W.y*e,P.z+W.z*e); uv.setXY(n,i/count,j); }
    p.needsUpdate=uv.needsUpdate=true;
  };
  // 撕到哪，哪里就离盒。离了盒的那段越撕越长，先离开盒面，再顺着手往上走。
  function ribbon(t){
    const from=t*length, q=read(from), [band,tab]=strips;
    W.set(1,0,0);
    for(let i=0;i<=N;i++){const {a,b}=read(from+(length-from)*i/N);P.set(seam,b,a);lay(band,i,N);}
    band.visible=t<.999; band.geometry.computeVertexNormals();
    O.set(0,0,0);for(let i=-4;i<=4;i++){const c=read((from+i*.5+length)%length);O.y-=c.ta;O.z+=c.tb;}
    O.normalize();T.set(0,O.z,-O.y);
    const loose=.42+from, step=loose/M, grip=smooth(0,.06,t);
    P.set(seam,q.b,q.a);
    for(let i=0;i<=M;i++){
      const s=i*step, twist=grip*smooth(.1,1.8,s)*Math.PI/2, rise=grip*smooth(.9,4.2,s)*1.28;
      const sway=grip*.22*Math.sin(s*.9-t*7)*smooth(.8,3,s);
      W.set(Math.cos(twist),0,0).addScaledVector(T,Math.sin(twist)).normalize(); lay(tab,i,M);
      D.copy(O).multiplyScalar(Math.cos(rise)*(.06+.94*grip)).addScaledVector(T,sway-(1-grip));
      D.x+=Math.sin(rise); P.addScaledVector(D.normalize(),step);
    }
    tab.geometry.computeVertexNormals();
  }
  // 先摘银嘴那头的帽，再把套从盒子上往上抽出来。撕下来的带子跟着手走。
  function slide(t){
    const up=smooth(0,.52,t), pull=smooth(.26,1,t), long=w-w*bandAt;
    for(const [o,at,fade] of [[cap,up*5.2,smooth(.30,.54,t)],[tube,pull*(long+2.6),smooth(.76,1,t)]]){
      o.position.x=at;o.material.uniforms.uSlide.value=at;o.material.uniforms.uFade.value=1-fade;
    }
    const tab=strips[1]; tab.position.x=smooth(0,.4,t)*5; tab.material.uniforms.uFade.value=1-smooth(.08,.36,t);
  }
  // 倒过来：套和帽从两头滑回盒子上，带子最后贴平。fade 是整层膜淡掉
  const band=strips[0].material.uniforms.uFade;
  function dress(t){ slide(1-t); band.value=smooth(.62,.95,t); }
  function fade(k){ for(const o of [cap,tube,...strips]) o.material.uniforms.uFade.value=k; }
  return {root,ribbon,slide,dress,fade,reset(){ribbon(0);slide(0);band.value=1;}};
}
