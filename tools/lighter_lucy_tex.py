# 星空漆面 + 雕纹高低图。单位毫米，每毫米 S 像素；原点左下
import numpy as np
W,H=42.2,70.5
def fil(P,r,n=10):   # 多边形倒圆角
    out=[]; m=len(P)
    for i in range(m):
        a,b,c=[np.array(P[(i+k)%m],float) for k in(-1,0,1)]; u=(a-b)/np.linalg.norm(a-b); v=(c-b)/np.linalg.norm(c-b)
        th=np.arccos(np.clip(u@v,-1,1)); q=r[i] if isinstance(r,(list,tuple)) else r; d=q/np.tan(th/2); p,s=b+u*d,b+v*d
        for t in np.linspace(0,1,n): out.append(tuple((1-t)**2*p+2*t*(1-t)*(b*.72+(p+s)/2*.28)+t*t*s))
    return out
# 合盖的两面共用同一组转折，围住盖缝中央的银质浮雕。正面右侧让出滚轮。
shoulder=[(33.0,53.1),(29.7,53.1),(25.2,48.6),(17.0,48.6),(12.5,53.1),(9.0,53.1),(1.55,45.65)]
foot=[(1.55,28.95),(9.15,21.35),(9.15,1.48),(40.65,1.48)]
BODY=fil(foot+[(40.65,8.15),(33.0,15.8)]+shoulder,.59,6)
LID=fil([(1.55,69),(1.55,63.60),(9.0,56.15),(12.5,56.15),(17.0,60.65),
         (25.2,60.65),(29.7,56.15),(33.2,56.15),(40.65,63.6),(40.65,69)],.59,6)
