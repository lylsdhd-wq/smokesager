import cv2, numpy as np, sys, sky as K
# Lucy 的背景：元梁给的那张月球看地球，只当虚化的背景。近处的月面由应用自己画（src/moon.js），这里只留远处一道月面和天上的地球。cd tools && python3 sky_lucy.py [输出目录]
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/lucy').rstrip('/')+'/'
W,H,U,X,Y,ss,col=K.W,K.H,K.U,K.X,K.Y,K.ss,K.col
i=(cv2.imread('lucy/moon.webp')[...,::-1].astype(np.float32)/255)**2.2; h,w=i.shape[:2]
def keep(v,lo,hi,r): v=np.where(v<lo+r,lo+r*np.exp(np.minimum(v-lo-r,0)/r),v); return np.where(v>hi-r,hi-r*np.exp(np.minimum(hi-r-v,0)/r),v) # 图不够大的地方慢慢收住，不镜像
def lay(u0,v0,k,xr,yr): return cv2.GaussianBlur(cv2.remap(i,keep(u0*w+X*k,0,w-1,xr*w).astype(np.float32),(v0*h-Y*k if yr is None else keep(v0*h-Y*k,yr[0]*h,yr[1]*h,yr[2]*h)).astype(np.float32),cv2.INTER_AREA,borderMode=cv2.BORDER_CONSTANT),(0,0),.8)
LOW=.905; kg=w/30; ridge=(LOW-.797)*h/kg # 远处的月面：整张图横着正好 30 厘米；山脊离地平线 ridge 厘米
g=lay(.5,LOW,kg,.10,(.745,1,.03)); l=(g@col(.3,.59,.11))[...,None]; g=l*.72*col(1.01,1,.965)+g*.28; g=g/(1+np.maximum(g-.10,0)*3.2) # 颜色收成灰粉，亮斑压下去，跟近处的地是一块
base=cv2.GaussianBlur(g,(0,0),U*1.6); t=ss(1.5,.2,Y)[...,None]; g=g*(1-t)+base*t; g=g*ss(ridge+.95,ridge+.45,Y)[...,None] # 贴着地平线的那截化开，不留条纹
R,EX,EY=6.2,2.3,10.5; ke=.502*w/R; d=np.hypot(X-EX,Y-(EY+R)); e=lay(.5-EX*ke/w,.6655+EY*ke/h,ke,.004,None) # 地球：最低点在 EY 厘米，整盒立着的时候刚好从盒顶后面露出来；抽烟的时候整个在右上角
sky=ss(R+1.9,R+.65,d)[...,None]*ss(25.2,21.5,Y)[...,None]*ss(EY-1.2,EY-.45,Y)[...,None]; e=e*sky
L=e@col(.3,.59,.11); e=e*(.62+1.0*ss(.42,.95,L)[...,None]); s=e+g
far=ss(4,13,np.hypot(X*.8,Y-4.5))[...,None]; o=K.lens(s,U*.17)*(1-far)+K.lens(s,U*.24)*far
rng=np.random.default_rng(6); o+=K.sparks(rng,30,lambda r:(r.uniform(-17,17),r.uniform(4.5,20)),.55,[col(.8,.92,1),col(1,.95,.88)],(.05,.08,.12,.16)) # 几颗星
o[...]=o+col(.0012,.0018,.0032); K.save(O+'cave.webp',o*.62); print('山脊',round(ridge,2),'月面平均',o[-40:].mean((0,1))*.62)
# 反光用的灯：影棚那套去掉颜色，脚底下的木地板换成被太阳照亮的月尘，黑盒和烟灰缸的下半截就有地面托上来的一层灰光
def grey(n): e=(cv2.imread('../assets/'+n+'.webp')[...,::-1].astype(np.float32)/255)**2.2; e=e/(1-e*.985); return np.repeat((e@col(.3,.59,.11))[...,None],3,2)
def write(n,e): e=e.clip(0,30); cv2.imwrite(O+n+'.webp',((e/(1+e*.985))**(1/2.2)*255+.5)[...,::-1].astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
e=grey('env')*1.02; v=((np.arange(e.shape[0],dtype=np.float32)+.5)/e.shape[0])[:,None,None]; t=ss(.505,.56,v); lamps=e*ss(.2,.42,e); write('env',e*(1-t)+np.maximum(lamps,col(.135,.132,.124))*t)
write('env-m',grey('env-m')) # 金属专用的，打火机定了再配
