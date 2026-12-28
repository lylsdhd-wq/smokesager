import cv2, numpy as np
A='../assets/'; rng=np.random.default_rng(12)
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); to=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8); enc=lambda v:(np.sign(v)*np.abs(v)**.6*.5+.5)
def save(n,h,S,ro,q4,lim=1.5,q=92):
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*S; gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*S; c=lambda g:enc(np.clip(g,-lim,lim)/lim); cv2.imwrite(A+n+'.webp',to(np.block([[c(gx),c(gy)],[ro,q4]])),[cv2.IMWRITE_WEBP_QUALITY,q])
# 锡纸：真的皱法是一片片平面折出来的，不是波浪。反复沿随机直线对折，叠出大小折面；再压一层细菱格
S=70; W,H=int(15.6*S),int(11.1*S); y,x=np.mgrid[0:H,0:W].astype(np.float32)/S; px,py=x.copy(),y.copy(); h=np.zeros_like(x)
wx=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),.35*S); wy=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),.35*S); wx*=.05/wx.std(); wy*=.05/wy.std(); px+=wx; py+=wy
for i in range(150):
    a=rng.uniform(0,np.pi) if i%3 else rng.choice([0,np.pi/2])+rng.normal(0,.12); cx,cy=rng.uniform(0,15.6),rng.uniform(0,11.1); d=(px-cx)*np.cos(a)+(py-cy)*np.sin(a); t=-(px-cx)*np.sin(a)+(py-cy)*np.cos(a); L=rng.uniform(.5,2.6); amp=rng.uniform(.02,.085)*rng.choice([-1,1]); r=rng.uniform(.25,1.1)
    h+=amp*np.clip(1-np.abs(d)/r,0,1)*r*ss(L,L*.45,np.abs(t))
h=cv2.GaussianBlur(h,(0,0),1.1); big=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),.8*S); h+=big/big.std()*.012
save('foil-d',h,S,.15+.07*cv2.GaussianBlur(rng.random((H,W)).astype(np.float32),(0,0),1.0),np.full((H,W),0,np.float32),1.2,88)
# 金属拉丝和细划痕：打火机内胆、烟囱、盖子里面
N=768; b=rng.normal(0,1,(N,N)).astype(np.float32); b=np.hstack([b]*3); b=cv2.GaussianBlur(b,(0,0),sigmaX=42,sigmaY=.75)[:,N:2*N]; b/=b.std(); sc=np.zeros((N,N),np.float32)
for i in range(90): x0,y0=rng.integers(0,N,2); a=rng.normal(0,.35) if i%3 else rng.uniform(0,3.1); l=rng.uniform(20,170); cv2.line(sc,(int(x0),int(y0)),(int(x0+np.cos(a)*l),int(y0+np.sin(a)*l)),float(rng.uniform(.2,1)),1,cv2.LINE_AA)
save('steel-d',b*.0009-cv2.GaussianBlur(sc,(0,0),.7)*.0035,160,np.clip(.24+b*.013+sc*.10,0,1),np.zeros((N,N),np.float32),.5,90)
# 纸板：长纤维 + 纸浆颗粒
f=np.zeros((N,N),np.float32)
for i in range(5200): x0,y0=rng.integers(-20,N+20,2); a=rng.normal(.2,.7); l=rng.uniform(6,26); k=rng.normal(0,.35); pts=np.array([[x0+np.cos(a+k*t)*l*t,y0+np.sin(a+k*t)*l*t] for t in np.linspace(0,1,5)],np.int32); cv2.polylines(f,[pts],False,float(rng.uniform(.25,1)),1,cv2.LINE_AA)
g=cv2.GaussianBlur(rng.normal(0,1,(N,N)).astype(np.float32),(0,0),1.6); g/=g.std(); g2=cv2.GaussianBlur(rng.normal(0,1,(N,N)).astype(np.float32),(0,0),9); g2/=g2.std(); hp=cv2.GaussianBlur(f,(0,0),.8)*.0045+g*.0011+g2*.0014
save('board-d',hp[:512,:512],150,np.clip(.80+g*.03,0,1)[:512,:512],np.clip(.5+(f-f.mean())*.16+g*.05+g2*.07,0,1)[:512,:512],.8,80)
