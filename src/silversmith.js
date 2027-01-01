// Ronson 的车削、镶珠和旧银。顶点颜色是沟槽和接缝的遮蔽。
import * as THREE from "three";
import { finish } from "./metal.js";
export const pi=Math.PI, tau=pi*2, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);

export function silver(env, key, rough=.22, brightness=.88, color=0xe6e4e1, painted=true) {
  const m=new THREE.MeshStandardMaterial({color, roughness:rough,metalness:1,envMap:env,envMapIntensity:brightness,vertexColors:painted});
  return finish(m,{key:"patina-"+key,from:.525,to:1.123,shade:`
    vec3 q=vPos;
    float mottling=mn3(q*vec3(3.4,7.3,4.7))+mn3(q*21.)*.4;
    float scratch=mn3(q*vec3(15.,304.,16.));
    float oxide=smoothstep(.82,1.27,mottling);
    diffuseColor.rgb *= mix(vec3(1.),vec3(.68,.59,.46),.37*oxide);
    roughnessFactor=clamp(roughnessFactor+.042*(scratch-.51)+.067*oxide,.09,.68);
    float ripple = mn3(q*vec3(1.65,2.7,1.74))-.5;
    normal=normalize(normal+vec3(.032*ripple+.011*(mottling-.55),.027*ripple+.009*(scratch-.5),.007*(mottling-.5)));`});
}
export function add(parent,geo,material,x=0,y=0,z=0,name=""){
  const item=new THREE.Mesh(geo,material);item.name=name;
  item.position.set(x,y,z);parent.add(item);return item;
}
export function joint(parent,x,y,z,name="") {
  const g=new THREE.Group();g.position.set(x,y,z);g.name=name;parent.add(g);return g;
}

// 每个截面重复首个点。手工平均接缝法线，使镜面转到背面时没有一根深线。
export function surface(cols,rows,sample,wrap=true) {
  const p=[],u=[],c=[],i=[],g=new THREE.BufferGeometry();
  for(let k=0;k<=rows;k++)for(let j=0;j<=cols;j++){
    const [x,y,z,ao=1]=sample(j/cols,k/rows,k,j);
    p.push(x,y,z);u.push(j/cols,k/rows);c.push(ao,ao,ao);
    if(k<rows && j<cols) {
      const a=k*(cols+1)+j,b=a+cols+1;
      i.push(a,a+1,b,b,a+1,b+1);
    }
  }
  for(const [key,arr,n] of [["position",p,3],["uv",u,2],["color",c,3]])
    g.setAttribute(key,new THREE.Float32BufferAttribute(arr,n));
  g.setIndex(i);g.computeVertexNormals();
  if(wrap) {
    const norm=g.attributes.normal;
    for(let k=0;k<=rows;k++) {
      const a=k*(cols+1),b=a+cols;
      const n=V().fromBufferAttribute(norm,a).add(V().fromBufferAttribute(norm,b)).normalize();
      for(const j of [a,b])norm.setXYZ(j,n.x,n.y,n.z);
    }
  }
  return g;
}
export function turned(profile,cols=80) {
  return surface(cols,profile.length-1,(u,v,k)=>{
    const [rx,y,rz=rx,ao=1]=profile[k],a=tau*u;
    return [rx*Math.sin(a),y,rz*Math.cos(a),ao];
  });
}

// 珠串共用一个几何体，避免每颗珠子一个 draw call。长轴沿椭圆切线。
export function beads(list,steps=12,rings=8) {
  const g=new THREE.BufferGeometry(),p=[],n=[],c=[],idx=[];
  for(const [x,y,z,r,ry=r,rz=r,a=0,lum=1] of list) {
    const base=p.length/3,ca=Math.cos(a),sa=Math.sin(a);
    for(let k=0;k<=rings;k++)for(let j=0;j<steps;j++){
      const t=pi*(k/rings-.5),b=tau*j/steps,s=Math.cos(t),X=Math.sin(b)*s,Y=Math.sin(t),Z=Math.cos(b)*s;
      p.push(x+r*X*ca+rz*Z*sa,y+ry*Y,z-r*X*sa+rz*Z*ca);
      const m=V(X/r,Y/ry,Z/rz).normalize();
      n.push(ca*m.x+sa*m.z,m.y,ca*m.z-sa*m.x);
      const ao=lum*(.41+.59*Math.max(0,Z*.94+.06*Y));
      c.push(ao,ao,ao);
      if(k<rings) {
        const q=base+k*steps+j,l=base+k*steps+(j+1)%steps;
        idx.push(q,l,q+steps,q+steps,l,l+steps);
      }
    }
  }
  for(const [key,arr] of [["position",p],["normal",n],["color",c]])
    g.setAttribute(key,new THREE.Float32BufferAttribute(arr,3));
  g.setIndex(idx);return g;
}

export function sheet(outline,depth,bevel=.025) {
  const g=new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([x,y])=>new THREE.Vector2(x,y))),{
    depth:depth-2*bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:6,
  });
  return g.translate(0,0,-depth/2+bevel);
}