BACK=fil(foot+[(40.65,45.65),(33.2,53.1)]+shoulder[1:],.59,6)
TRI=[(1.6,1.5),(7.5,1.5),(7.5,20.6),(1.6,26.5)]
if __name__=='__main__':
    import cv2
    from PIL import Image, ImageDraw
    from scipy.ndimage import gaussian_filter as G
    S=60; w,h=int(W*S),int(H*S); rng=np.random.default_rng(7)
    def noise(sc,oc=6,seed=0):
        r=np.random.default_rng(seed); a=np.zeros((h//4,w//4),'f4'); am=1; t=0
        for o in range(oc):
            k=max(2,int(sc*2**o)); n=r.random((int(k*H/W)+3,k+3)).astype('f4'); a+=am*cv2.resize(n,(w//4,h//4),interpolation=cv2.INTER_CUBIC); t+=am; am*=.55
        return a/t
    yy,xx=np.mgrid[0:h//4,0:w//4]; X=xx*4/S; Z=H-yy*4/S
    # 银河：从右上斜着往左下
    n1,n2,n3=noise(3,9,1),noise(5,9,2),.62*noise(9,8,3)+.38*noise(34,6,4)
    d=((X-20.5)-(Z-34)*.50+(n1-.5)*9)/np.hypot(1,.50); along=((X-20.5)*.50+(Z-34))/np.hypot(1,.50)
    band=np.exp(-(d/8.2)**2)*np.exp(-((along-3)/25)**2); core=np.exp(-(d/2.3)**2)*np.exp(-((along-1)/8.0)**2)
    n4=noise(26,7,11); mu,mv=(d/22+.5)*(w//4-1),(along/110+.5)*(h//4-1); st1=cv2.remap(n4,mu.astype('f4'),mv.astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT); n2=.35*n2+.65*(.5+(st1-st1.mean())*1.15)
    dust=np.clip((n2-.49)*4.2,0,1)*np.exp(-((d+1.1)/2.6)**2)*.85; cl=np.clip((.5*n3+.5*(.5+(st1-st1.mean())*1.3)-.34)*2.4,0,1)
    base=np.stack([.0014+.0008*n1,.0024+.0013*n1,.0060+.0034*n1],-1)
    neb=band[...,None]*(.75+.45*cl[...,None])*np.array([.040,.090,.232]); warm=(core*(.25+1.25*cl))[...,None]*np.array([.300,.262,.262])
    pk=(np.exp(-((d-4.2)/5)**2)*np.exp(-((along+9)/13)**2)*cl)[...,None]*np.array([.050,.018,.052])
    c=(base+neb+warm+pk)*(1-.80*dust[...,None]); c=cv2.resize(c.astype('f4'),(w,h),interpolation=cv2.INTER_CUBIC)
    c*=1+  .14*np.random.default_rng(3).normal(size=(h,w,1)).astype('f4')*np.clip(cv2.resize(band.astype('f4'),(w,h))[...,None]*1.2,0,1); c=np.clip(c,0,9)
    dens=cv2.resize((.72*band*(1-.7*dust)+.42*core+.10).astype('f4'),(w,h)); st=np.zeros((h,w,3),'f4')
    def put(n,lo,hi,sig,bias):
        k=0; T=np.zeros((h,w,3),'f4')
        while k<n:
            x,y=rng.integers(4,w-4),rng.integers(4,h-4)
            if rng.random()>dens[y,x]**bias: continue
            b=lo*(hi/lo)**(rng.random()**2.6); t=rng.random(); col=np.array([1,.96,.92])*(1-t)+np.array([.72,.84,1.])*t; T[y,x]+=b*col; k+=1
        for q in range(3): T[...,q]=G(T[...,q],sig)*2*np.pi*sig*sig
        return T
    st+=put(60000,.03,.20,1.35,2.3)+put(9000,.08,.42,1.8,1.3)+put(2600,.22,1.0,2.5,1.0)+put(520,.8,2.2,3.5,.8)
    hot=put(18,1.6,3.0,4.2,.6); st+=hot+G(hot,(14,14,0))*.35
    enc=lambda a:(np.clip(np.where(a<=.0031308,a*12.92,1.055*np.clip(a,1e-9,None)**(1/2.4)-.055),0,1)*255+.5).astype('uint8')
    near=st*.0; 
    Image.fromarray(enc(c+st*.75)).save('tex/sky.png')
    c0=(base+neb+warm+pk)*(1-.80*dust[...,None]); Image.fromarray(enc(cv2.resize(c0.astype('f4'),(420,702),interpolation=cv2.INTER_AREA))).save('tex/neb.png'); Image.fromarray(enc(st*.75)).save('tex/stars.png')      # 应用里分两层：银河沉得深，星星浮在上头
    a=np.clip(put(420,.5,1.6,2.6,.6).max(-1),0,1); Image.fromarray((a*255).astype('uint8')).save('tex/near.png')
    # 雕纹：斜线平行于窗的切边
    def hatch(size,poly,ang,pitch,f,ins=.0):
        ww,hh=int(size[0]*S),int(size[1]*S); Y,Xq=np.mgrid[0:hh,0:ww]; x=Xq/S; z=size[1]-Y/S
        M=Image.new('L',(ww,hh)); ImageDraw.Draw(M).polygon([(p[0]*S,(size[1]-p[1])*S) for p in poly],fill=255); m=np.asarray(M,'f4')/255
        t=(x*np.sin(ang)+z*np.cos(ang))/pitch; v=np.abs(((t%1)-.5)*2)**1.4      # 圆背的棱
        g=G(m,2.2); edge=np.clip(cv2.distanceTransform((m>.5).astype('uint8'),cv2.DIST_L2,5)/(S*.12),0,1)
        hgt=1-(m*(.25+.75*edge)*(.30+.70*v)); return G(hgt,1.1)*1.
    ang=np.arctan2(12.6,10.0)
    tri=fil(TRI,.45); hf=hatch((W,H),tri,ang,.60,1); Image.fromarray((hf*65535).astype('uint16')).save('tex/front.png')
    D=12.4; hs=hatch((D,H),fil([(1.5,3.0),(D-1.5,3.0),(D-1.5,19.0),(1.5,19.0)],.4),np.pi/4,.60,1); Image.fromarray((hs*65535).astype('uint16')).save('tex/side.png')
    Image.open('tex/sky.png').resize((633,1057)).save('tex/v.jpg',quality=92); print(hf.min(),hs.min())
