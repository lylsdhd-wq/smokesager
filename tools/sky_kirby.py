import cv2, numpy as np
# 卡比的背景：傍晚的天，粉紫渐变，虚化的云和光斑。只有上半张会用到（地平线在 0.545）
W,H=900,640; AR=(H/48)/(W/34); y,x=np.mgrid[0:H,0:W].astype(np.float32); v=y/H/.545; u=x/W; rng=np.random.default_rng(8); ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
stops=[(0,(.020,.010,.070)),(.40,(.075,.022,.17)),(.72,(.34,.060,.27)),(.92,(.78,.22,.34)),(1.02,(1.,.50,.42)),(1.2,(.55,.16,.26)),(2,(.05,.02,.08))]; b=np.stack([np.interp(v,[s[0] for s in stops],[s[1][c] for s in stops]) for c in range(3)],-1).astype(np.float32)
n=lambda s,sy:(lambda q:(q-q.min())/(q.max()-q.min()))(cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),sigmaX=s,sigmaY=sy,borderType=cv2.BORDER_REFLECT)); c=ss(.45,.8,n(70,26)*.65+n(28,12)*.35)*ss(.25,.6,v)*ss(1.05,.85,v); b+=c[...,None]*np.array([.60,.24,.36],np.float32)*(.35+.65*v[...,None]); b*=(.62+.5*np.exp(-((u-.5)/.30)**2))[...,None]
b=cv2.GaussianBlur(b.astype(np.float32),(0,0),11)
for i in range(58):
    cx,cy=rng.integers(0,W),int(rng.normal(H*.42,H*.13)); r=int(rng.integers(6,24)); m=np.zeros((H,W),np.float32); cv2.ellipse(m,(int(cx),cy),(r,round(r*AR)),0,0,360,1,-1,cv2.LINE_AA); e=np.zeros_like(m); cv2.ellipse(e,(int(cx),cy),(r,round(r*AR)),0,0,360,1,2,cv2.LINE_AA); m=cv2.GaussianBlur(m,(0,0),1.3)*.75+cv2.GaussianBlur(e,(0,0),1.1)*.4; b+=m[...,None]*np.array([(1.,.72,.34),(1.,.45,.62),(.8,.62,1.)][i%3],np.float32)*float(rng.uniform(.03,.20))
cv2.imwrite('../assets/kirby/cave.webp',(np.clip(b*.95,0,1)[...,::-1]**(1/2.2)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
# 反光用的灯：沿用影棚那两套，偏蓝的部分转成粉
for n in ('env','env-m'):
    r=(cv2.imread('../assets/'+n+'.webp')[...,::-1].astype(np.float32)/255)**2.2; e=r/(1-r*.985); l=e@np.array([.3,.59,.11],np.float32); d=np.maximum(e[...,2]-e[...,0],0); w=np.maximum(e[...,0]-e[...,2],0); o=np.stack([l+d*.62+w*.45,l-d*.10,l+d*.34-w*.35],-1).clip(0,30); q=(o/(1+o*.985))**(1/2.2); cv2.imwrite('../assets/kirby/'+n+'.webp',(q[...,::-1]*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
