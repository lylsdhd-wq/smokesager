# VA-11 HALL-A 烟灰缸：啤酒罐剪一半，这里排罐身的图。画是元梁给的原声封面（va/ost.webp），他说字不能留原声的，重新设计过，酒是自己编的「ヴァルハラ生ビール」。cd tools && python3 can_va.py [输出目录]
#   350 毫升罐，直径 66 毫米，一圈 20.73 厘米，正反两面一样，各是一条白边（1.865）加一幅封面画（8.5）。单位厘米，y 从桌面往上；画的下沿在 1.2。整罐都排了，应用里只用剪剩的下面 5.2 厘米
import cv2,numpy as np,sys,os
from PIL import Image,ImageDraw,ImageFont
S=int(os.environ.get('S',200)); WU=10.365; ST=1.865; Y0,Y1=1.2,10.2; W,H=round(WU*S),round((Y1-Y0)*S); O=(sys.argv[1] if len(sys.argv)>1 else '../assets/va').rstrip('/')+'/'; os.makedirs(O,exist_ok=True); f=lambda n,px:ImageFont.truetype('va/'+{'osw':'oswald'}.get(n,n)+'.ttf',round(px))
c=cv2.imread('va/ost.webp')[...,:3]; k=c.shape[1]/1188; c=c[round(6*k):round(1258*k),round(9*k):round(1181*k)]; ah,aw=c.shape[:2]
# 「COMPLETE SOUND COLLECTION」那行拿掉：天空是一大片软的颜色，直接补平
m=np.zeros((ah,aw),np.uint8); x0,x1,y0,y1=[round(v*k) for v in (200,662,214,262)]; reg=c[y0:y1,x0:x1].astype(np.float32); bl=cv2.medianBlur(c,61)[y0:y1,x0:x1].astype(np.float32); d=np.abs(reg-bl).max(-1)>14; m[y0:y1,x0:x1]=cv2.dilate(d.astype(np.uint8),np.ones((7,7))); c=cv2.inpaint(c,m,7,cv2.INPAINT_TELEA)
art=cv2.resize(c,(round((WU-ST)*S),round((WU-ST)*S*ah/aw)),interpolation=cv2.INTER_AREA)
A=np.zeros((H,W,3),np.uint8); X=round(ST*S); h=art.shape[0]
if h>=H: A[:,X:X+art.shape[1]]=art[h-H:]
else: A[H-h:,X:X+art.shape[1]]=art; A[:H-h,X:X+art.shape[1]]=art[:1]
im=Image.fromarray(A[...,::-1]).convert('RGB'); dr=ImageDraw.Draw(im); P='#2c1458'; toy=lambda y:round((Y1-y)*S) # y：离桌面多高
u=(WU-ST)/1172; U=lambda x:(ST+(x-9)*u)*S; V=lambda y:H-(1258-y)*u*S # 封面画上的坐标
# 标题下面那行
t='CRAFT BEER'; q=f('bebas',.40*S); w=dr.textlength(t,font=q)+9*.05*S; b='生ビール'; q2=f('jp',.31*S); w2=dr.textlength(b,font=q2); cx=U(440); x=cx-(w+.32*S+w2)/2; y=V(246)
for ch in t: dr.text((x,y),ch,font=q,fill='#a03092',anchor='lm'); x+=dr.textlength(ch,font=q)+.05*S
dr.ellipse((x+.09*S,y-.03*S,x+.15*S,y+.03*S),fill='#a03092'); dr.text((x+.27*S,y),b,font=q2,fill='#a03092',anchor='lm')
# 正面下沿：她左边那截围栏上，两行，不压到人
def track(x,y,t,q,fill,tr): 
    for ch in t: dr.text((x,y),ch,font=q,fill=fill,anchor='ls'); x+=dr.textlength(ch,font=q)+tr*S
    return x
def fit(t,n,w,tr): # 字号：正好 w 厘米宽
    q=f(n,1000); L=sum(q.getlength(ch) for ch in t)/1000; return f(n,(w-tr*(len(t)-1))*S/L)
