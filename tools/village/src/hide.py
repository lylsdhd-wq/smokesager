# 真皮子：高低、粗糙、颜色全是算出来的，不贴图。皮纹照黑皮书：一道道横着走、弯弯的细褶
from lib import *
def worms(w,h,seed,k=200,lam=.046,el=2.6):   # 只留一种粗细的横向波纹，再来回压几遍，长成一条条会分叉的褶
    H_,W_=round(h*k),round(w*k); rg=np.random.default_rng(seed); a=rg.normal(size=(H_,W_)).astype(np.float32); s=lam*k*.30
    wy=nd.zoom(nd.gaussian_filter(rg.normal(size=(H_//8+2,W_//8+2)),(5,7)),8,order=1)[:H_,:W_]; wy=wy/wy.std()*lam*k*.55
    for i in range(7): a=nd.gaussian_filter(a,(s,s*el))-nd.gaussian_filter(a,(s*1.9,s*1.9*el)); a=np.tanh(a/a.std()*1.15)
    yy,xx=np.mgrid[0:H_,0:W_].astype(np.float32); return nd.map_coordinates(a,[yy+wy,xx],order=1,mode='reflect')
def grain(w,h,seed,k=200,cw=.062,ch=.044):   # 手套上那种一粒一粒的皮纹：每粒鼓起来，中间是细沟
    from scipy.spatial import cKDTree
    H_,W_=round(h*k),round(w*k); rg=np.random.default_rng(seed); up=lambda a: nd.zoom(a,8,order=1)[:H_,:W_]; nl=lambda s:(lambda v:v/v.std())(nd.gaussian_filter(rg.normal(size=(H_//8+2,W_//8+2)).astype(np.float32),s))
    dx,dy=up(nl(2.0))*.016+up(nl(9))*.05,up(nl((1.6,3)))*.013+up(nl((7,11)))*.05; yy,xx=np.mgrid[0:H_,0:W_]/k
    nx,ny=int((w+.4)/cw),int((h+.4)/ch); gx,gy=np.meshgrid(np.arange(nx),np.arange(ny)); px=-.2+(gx+(gy%2)*.5+rg.uniform(-.42,.42,gx.shape))*cw; py=-.2+(gy+rg.uniform(-.42,.42,gx.shape))*ch; t=cKDTree(np.c_[px.ravel()/cw,py.ravel()/ch])   # 大小匀一点，不乱
    d,i=t.query(np.c_[((xx+dx)/cw).ravel(),((yy+dy)/ch).ravel()],k=2,workers=4); g=np.clip((d[:,1]-d[:,0]).reshape(H_,W_)/.55,0,1).astype(np.float32); r=rg.random(px.size).astype(np.float32)[i[:,0]].reshape(H_,W_); return np.sqrt(1-(1-g)**2),r
def hide(w,h,seed=1):
    k=200; g,r=grain(w,h,seed,k); H_,W_=g.shape; wv=worms(w,h,seed+3,k,lam=.15,el=3.4); rg=np.random.default_rng(seed+9); N=lambda s:(lambda v:v/v.std())(nd.gaussian_filter(rg.normal(size=(H_,W_)).astype(np.float32),s)); Nl=lambda s:(lambda v:v/v.std())(nd.zoom(nd.gaussian_filter(rg.normal(size=(H_//8+2,W_//8+2)),s),8,order=1)[:H_,:W_].astype(np.float32))
    big=Nl((9,16)); fold=G(wv,3)*np.clip(.5+.45*Nl((8,14)),0,1.2); pore=N(.9); worn=smooth(.7,2.2,big)
    z=g*(.56+.20*r)*(1-.35*worn)+fold*.30+Nl((3,8))*.07+pore*.02
    u=g*(.75+.35*r); c=np.stack([.036+.005*np.clip(Nl((12,18)),-1,1.5),np.full(g.shape,.034),.040+.003*np.clip(Nl((14,20)),-1,1)],-1)*(.45+.75*u)[...,None]*(1+.35*worn[...,None]+.14*fold[...,None]); d=np.clip(N(1.1)-3.5,0,1); c=c+np.array([.16,.14,.13])*d[...,None]
    ro=.47-.17*u-.05*worn+.02*pore+.03*Nl((6,10)); F=Face(w,h); sz=(F.c.shape[1],F.c.shape[0]); up=lambda a: np.asarray(Image.fromarray(a.astype(np.float32),'F').resize(sz,Image.BICUBIC))
    F.c=np.clip(np.stack([up(c[...,i]) for i in range(3)],-1),0,1).astype(np.float32); F.z=up(z).astype(np.float32); F.r=np.clip(up(ro),.22,.9).astype(np.float32); return F
def sfs(t,ang,eps=.004):
    h,w=t.shape; p=np.pad(t-t.mean(),((40,40),(0,0)),'reflect'); fy=np.fft.fftfreq(p.shape[0])[:,None]; fx=np.fft.fftfreq(w)[None]; a=np.radians(ang); D=2j*np.pi*(fx*np.cos(a)+fy*np.sin(a)); return np.fft.ifft2(np.fft.fft2(p)*np.conj(D)/(np.abs(D)**2+eps)).real[40:-40].astype(np.float32)
def motif(strip):   # 花边是一段段重复的，把好几段叠起来取中间值，皮纹抵消掉，只剩花纹的高低
    s=G(strip,.8); s=s-nd.gaussian_filter(s,(60,60)); n=s.shape[1]; best=None
    for p in range(90,330):
        v=float((s[:,:n-p]*s[:,p:]).mean()/s.std()**2)
        if best is None or v>best[0]*1.02: best=(v,p)
    p=best[1]; return np.median(np.stack([s[:,i*p:(i+1)*p] for i in range(n//p)]),0)
BK=None
def frame_h():
    a=lum(load('book.jpg'))
    def f(t,ang): t=np.tile(G(t,1.0),(1,3)); z=sfs(t,ang); n=t.shape[1]//3; z=z[:,n:2*n]; z-=nd.gaussian_filter(z,(40,40),mode=('nearest','wrap')); z=z/np.percentile(np.abs(z),99); return np.clip(z,-1.1,1.1)
    return f(motif(a[30:290,520:1210]),84),f(motif(a[520:1780,20:290].T),14)
def corner(n=560,U=3):   # 左上角那块银花：先分出枝条的形状，再把每根做成圆鼓鼓的，银色是材质，不带原图的光
    a=lum(load('book.jpg'))[:n,:n]; im=Image.new('L',(n,n),0); ImageDraw.Draw(im).polygon([(12,22),(550,22),(550,90),(478,205),(345,232),(330,300),(196,300),(192,420),(150,545),(12,545)],fill=255); reg=G(np.asarray(im,np.float32)/255,1)
    a=resize(a,n*U,n*U); reg=resize(reg,n*U,n*U); b=G(a,2.6); loc=G(nd.minimum_filter(G(a,12),75),25); m=smooth(.05,.085,b-loc)*reg; lab,q=nd.label(m>.5); sz=nd.sum(m>.5,lab,range(1,q+1)); m=m*nd.binary_dilation(np.isin(lab,1+np.where(sz>2600)[0]),iterations=4); hl=~(m>.5); lab,q=nd.label(hl); sz=nd.sum(hl,lab,range(1,q+1)); m=np.maximum(m,nd.binary_dilation(np.isin(lab,1+np.where(sz<260)[0]),iterations=2)*1.); m=smooth(.25,.75,G(m.astype(np.float32),2.2))
    e=nd.distance_transform_edt(m>.5); dome=np.sqrt(np.clip(1-(1-np.clip(e/15.,0,1))**2,0,1)); det=G(a,3.2)-G(a,18); z=G(dome,2.4)*.8+np.clip(det*3.0,-.5,.7)*m; occ=np.clip(.45+1.1*G(a,2.6)/.35,.45,1); return m,z.astype(np.float32),occ
def leatherbox(w,h,seed,sc=.0029,metal=True,crn=True,edge=True,base=None):   # 皮面 + 压出来的花边 + 四角银花。sc：书上一个像素在盒上是多少厘米
    F=hide(w,h,seed) if base is None else base; HH,WW=F.z.shape   # edge=False：只要四角银花，不压花边；base：直接画在给的那块皮上
    if edge:
        R=np.zeros((HH,WW),np.float32); t,l=frame_h()
        def strip(mo,length,y0):   # 一条花边，整数段铺满
            ph=int(mo.shape[0]*sc*S); n=max(1,round(length/(mo.shape[1]*sc))); pw=length*S/n; one=np.asarray(Image.fromarray(np.tile(mo,(1,3)),'F').resize((round(pw*3),ph),Image.BICUBIC)); x=(np.arange(round(length*S))%pw)+pw; xi=x.astype(int); fr=x-xi; return (one[:,xi]*(1-fr)+one[:,np.minimum(xi+1,one.shape[1]-1)]*fr).astype(np.float32)
        y0=int(30*sc*S*.9); tp=strip(t,w,0); lf=strip(l,h,0); yy,xx=np.mgrid[0:HH,0:WW]
        top=np.zeros_like(R); top[y0:y0+tp.shape[0]]=tp; lft=np.zeros_like(R); x0=int(20*sc*S); lft[:,x0:x0+lf.shape[0]]=lf.T
        d=tp.shape[0]+y0; ud=np.minimum(yy,HH-1-yy); ld=np.minimum(xx,WW-1-xx); A=top+top[::-1]; B=lft+lft[:,::-1]; R=np.where(ud<ld,A,B)   # 四角按 45 度拼，接缝都压在银花底下
        flat=smooth(d*1.05,d*.9,np.minimum(ud,ld).astype(np.float32)); F.z=F.z*(1-.55*flat)+R*1.15; F.c*=(1+np.clip(R,-.9,.6)*.38)[...,None]; F.r=np.clip(F.r-.10*np.clip(R,0,1),.2,.9)
    if not crn: return F
    m,z,occ=corner(); a,b=(next(i for i in range(200) if v[i]>.5) for v in (np.sort(m,1)[:,-60],np.sort(m,0)[-60])); m,z,occ=m[a:,b:],z[a:,b:],occ[a:,b:]; n=min(m.shape); m,z,occ=m[:n,:n],z[:n,:n],occ[:n,:n]   # 裁掉外沿的空，银花正好贴住盒边
    q=round(560*sc*S*1.0); m,z2,occ=resize(m,q,q),np.asarray(Image.fromarray(z,'F').resize((q,q),Image.LANCZOS)),resize(occ,q,q)
    for fx in (0,1):
        for fy in (0,1):
            g=lambda a:(a[:,::-1] if fx else a)[::-1] if fy else (a[:,::-1] if fx else a); sl=np.s_[-q:,:] if fy else np.s_[:q,:]; sy=slice(HH-q,HH) if fy else slice(0,q); sx=slice(WW-q,WW) if fx else slice(0,q); M=g(m); Z=g(z2); O=g(occ); sh=G(M,9); k=np.s_[sy,sx]
            if not metal: F.c[k]*=(1+M*(.35*(O-.6)))[...,None]*(1-.30*sh*(1-M))[...,None]; F.r[k]=F.r[k]*(1-M)+(F.r[k]-.07)*M; F.z[k]=F.z[k]*(1-.7*M)+(.35+Z*.75)*M; continue   # 只压花，不上金属
            F.c[k]*=(1-.45*sh*(1-M))[...,None]; F.c[k]=F.c[k]*(1-M[...,None])+np.array([.70,.70,.72])*O[...,None]*M[...,None]; F.m[k]=np.maximum(F.m[k],M); F.r[k]=F.r[k]*(1-M)+(.30+.18*(1-O))*M; F.z[k]=F.z[k]*(1-M)+(.95+Z*.95)*M
    return F
def shade(F,bump=.018):
    zz=F.z*bump*S; gx=nd.sobel(zz,1)/8; gy=nd.sobel(zz,0)/8; nrm=1/np.sqrt(1+gx**2+gy**2); L_=np.clip((gx*.45+gy*.62+.62)*nrm,0,1); hv=np.clip((gx*.26+gy*.36+.90)*nrm,0,1); sp=hv**(2/np.clip(F.r,.15,1)**4*.5+1)/np.clip(F.r,.2,1)**2; b=F.c**2.2; img=b*(1-F.m[...,None])*L_[...,None]*2.4+.012*sp[...,None]+b*F.m[...,None]*(.35*L_+.16*sp)[...,None]; return Image.fromarray((np.clip(img,0,1)**(1/2.2)*255).astype(np.uint8))
