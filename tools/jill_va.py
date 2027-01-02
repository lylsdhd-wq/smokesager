# VA-11 正面的 Jill：拿元梁给的干净原画（va/jill-raw.webp，原图是 Display P3，已转成 sRGB）换掉放大时弄脏的那张。cd tools && python3 jill_va.py，写回 va/jill.webp
# 两张是同一张画，M 是按特征点对出来的位置。原画只到脚踝，再往下沿用 va/jill.webp 里原来的，接在盒子上只剩淡淡一层的那一段里
import cv2, numpy as np, os
T=os.path.dirname(os.path.abspath(__file__))+'/va/'; H,W=2236,1792
M=np.array([[1.53326426,-7.25956e-4,1.98814218],[4.98008e-4,1.53263813,1.21661916]]); n=cv2.imread(T+'jill-raw.webp'); bg=np.median(n[:150,:250].reshape(-1,3),0)
C=2; A=M*C; A[:,2]=C*(M[:,2]+.5)-.5; w=cv2.warpAffine(n,A,(W*C,H*C),flags=cv2.INTER_LANCZOS4,borderValue=tuple(map(float,bg))).astype(np.float32) # 先放到两倍大再缩，省得走样
y=w@np.array([.114,.587,.299],np.float32); el=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)); z=np.clip(y+.6*(y-cv2.GaussianBlur(y,(0,0),2.)),cv2.erode(y,el),cv2.dilate(y,el)) # 线条的明暗稍微收紧，颜色不动；不超出周围本来就有的最亮和最暗，不起白边
w=cv2.resize(np.clip(w+(z-y)[...,None],0,255),(W,H),interpolation=cv2.INTER_AREA)
d=np.sqrt(((w-bg)**2).sum(-1)); a=np.clip((d-14)/26,0,1); a[270:660,410:690]=0 # 底色跟盒色是同一个蓝，边上的颜色原样盖上去就接得上；差得很小的是 JPEG 的碎点。酒杯另有一张 cup.webp，这里不要
# 原画的上边把两缕头发裁断了：白的那缕收成一个尖，细的那根也收尖
K=8; x0,x1,hh=1120,1240,40; P=lambda q:np.round((np.array(q,np.float32)-[x0,0]+.5)*K).astype(np.int32); t=np.linspace(0,1,60)[:,None]; bez=(1-t)**2*np.array([1136,1.])+2*t*(1-t)*np.array([1170,1.6])+t*t*np.array([1206,10.])
def ink(draw): m=np.zeros((hh*K,(x1-x0)*K),np.uint8); draw(m); return cv2.resize(m,(x1-x0,hh),interpolation=cv2.INTER_AREA).astype(np.float32)/255
over=ink(lambda m:cv2.fillPoly(m,[P([(x0,-2),*bez,(1207,7.6),(1232,12.6),(1232,-2)])],255)); line=ink(lambda m:cv2.polylines(m,[P(bez)],False,255,round(2.4*K),cv2.LINE_AA)); tip=ink(lambda m:cv2.fillPoly(m,[P([(1215.2,13),(1213.6,2),(1218.6,13)])],255))
s=(slice(0,hh),slice(x0,x1)); q=a[s]*(1-over); dark=np.maximum(line,tip); w[s]=w[s]*(1-dark[...,None]); a[s]=np.maximum(q,dark)
j=cv2.imread(T+'jill.webp',-1).astype(np.float32); ja=j[...,3]/255; t=np.clip((np.arange(H)-1600)/60,0,1); t=(t*t*(3-2*t))[:,None]
o=a*(1-t)+ja*t; c=((w*a[...,None])*(1-t)[...,None]+(j[...,:3]*ja[...,None])*t[...,None])/np.maximum(o,1e-3)[...,None]; cv2.imwrite(T+'jill.webp',np.clip(np.dstack([c,o*255])+.5,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,97])
