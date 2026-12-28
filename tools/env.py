import numpy as np, cv2
import sys
HDR=sys.argv[1] if len(sys.argv)>1 else 'hall.npy' # Poly Haven 的大厅实拍（CC0，来自 npm @pmndrs/assets 的 hall.exr），先读成 float32 的 256×512×3
# 环境光：大厅实拍（CC0）+ 几块柔光箱
W,H=1024,512
hall=np.load(HDR); hall=cv2.resize(hall,(W,H),interpolation=cv2.INTER_CUBIC).clip(0,40)
lum=hall@np.array([.3,.59,.11],np.float32); hall=(hall*.35+lum[...,None]*.65)*np.array([.86,.97,1.16],np.float32)
u=(np.arange(W)+.5)/W; v=1-(np.arange(H)+.5)/H; th=(u-.5)*2*np.pi; el=((v-.5)*np.pi)[:,None]; 
x=np.cos(el)*np.cos(th); z=np.cos(el)*np.sin(th); y=np.sin(el)*np.ones_like(th); az=np.degrees(np.arctan2(x,z)); eld=np.degrees(el)*np.ones_like(az)
hall=np.roll(hall,int(W*.31),1)
def base():
    e=hall*.42
    return e*np.where(eld<0,.30+.35*np.clip(1+eld/40,0,1),1)[...,None]
env=base()
def ss(a,b,t): t=np.clip((t-a)/(b-a),0,1); return t*t*(3-2*t)
def box(a,e,wa,he,val,tint=(1,1,1),soft=2.5,grad=0):
    global env
    d=(az-a+180)%360-180; m=ss(wa/2+soft,wa/2-soft,np.abs(d))*ss(he/2+soft,he/2-soft,np.abs(eld-e)); g=1+grad*(d/(wa/2)); env=env*(1-m[...,None])+ (m*val*np.clip(g,.1,3))[...,None]*np.array(tint,np.float32)
# 静止角度正对着反射的那块放暗，字和画才不蒙灰；亮的都收成窄条，转起来从边上划过
box(-56,26,46,60,.42,(.96,.99,1.05),9,-.8); box(-80,24,3.4,82,7.0,(1,.985,.95),1.0); box(-100,20,9,80,2.6,(.97,1,1.04),3,-.4); box(-25,18,2.2,66,1.6,(1,1,1),.8); box(22,12,16,56,.50,(.9,.96,1.08),8,.3); box(63,18,5.5,92,6.6,(.86,.95,1.12),1.2,.3); box(80,14,2.4,80,2.6,(.8,.93,1.12),.7)
box(0,82,360,18,1.15,(1,.985,.95),7); box(-40,60,60,16,2.4,(1,.98,.94),6,.2); box(150,18,14,66,1.9,(.45,.74,1.3),5,-.8); box(-150,22,12,70,1.7,(.5,.78,1.28),5,.8); box(4,-40,70,26,.62,(.62,.80,1.12),9)
def save(n):
    e=env.astype(np.float32).clip(0,30); r=(e/(1+e*.985))**(1/2.2); cv2.imwrite('../assets/'+n+'.webp',cv2.cvtColor((r*255+.5).astype(np.uint8),cv2.COLOR_RGB2BGR),[cv2.IMWRITE_WEBP_QUALITY,92])
save('env')
# 金属专用的一套：正面有大块渐变柔光，深雕和王冠才亮得起来；明暗交界留得很硬，像真的在影棚拍首饰
env=base()*1.25
box(-54,20,44,74,2.3,(1,.985,.95),5,-.85); box(-88,20,7,88,7.5,(1,.99,.96),1.2); box(-27,16,2.6,76,3.4,(1,1,1),.8); box(10,8,24,58,1.15,(.86,.94,1.10),5,.8); box(38,14,3,76,3.2,(.9,.96,1.08),.8); box(66,16,11,92,6.4,(.84,.94,1.14),1.4,.4)
box(0,80,360,20,2.2,(1,.985,.95),6); box(150,18,18,66,3.8,(.45,.74,1.3),4); box(-150,22,16,70,4.4,(.5,.78,1.28),4); box(-10,-38,80,24,.85,(.55,.76,1.14),9)
save('env-m')
