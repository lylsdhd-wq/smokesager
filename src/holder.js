// 八尺夫人的烟斗。用定稿侧面的实际半径求支点，沿用了点着的那支和它的燃烧进度。
import * as THREE from "three";
import { SLIM, slimProfile } from "../tools/village/ready/slim.js";

const up=new THREE.Vector3(0,1,0), normal=new THREE.Vector3(0,0,1);
const profile=slimProfile();
const widest=(a,b)=>b[1]>=a[1] ? b : a;
const [front,r0]=profile.filter(([x])=>x<SLIM.TIP).reduce(widest);
const [back,r1]=profile.filter(([x])=>x>=SLIM.TIP).reduce(widest);
// 旧银环比银嘴根部的小箍略高，让两道金属凸棱同时着桌。
const angle=Math.atan2(r1-r0,back-front);
const height=r0*Math.cos(angle)-(front-SLIM.CL/2)*Math.sin(angle);

// 烟斗放在两张纸中间，印字略向观察者。位置以抽完后剩下的部分为准。
export function onMarble(S,ground) {
  const center=(S.burnt-S.ash)*.5, yaw=.108;
  const p=new THREE.Vector3(2.16,ground+height,11.30);
  const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2+Math.PI/8,0,-Math.PI/2));
  const turn=new THREE.Quaternion();
  q.premultiply(turn.setFromAxisAngle(normal,angle)).premultiply(turn.setFromAxisAngle(up,yaw));
  p.x-=center*Math.cos(yaw)*Math.cos(angle);
  p.z+=center*Math.sin(yaw)*Math.cos(angle);
  return {
    pose(g,rotation,offset) {
      turn.setFromAxisAngle(up,rotation);
      g.quaternion.copy(q).premultiply(turn);
      g.position.copy(p).applyQuaternion(turn);
      if(offset)g.position.add(offset);
    },
    // 未旋转时两端的位置。取景也按剩余的长度计算。
    ends:[S.burnt-S.ash-SLIM.CL/2, SLIM.CL/2].map(y=>
      new THREE.Vector3(0,y,0).applyQuaternion(q).add(p)),
  };
}
