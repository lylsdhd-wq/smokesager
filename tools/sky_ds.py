import cv2, numpy as np, shutil, sys, sky as K
# 死亡搁浅的背景：元梁给的冥滩，只当虚化的背景。最底下一行落在海水和沙滩交界的地方，海面的碎光变成光斑。cd tools && python3 sky_ds.py [输出目录]
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/ds').rstrip('/')+'/'; W,H,U,X,Y,ss,col=K.W,K.H,K.U,K.X,K.Y,K.ss,K.col
p=cv2.imread('ds/beach.webp'); h,w=p.shape[:2]; m=np.zeros((h,w),np.uint8)
for x,y in ((.1985,.2855),(.3335,.2770),(.4950,.2715),(.6470,.2735),(.8045,.2765)): cv2.ellipse(m,(round(x*w),round(y*h)),(round(.0052*w),round(.016*h)),0,0,360,255,-1) # 天上那五个人虚化以后像脏点，去掉
i=(cv2.inpaint(p,m,9,cv2.INPAINT_TELEA)[...,::-1].astype(np.float32)/255)**2.2; hz=.742*h; k=w/30 # 整张图横着正好 30 厘米
def keep(v,lo,hi,r): v=np.where(v<lo+r,lo+r*np.exp((v-lo-r)/r),v); return np.where(v>hi-r,hi-r*np.exp((hi-r-v)/r),v) # 图不够大的地方慢慢收住，不镜像：镜像会在天上翻出一座倒着的山
s=cv2.remap(i,keep(w*.497+X*k,0,w-1,.10*w).astype(np.float32),keep(hz-Y*k,0,h-1,.13*h).astype(np.float32),cv2.INTER_AREA); s=cv2.GaussianBlur(s,(0,0),.8)
sea=(hz-.605*h)/k; L=s@col(.3,.59,.11); glint=np.clip(L-cv2.GaussianBlur(L,(0,0),U*.35)*1.25-.012,0,1)*ss(sea+.05,sea-.25,Y); s=s+glint[...,None]*col(.86,.97,1.)*26 # 海上的碎光还原成真的亮
g=s@col(.3,.59,.11); s=(g[...,None]*.42+s*.58)*col(.90,1.,1.05); far=ss(4,13,np.hypot(X*.8,Y-4.5))[...,None]; o=K.lens(s,U*.17)*(1-far)+K.lens(s,U*.33)*far
up=ss(11,17,Y)[...,None]; o=o*(1-up)+cv2.GaussianBlur(o,(0,0),U*2.2)*up # 再往上图里没有了，揉匀
o*=(.20+.62*np.exp(-((X/6.2)**2+((Y-9.5)/6.4)**2)))[...,None]; o*=ss(26,9,Y)[...,None]*.7+.3; o*=(1-.30*np.exp(-(X/3.6)**2-((Y-3.2)/4.2)**2))[...,None]; K.save(O+'cave.webp',o*.78); [shutil.copy(f'../assets/ryu/{n}.webp',O) for n in ('env','env-m')] # 反光用的灯跟龙如一样，不带颜色
print('海平线离底边',round(sea,2),'厘米')