xl=ST+.34; wd=2.86; l1='350ml · ALC. 5.0%'; l2='GLITCH CITY BREWING'; q1=fit(l1,'osw',wd,.03); q2=fit(l2,'osw',wd,.035); hi=lambda q:-q.getbbox('H',anchor='ls')[1]/S; b2=1.2+.34; b1=b2+hi(q2)+.16; track(xl*S,toy(b1),l1,q1,'#f6f1f7',.03); track(xl*S,toy(b2),l2,q2,'#f6f1f7',.035)
# 白边：照原来腰封的排法，字换成啤酒的
sw=X; base=np.ones((H,sw,3),np.float32)*np.array([245,240,236],np.float32); yy,xx=np.mgrid[0:H,0:sw].astype(np.float32); g=np.exp(-((yy-.16*H)/(.10*H))**2)[...,None]*.55; base=base*(1-g)+np.array([236,150,205],np.float32)*g; g=np.exp(-((yy-(.60*H+.10*(xx-sw/2)))/(.055*H))**2)[...,None]*.42; base=base*(1-g)+np.array([240,214,150],np.float32)*g
s=Image.fromarray(base.astype(np.uint8)); ds=ImageDraw.Draw(s); q=f('dela',.92*S); 
def column(x,y,t,q,step): # 竖排，长音要转成竖的
    for ch in t:
        z=round(step*S*1.3); g_=Image.new('L',(z,z),0); ImageDraw.Draw(g_).text((z/2,z/2),ch,font=q,fill=255,anchor='mm'); bb=g_.getbbox(); 
        if ch=='ー': g_=g_.rotate(-90)
        s.paste(Image.new('RGB',g_.size,P),(round(x*S-z/2),round(y*S)),g_); y+=step
    return y
t='ヴァルハラ生ビール'; top=(Y1-1.2)-2.15-len(t)*.735; column(.66,top-.16,t,f('dela',.80*S),.735)
r=Image.new('L',(round(7.0*S),round(.6*S)),0); dq=ImageDraw.Draw(r); e='GLITCH CITY BREWING'; qe=f('bebas',.52*S); x=0
for ch in e: dq.text((x,.08*S),ch,font=qe,fill=255); x+=dq.textlength(ch,font=qe)+.045*S
r=r.crop((0,0,round(x),r.size[1])).rotate(-90,expand=True); s.paste(Image.new('RGB',r.size,P),(round(1.24*S),round(top*S)),r)
# 底下：酒精、容量、铝罐的回收标志、提醒
yb=(Y1-1.2)-1.82; qs=f('jp',.150*S); lines=['生ビール（非熱処理）','内容量 350ml','アルコール分 5%']
for i,l in enumerate(lines): ds.text((.20*S,(yb+i*.225)*S),l,font=qs,fill=P)
ds.text((.20*S,(yb+.70)*S),'お酒は20歳になってから。',font=f('jp',.123*S),fill=P)
cx,cy,R=.50*S,(yb+1.27)*S,.27*S; ds.arc((cx-R,cy-R,cx+R,cy+R),-60,200,fill=P,width=round(.045*S)); ds.arc((cx-R,cy-R,cx+R,cy+R),230,280,fill=P,width=round(.045*S))
for a in (205,-62): a_=np.radians(a); p=np.array([cx+R*np.cos(a_),cy+R*np.sin(a_)]); tg=np.array([-np.sin(a_),np.cos(a_)])*(1 if a>0 else -1); n=np.array([np.cos(a_),np.sin(a_)]); ds.polygon([tuple(p+tg*.13*S),tuple(p+n*.075*S-tg*.01*S),tuple(p-n*.075*S-tg*.01*S)],fill=P)
ds.text((cx,cy),'アルミ',font=f('jp',.145*S),fill=P,anchor='mm'); ds.text((.90*S,(yb+1.13)*S),'のんだあとは',font=f('jp',.120*S),fill=P); ds.text((.90*S,(yb+1.31)*S),'リサイクル',font=f('jp',.120*S),fill=P)
im.paste(s,(0,0)); im.save('/tmp/can-label.png'); a=np.asarray(im)[...,::-1][H-round(5.2*S):]; cv2.imwrite(O+'can.webp',cv2.resize(a,(1536,771),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,90]); print(os.path.getsize(O+'can.webp')//1024,'KB')
