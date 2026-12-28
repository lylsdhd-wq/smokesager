import cv2, numpy as np
# 背景：她身后的冰洞，用圆形光圈虚化
b=cv2.imread('../assets/bg.webp').astype(np.float32)/255; print(b.shape); b=cv2.resize(b,(900,int(900*b.shape[0]/b.shape[1])))**2.2
l=b.max(2); b=b+ (np.clip(l-.42,0,1)**1.4*7)[...,None]*b
def disc(a,rad):
    s=2*rad+1; yy,xx=np.mgrid[-rad:rad+1,-rad:rad+1]; k=(xx*xx+yy*yy<=rad*rad).astype(np.float32); k*=.8+.35*(np.hypot(xx,yy)/rad)**4; return cv2.filter2D(a,-1,k/k.sum(),borderType=cv2.BORDER_REFLECT)
b=cv2.GaussianBlur(b,(0,0),3); b=disc(b,26); rng=np.random.default_rng(4)
for i in range(46):
    cx,cy=rng.integers(0,900),int(rng.normal(b.shape[0]*.5,b.shape[0]*.2)); rad=int(rng.integers(9,27)); m=np.zeros(b.shape[:2],np.float32); cv2.circle(m,(cx,cy),rad,1,-1,cv2.LINE_AA); e=np.zeros_like(m); cv2.circle(e,(cx,cy),rad,1,2,cv2.LINE_AA); m=cv2.GaussianBlur(m,(0,0),1.2)*.75+cv2.GaussianBlur(e,(0,0),1.1)*.4; b+=m[...,None]*np.array([1.,.8,.42],np.float32)*rng.uniform(.02,.16)
b=b/b.max()*1.0; cv2.imwrite('../assets/cave.webp',((np.clip(b*1.9,0,1)**(1/2.2))*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])

