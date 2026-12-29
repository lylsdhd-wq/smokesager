import cv2, numpy as np, os, sys
# 龙如的印刷底图，都从 tools/ryu/ 里元梁给的图拼出来。cd tools && python3 art_ryu.py [输出目录]，然后照手册重出印张
#   wrap：左侧、正面、右侧排成一行，盒顶在上面，整条龙绕着棱角过去；foot：接着正面往下的盒底；kick：背面的踢腿剪影；logo：标志的黑字；line：烟嘴上的线稿
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/ryu').rstrip('/')+'/'; os.makedirs(O,exist_ok=True)
S=160; X0=Y0=-2.3; WW,HH=int(10.1*S),int(11.1*S); C=lambda h:np.array([int(h[i:i+2],16)/255 for i in (5,3,1)],np.float32) # 坐标用正面的厘米，左侧和盒顶是负的
P={n:cv2.imread(f'ryu/{n}.webp',-1).astype(np.float32)/255 for n in ('whole','line','logo','logo-c','ring','kick','brush')}; ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def lay(im,x,y,w): # 摆到摊开的盒子上，返回预乘的 RGBA
    p=im.copy(); p[...,:3]*=p[...,3:]; k=w*S/p.shape[1]; p=G(p,.38/k) if k<.95 else p; return cv2.warpAffine(p,np.float32([[k,0,(x-X0)*S],[0,k,(y-Y0)*S]]),(WW,HH),flags=cv2.INTER_LINEAR)
