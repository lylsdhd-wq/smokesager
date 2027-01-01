// 日版横盒的紧包膜。盒皮的圆角与这两片外套共用半径，尺寸单位为厘米。
import * as THREE from "three";
import { calm } from "./metal.js";
import { fromCanvas } from "./tex.js";

export const corner=.036, bevel=.030; // 定稿的盒子是硬挺的直角，棱上只磨掉 0.3 毫米
const gap=.003, seamWidth=.088;
const clamp=t=>Math.max(0,Math.min(t,1));

// 在盒沿集中布点。平面没有褶纹，四角连续地绕过横盒大圆角与上下小倒圆。
function sleeveGeometry(f,dz,seam){
  const X=f.width/2, Y=f.height/2, Z=f.depth/2;
  const r=corner+gap,b=bevel+gap;
  const geo=new THREE.BoxGeometry(2,2,2,40,12,18);
  const {position:p,normal:n}=geo.attributes;
  const edge=[0,b*.28,b*.62,b,b+(r-b)*.4,b+(r-b)*.7,r,.28];
  function grid(steps,width,end=true) {
    const limit=edge.length-1,run=steps-(end?2:1)*limit;
    return Array.from({length:steps+1},(_,i)=>{
      if(i<=limit)return edge[i];
      if(end && steps-i<=limit)return width-edge[steps-i];
      return .28+(width-(end ? .56 : .28))*(i-limit)/run;
    });
  }
  const gx=grid(40,f.width+2*gap),gz=grid(18,Z+gap-dz*seam,false);
  const gy=[0,.28*b,.62*b,b,.12,.37,Y+gap];
  for(let i=0;i<p.count;i++) {
    const x=gx[Math.round((1+p.getX(i))*20)]-X-gap;
    const t=Math.round(p.getY(i)*6);
    const y=Math.sign(t)*(Y+gap-gy[6-Math.abs(t)]);
    const z=dz*(Z+gap-gz[Math.round((1-dz*p.getZ(i))*9)]);
    const dx=Math.sign(x)*Math.max(0,Math.abs(x)-X+corner);
    const dy=Math.sign(y)*Math.max(0,Math.abs(y)-Y+bevel);
    const dz0=Math.sign(z)*Math.max(0,Math.abs(z)-Z+corner);
    const u=Math.max(Math.abs(dx),Math.abs(dz0)),len=Math.hypot(dx,dz0)||1;
    const ax=dx/len,az=dz0/len,ex=Math.max(0,u-r+b);
    const h=Math.hypot(ex,dy)||1,nx=ax*ex/h,ny=dy/h,nz=az*ex/h;
    p.setXYZ(i,x-dx+ax*(u-ex)+b*nx,y-dy+b*ny,z-dz0+az*(u-ex)+b*nz);
    n.setXYZ(i,nx,ny,nz);
  }
  // 拆带位置贯通，不画两张穿过盒体的断面。
  const skip=geo.groups[dz>0?5:4], idx=Array.from(geo.index.array);
  idx.splice(skip.start,skip.count);geo.clearGroups();geo.setIndex(idx);
  geo.deleteAttribute("uv");
  return geo;
}

function sleeveMaterial(f) {
  return new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,
    premultipliedAlpha:true,
    uniforms:{uCalm:calm,uSlide:{value:0},uFade:{value:1},uSize:{value:new THREE.Vector3(f.width/2,f.height/2,f.depth/2)}},
    vertexShader:`
      uniform float uSlide;
      uniform vec3 uSize;
      varying vec3 vLocal,vN,vP;
      varying float vFree;
      void main(){
        vec3 p=position;
        // 套在盒上的部分始终贴合。滑过盒沿的部分才放松、起翘。
        float t=max(0.,abs(p.z+uSlide)-uSize.z);
        vFree=smoothstep(0.,2.45,t);
        vLocal=p;
        float s=sign(uSlide);
        vec3 wave=vec3(sin(1.7*p.x+1.2*p.z),cos(1.9*p.x-.78*p.z),sin(2.6*p.y+.91*p.x));
        p+=vFree*(.056*wave+vec3(.31*s,.46+.06*p.x,.04*p.x));
        vN=normalMatrix*normalize(normal+.082*vFree*wave);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vP=mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform float uCalm,uFade;
      uniform vec3 uSize;
      varying vec3 vLocal,vP,vN;
      varying float vFree;
      void main(){
        vec3 N=normalize(vN), V=normalize(-vP);
        float nv=abs(dot(N,V));
        vec3 R=reflect(-V,N);
        // 膜面只映房间里柔和的竖光。掠射角下看得见，正看保留黑皮压纹。
        float fresnel=pow(1.-min(nv,1.),4.);
        float a=R.x+.29*R.y+.12*R.z;
        float spread=.065+.095*(1.-uCalm)+min(.35,fwidth(a));
        float light=exp(-pow(abs(a+.31)/spread,2.))*.065/spread
                  + .38*exp(-12.*(a-.24)*(a-.24));
        vec3 d=uSize-abs(vLocal);
        float fold=abs(min(d.z-d.y,d.y-.075));
        float aa=.006+fwidth(fold);
        float hem=(1.-smoothstep(0.,aa,fold))*.006/aa*(1.-smoothstep(0.,.04,d.x));
        float k=.00019+.00086*light+(.0036+.028*light)*fresnel+.013*hem;
        k+=vFree*(.012+.058*light+.032*fresnel);
        gl_FragColor=vec4(vec3(1.,.97,.93)*k*uFade,min(.35,k*1.7)*uFade);
      }`
  });
}


