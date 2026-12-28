import cv2, numpy as np, sys
# python3 sky_snake.py <元梁给的白花地截图>
# 食蛇者的背景：林子里的一片白花，虚到只剩颜色和光斑。底子是元梁给的那张截图的颜色。只有上半张会用到（地平线在 0.545）
O='../assets/snake/'; F=sys.argv[1]; W,H=900,640; AR=(H/48)/(W/34); rng=np.random.default_rng(5); f=(cv2.imread(F)[:800].astype(np.float32)/255)**2.2
s=cv2.resize(f[:330,:],(W,round(H*.60)),interpolation=cv2.INTER_AREA); s=cv2.GaussianBlur(s,(0,0),46,sigmaY=30); g=cv2.resize(f[330:800],(W,H-s.shape[0]),interpolation=cv2.INTER_AREA); g=cv2.GaussianBlur(g,(0,0),40); b=np.vstack([s,g]); b=cv2.GaussianBlur(b,(0,0),16)
y,x=np.mgrid[0:H,0:W].astype(np.float32); u=x/W; v=y/H/.545; l=b.mean(-1,keepdims=True); b=l+(b-l)*.62; b*=(.10+.74*np.exp(-((u-.52)/.30)**2)*np.exp(-((v-.80)/.55)**2))[...,None]*np.array([.90,1.0,.93],np.float32)
for i in range(46): # 逆光里飘着的花瓣，全虚成光斑
    cx,cy=int(rng.integers(0,W)),int(rng.normal(H*.38,H*.14)); r=int(rng.integers(5,20)); m=np.zeros((H,W),np.float32); cv2.ellipse(m,(cx,cy),(r,round(r*AR)),0,0,360,1,-1,cv2.LINE_AA); e=np.zeros_like(m); cv2.ellipse(e,(cx,cy),(r,round(r*AR)),0,0,360,1,2,cv2.LINE_AA); m=cv2.GaussianBlur(m,(0,0),1.3)*.75+cv2.GaussianBlur(e,(0,0),1.1)*.4; b+=m[...,None]*np.array([(.62,.95,.80),(.35,.80,.50),(.70,1.,.98)][i%3],np.float32)*float(rng.uniform(.02,.13))
cv2.imwrite(O+'cave.webp',(np.clip(b,0,1)**(1/2.2)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
for n in ('env','env-m'):
    r=(cv2.imread('../assets/'+n+'.webp')[...,::-1].astype(np.float32)/255)**2.2; e=r/(1-r*.985); l=e@np.array([.3,.59,.11],np.float32); d=np.maximum(e[...,2]-e[...,0],0); w=np.maximum(e[...,0]-e[...,2],0); o=np.stack([l-d*.05+w*.22,l+d*.10+w*.07,l-d*.10-w*.18],-1).clip(0,30); q=(o/(1+o*.985))**(1/2.2); cv2.imwrite(O+n+'.webp',(q[...,::-1]*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