over=lambda b,t:b*(1-t[...,3:])+t
def save(n,q,k=90): a=q[...,3]; cv2.imwrite(O+n+'.webp',(np.dstack([q[...,:3]/np.maximum(a,1e-3)[...,None],a]).clip(0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,k])
one=lambda a:np.dstack([np.zeros_like(a)]*3+[a])

DRAGON=(-.92,-.42,7.05); LOGO=(2.50,3.00,2.76); FADE=(5.35,6.3,.42) # 龙和标志：左、上、宽；从哪到哪淡下去、剩几成
def dragon():
    q=lay(P['whole'],*DRAGON); y=(np.arange(HH,dtype=np.float32)/S+Y0)[:,None,None]; q=q*(1-ss(FADE[0],FADE[1],y)*(1-FADE[2])); m=lay(P['logo'],*LOGO)[...,3]; g=G(cv2.dilate(m,np.ones((21,21))),20)*q[...,3] # 标志背后压暗一点，只压在龙身上
    return over(np.dstack([q[...,:3]*(1-(g*.62).clip(0,1))[...,None],q[...,3]]),lay(P['logo-c'],*LOGO))

# 盒顶的标志：四个字拆开，底对齐排成一行
def line(gap=(4,30,6),up=(0,0,8,0)):
    L=P['logo'][...,3]; n,lab,st,_=cv2.connectedComponentsWithStats((L>.35).astype(np.uint8)); cx,cy=st[:,0]+st[:,2]/2,st[:,1]+st[:,3]/2; big=[i for i in range(1,n) if st[i,4]>1500]; gs=[]
    for f in (lambda i:cx[i]<800 and cy[i]<640,lambda i:cx[i]>800 and cy[i]<660,lambda i:480<cx[i]<1080 and cy[i]>680,lambda i:cx[i]>1080 and cy[i]>680): a=L*cv2.dilate(np.isin(lab,[i for i in big if f(i)]).astype(np.uint8),np.ones((5,5))); ys,xs=np.where(a>.05); gs.append(a[ys.min():ys.max()+1,xs.min():xs.max()+1])
    h=max(g.shape[0] for g in gs); o=np.zeros((h+20,sum(g.shape[1] for g in gs)+sum(gap)+8),np.float32); x=4
    for i,g in enumerate(gs): y=h+10-g.shape[0]-up[i]; o[y:y+g.shape[0],x:x+g.shape[1]]=np.maximum(o[y:y+g.shape[0],x:x+g.shape[1]],g); x+=g.shape[1]+(gap[i] if i<3 else 0)
    return one(o)
# 字后面那笔红：标志上的笔触拉长，沿一道浅弧走，左边起笔，往右越来越干
def swash(x0,x1,low,R,th,head=80,tail=.36,seed=11):
    rng=np.random.default_rng(seed)
    def noise(h,w,sy,sx): n=cv2.GaussianBlur(rng.random((h,w)).astype(np.float32),(0,0),sigmaX=sx,sigmaY=sy); return (n-n.mean())/n.std()
    cx,cy=(x0+x1)/2,low-R; a0,a1=np.arcsin((x0-cx)/R),np.arcsin((x1-cx)/R); L,T=int((a1-a0)*R*S*2),int(th*S*2); p=P['brush'].copy(); p[...,:3]*=p[...,3:]; q=cv2.resize(p,(L,T),interpolation=cv2.INTER_CUBIC).clip(0,1); x=np.arange(L,dtype=np.float32)[None]; y=(np.arange(T,dtype=np.float32)[:,None]+.5)/T
    n=noise(T,L,1.1,26); q*=ss(-.25,.25,n+1.55-ss(L*tail,L*1.02,x)*3.1)[...,None]; q*=ss(0,5,x-noise(T,L,3.5,3.5)*3-head*(np.abs(y-.5)*2)**2.4-3)[...,None]
    yy,xx=np.mgrid[0:HH,0:WW].astype(np.float32); px,py=xx/S+X0-cx,yy/S+Y0-cy; return cv2.remap(q,((np.arctan2(px,py)-a0)/(a1-a0)*L).astype(np.float32),((R-np.hypot(px,py))/th*T).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=0)
def black(q,c='#0d0c0d'): return np.dstack([C(c)*q[...,3:],q[...,3]])
save('wrap',over(over(swash(.66,4.90,-.515,5.2,.52),black(lay(line(),.99,-1.785,3.55))),dragon()))

# 盒底：y 从 8.8 接着往下，越往里越淡，好让编码和日期看得清；标志后面那圈红也在这张里
x,y,w=DRAGON; f=lay(P['whole'],x,y-8.8,w)[int(2.3*S):int(4.6*S),int(2.3*S):int(7.8*S)]; f=f*(.27+.15*np.exp(-(np.arange(f.shape[0],dtype=np.float32)/S/.30)))[:,None,None]
r=P['ring']; k=1.06*S/r.shape[1]; r=cv2.resize(np.dstack([r[...,:3]*r[...,3:],r[...,3]]),None,fx=k,fy=k,interpolation=cv2.INTER_AREA); h=r.shape[0]; y0=round(.76*S-h*.46); r=r[max(0,-y0):]; y0=max(0,y0); t=f[y0:y0+r.shape[0],int(2.25*S):int(2.25*S)+r.shape[1]]; t[:]=over(t,r); save('foot',f,92)
# 背面的剪影：歪三度，直接出成整个背面大小
k=P['kick'][...,3]; z=5.12*S/k.shape[1]; k=G(k,.34/z); R=cv2.getRotationMatrix2D((k.shape[1]/2,k.shape[0]/2),-3,z); R[0,2]+=2.72*S-k.shape[1]/2; R[1,2]+=3.98*S-k.shape[0]/2; save('kick',one(cv2.warpAffine(k,R.astype(np.float32),(880,1408)).clip(0,1)),92)
a=P['logo'][...,3]; save('logo',one(cv2.resize(a,(900,round(900*a.shape[0]/a.shape[1])),interpolation=cv2.INTER_AREA)),92)
# 烟嘴上的线稿：细线加粗到印得出来
a=P['line'][...,3]; z=540/a.shape[1]; R=.55/z; n=int(np.ceil(R))*2+1; m=cv2.dilate(a,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))); q=R/((n-1)/2); save('line',one(cv2.resize(a*(1-q)+m*q,(540,round(a.shape[0]*z)),interpolation=cv2.INTER_AREA)))
print({n:os.path.getsize(O+n+'.webp')//1024 for n in ('wrap','foot','kick','logo','line')})