// 透明拆封带顺着定稿银线，露在右短边的带头沿盒壁收着，离盒后才卷起。
export function wrapping(f){
  const {width:w,height:h,depth:d}=f, seam=3.105-d/2;
  const root=new THREE.Group(), pieces=[], clips=[];
  root.name="village-wrap";
  for(const dz of [-1,1]){
    const obj=new THREE.Mesh(sleeveGeometry(f,dz,seam),sleeveMaterial(f));
    obj.name=dz>0?"village-wrap-front":"village-wrap-back";
    obj.renderOrder=3;
    root.add(obj);pieces.push({obj,dz});
  }
  const lift=gap+.002, sx=w/2+lift, sy=h/2+lift, rad=bevel+lift;
  const PI=Math.PI;
  let length=0;
  const path=[];
  function point(x,y) {
    const last=path.at(-1); if(last) length+=Math.hypot(x-last.x,y-last.y);
    path.push({x,y,length});
  }
  point(sx,0);
  for(let j=0;j<4;j++) for(let i=0;i<=10;i++) {
    const a=(j+i/10)*PI/2;
    point((j===0||j===3?1:-1)*(sx-rad)+rad*Math.cos(a),(j<2?1:-1)*(sy-rad)+rad*Math.sin(a));
  }
  point(sx,0);
  const read=s=>{
    let i=1;while(i<path.length-1 && s>path[i].length) i++;
    const p=path[i-1],q=path[i],ds=q.length-p.length;
    const x=(q.x-p.x)/ds,y=(q.y-p.y)/ds;
    return {x:p.x+x*(s-p.length),y:p.y+y*(s-p.length),tx:x,ty:y};
  };
  const canvas=document.createElement("canvas");canvas.width=864;canvas.height=48;
  const pen=canvas.getContext("2d");
  pen.fillStyle="#dbdadd";pen.fillRect(0,0,864,48);pen.fillStyle="#53545a";
  pen.font="bold 31px serif";pen.textAlign="center";pen.fillText("◆     C A S T L E    D I M I T R E S C U     ◆",432,35);
  const mark=fromCanvas(canvas,{aniso:8}); mark.wrapT=THREE.ClampToEdgeWrapping;
  const silver=new THREE.MeshStandardMaterial({
    map:mark,metalness:.38,roughness:.28,side:THREE.DoubleSide,transparent:true,
    opacity:.135,depthWrite:false,forceSinglePass:true
  }), loose=silver.clone();
  const N=224,M=36;
  for(const count of [N,M]) {
    const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1,count,1),count===N?silver:loose);
    m.name=count===N?"village-band":"village-tab";
    m.renderOrder=count===N?4:5;
    m.position.set(0,h/2,seam);m.frustumCulled=false;root.add(m);clips.push(m);
  }
  function ribbon(t){
    const from=t*length, q=read(from),out=clamp(t*18);
    loose.opacity=.29+.33*out;
    for(const [k,count] of [N,M].entries()){
      const g=clips[k].geometry, {position:p,uv}=g.attributes;
      for(let i=0;i<=count;i++){
        const dist=k?i/count*(.22+Math.min(1,5*t)*3.3):from+(length-from)*i/count;
        const {x,y}=k?q:read(dist);
        const swing=k?dist*(1-out)+Math.sin(dist*.8)*.7*out:0;
        const rise=k?dist*(.055+.865*out):0;
        for(let j=0;j<2;j++){
          const index=i+j*(count+1);
          p.setXYZ(index,x+q.ty*rise-q.tx*swing,y-q.tx*rise-q.ty*swing,(j-.5)*seamWidth+(k?.45*dist*out*Math.sin(dist*.87+t*6):0));
          uv.setXY(index,(k?from-dist:dist)/2.5,1-j);
        }
      }
      p.needsUpdate=uv.needsUpdate=true;
      g.computeVertexNormals();
    }
    for(const o of clips)o.visible=t<.999;
  }

  function slide(t){
    for (const {obj,dz} of pieces) {
      obj.position.set(0,h/2,dz*t*(d/2+1.6));
      const u=obj.material.uniforms;
      u.uSlide.value=obj.position.z;
      u.uFade.value=1-clamp((t-.64)/.36);
    }
  }
  return {root,ribbon,slide,reset(){ribbon(0);slide(0);},mark};
}
