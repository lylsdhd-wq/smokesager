import cv2, numpy as np, os, sys, sky as K
# 龙如的背景和灯。背景是元梁给的神室町大门：先把亮的地方还原成真的亮，再按镜头虚化，只当背景，不能清楚。cd tools && python3 sky_ryu.py [输出目录]
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/ryu').rstrip('/')+'/'; W,H,U,X,Y,ss,col=K.W,K.H,K.U,K.X,K.Y,K.ss,K.col
i=(cv2.imread('ryu/gate.webp')[...,::-1].astype(np.float32)/255)**2.2; h,w=i.shape[:2]; span=28; hz=.8523*h; k=w/span; m=np.float32([[k/U,0,w*.4995-k*17],[0,k/U,hz-k*H/U]]); s=cv2.warpAffine(i,m,(W,H),flags=cv2.INTER_AREA|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REFLECT).clip(0)
top=hz/k; s*=(ss(top-.2,top-5.0,Y)*ss(span/2-.1,span/2-2.5,np.abs(X)))[...,None]; s+=np.exp(-((X/11)**2+((Y-top*.62)/7.5)**2))[...,None]*col(.050,.014,.018)+col(.004,.003,.005) # 照片以外是夜空，留一点灯火映上去的红
mx=s.max(-1); s=s*(.42+5.2*ss(.30,.95,mx)[...,None]); far=ss(3.5,12,np.hypot(X*.75,Y-4))[...,None]; o=K.lens(s,U*.40)*(1-far)+K.lens(s,U*.62)*far
o*=(1-.50*np.exp(-(X/4.6)**2-((Y-3.5)/5.2)**2))[...,None]; rng=np.random.default_rng(4); o+=K.sparks(rng,110,lambda r:(r.normal(0,9),abs(r.normal(6,5))),6.5,[col(1,.16,.12),col(1,.62,.30),col(1,.9,.8),col(.35,.55,1),col(.9,.2,.6)],(.18,.30,.46,.62)); K.save(O+'cave.webp',o*.56)
# 反光用的灯：影棚那两套去掉颜色，银才不发蓝
def grey(n): e=(cv2.imread('../assets/'+n+'.webp')[...,::-1].astype(np.float32)/255)**2.2; e=e/(1-e*.985); return np.repeat((e@col(.3,.59,.11))[...,None],3,2)
def write(n,e): e=e.clip(0,30); cv2.imwrite(O+n+'.webp',((e/(1+e*.985))**(1/2.2)*255+.5)[...,::-1].astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
write('env',grey('env')*1.02)
# 金属专用的那套：正对镜头那一圈补一片大柔光，上亮下暗，银面才亮得起来；左右各留一条暗，棱才有劲
e=grey('env-m')*.86; h,w=e.shape[:2]; u=(np.arange(w,dtype=np.float32)+.5)[None]/w; v=(np.arange(h,dtype=np.float32)+.5)[:,None]/h
def box(c,wd,soft,top,bot,a,b): d=np.abs((u-c+.5)%1-.5); return ss(wd/2+soft,wd/2-soft,d)*ss(top-.05,top+.05,v)*ss(bot+.10,bot-.10,v)*(a+(b-a)*np.clip((v-top)/(bot-top),0,1))
f=box(.625,.085,.030,.14,.66,2.3,.95)+box(.735,.060,.028,.14,.64,1.9,.85)+box(.803,.035,.016,.16,.62,1.5,.7); write('env-m',np.maximum(e,f[...,None]*col(.975,.99,1.))+.05)
