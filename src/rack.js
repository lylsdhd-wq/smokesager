// 一种尺寸只构造一套几何，含盒内、手中、燃烧的烟。换外观复用它们，换尺寸再重建。
import * as THREE from "three";
import { filterCap, leafEnd, capped } from "./ends.js";
import { slimSide, slimPlug } from "../tools/village/ready/slim.js";
import { standard, buildLive } from "./cig.js";
import { folioSlots, slimKit } from "./folio.js";

export function makeRack(f, coat) {
  const { length, radius:r, flat }=f, [side,filter]=coat;
  // 细烟的三道棱和扁银嘴在网格里。盒中、手上、点着以后复用同一份侧面。
  const slim=flat ? slimSide(slimKit) : null;
  const top=flat ? slimPlug(slimKit) : filterCap(r,length/2);
  const leaf=leafEnd(slim ? slim.attributes.position.getZ(0) : r,-length/2);
  const wrap=(n,k)=>new THREE.CylinderGeometry(r,r,length,n,k,true);
  const held=capped(slim ?? wrap(40,1),top,leaf);
  const fine=flat?held:capped(wrap(48,90),top,leaf);
  let packed;
  if(slim) {
    packed=capped(slim,top);
  } else {
    const inner=new THREE.CylinderGeometry(r,r,5,40,1,true).translate(0,(length-5)/2,0);
    const uv=inner.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setY(i,1-(1-uv.getY(i))*5/length);
    packed=capped(inner,top);
  }
  const slots=flat?folioSlots(f):f.rows.flatMap((count,row)=>Array.from({length:count},(_,col)=>({
    row,col,x:(col-(count-1)/2)*r*2.006, y:.06+length/2,z:(1-row)*.652,
  })));
  const cigs=slots.map(({row,col,x,y,z})=>{
    const c=new THREE.Mesh(packed,coat);
    c.row=row; c.col=col; c.home=new THREE.Vector3(x,y,z);
    c.position.copy(c.home);
    return c;
  });
  const live=buildLive(side,filter,top,leaf,f,slim);
  function turn(th) {
    for(const c of cigs) {
      const angle=th.faceOut ? (th.faceOut===true?-Math.PI/2:th.faceOut)+Math.sin(c.row*5.1+c.col*2.3)*.14 : c.row*1.7+c.col*2.1;
      // 印字位于局部 -Z，先转到上方，再朝 OPEN 偏 0.62 弧度。
      if(flat)c.rotation.set(Math.PI/2+.62,0,-Math.PI/2,"XYZ");
      else c.rotation.set(0,angle,0);
      c.homeQ=c.quaternion.clone();
    }
  }
  function drop(){
    for(const c of cigs)c.removeFromParent();
    live.group.removeFromParent();
    live.group.traverse(o=>{
      o.geometry?.dispose();
      if(o.material && !coat.includes(o.material))o.material.dispose();
    });
    for(const g of new Set([packed,held,fine]))g.dispose();
  }
  return {format:f,held,fine,packed,cigs,live,turn,drop};
}

// 一个槽位在点着以后才消耗。最后一支仍拿在手里时，放回去的是原来的位置。
// 横盒两层直接叠着，上面那支还在，就够不着它底下的那支。
export function exposed(cigs, stacked) {
  const left = cigs.filter(c => c.visible && !c.gone);
  return stacked ? left.filter(c => !left.some(o => o.col === c.col && o.row < c.row)) : left;
}
