import cv2,numpy as np,scipy.sparse as sp,scipy.sparse.linalg as sl,time,sys
# 把元梁给的平面龙雕成高低图，给 lighter_ryu.py 用。cd tools && python3 carve_ryu.py，十几秒，输出 /tmp/dragon.npz（高低，厘米）
#   whole 是上色的龙，shade 是分色块的底稿（黄、橙是爪和牙，蓝是背鳍），line 是线稿。先按部位拆块，每一块自己鼓起来，再一层压一层叠上去，最后把线刻进去
rd=lambda n:cv2.imread('ryu/'+n+'.webp',-1).astype(np.float32)/255
D=rd('shade'); L=rd('line')[...,3]; WHO=rd('whole'); H,W=L.shape; al=np.maximum(D[...,3],WHO[...,3])
hsv=cv2.cvtColor(D[...,:3],cv2.COLOR_BGR2HSV); h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]; ok=(D[...,3]>.5)&(L<.6)
red=((WHO[...,2]-WHO[...,1])>.18)&(WHO[...,3]>.5)
yel=ok&(h>40)&(h<62)&(s>.42)&(v>.35); org=ok&(h>12)&(h<=38)&(s>.24)&(v>.35)&~red; bei=ok&(h>32)&(h<62)&(s>.10)&(s<=.42)&(v>.35); blu=ok&(h>200)&(h<250)&(s>.12)&(v>.25)

# 龙拆成一块一块：先用手画的大概范围，再让边界自己贴到线稿的黑线上
PO=dict(
 head=[(62,250),(82,120),(130,172),(152,132),(172,185),(245,192),(285,205),(240,150),(190,140),(200,62),(240,40),(262,5),(310,0),(332,18),(352,45),(345,92),(372,115),(392,125),(430,112),(452,50),(505,45),(508,100),(535,108),(518,165),(545,178),(562,230),(588,270),(600,305),(590,318),(535,302),(505,312),(528,350),(530,378),(505,380),(478,372),(470,400),(478,440),(470,500),(448,470),(440,425),(428,405),(405,440),(392,432),(385,380),(352,408),(338,345),(300,338),(255,372),(198,350),(182,385),(152,375),(130,350),(95,335),(70,305)],
 arm=[(205,425),(262,432),(300,455),(312,520),(340,550),(372,545),(395,520),(402,470),(410,425),(440,440),(470,462),(462,520),(445,545),(420,572),(430,594),(470,590),(500,562),(524,575),(527,607),(490,614),(440,620),(425,638),(440,670),(480,690),(530,694),(560,677),(578,640),(585,600),(600,563),(622,558),(640,590),(680,625),(715,640),(737,660),(737,692),(717,702),(727,722),(702,737),(692,768),(672,772),(655,748),(640,778),(605,787),(590,772),(560,784),(520,777),(480,757),(440,747),(398,742),(368,702),(338,642),(306,592),(280,556),(282,520),(262,482),(238,457)],
 orb=[(603,170),(615,135),(640,108),(680,88),(720,82),(765,92),(800,115),(822,145),(832,180),(828,220),(812,250),(790,266),(740,276),(690,272),(650,250),(618,215)],
 leg=[(395,962),(420,975),(405,1000),(395,1020),(350,1050),(320,1060),(290,1100),(275,1130),(250,1160),(245,1200),(238,1215),(285,1205),(305,1208),(320,1240),(338,1245),(335,1275),(345,1290),(370,1310),(382,1330),(378,1365),(350,1378),(330,1390),(322,1375),(335,1345),(315,1318),(290,1310),(262,1330),(240,1348),(210,1350),(215,1390),(200,1420),(203,1452),(180,1490),(160,1492),(135,1480),(118,1498),(116,1470),(140,1440),(158,1420),(152,1380),(152,1330),(135,1270),(150,1240),(165,1180),(175,1130),(195,1100),(215,1075),(250,1060),(290,1050),(325,1030),(340,1000),(345,975),(368,965)],
 hand2=[(698,962),(712,945),(745,950),(770,948),(795,935),(808,955),(812,985),(800,1000),(812,1035),(810,1070),(800,1095),(782,1115),(770,1095),(768,1060),(750,1050),(720,1050),(690,1045),(665,1040),(650,1025),(675,1010),(695,1000)],
 tailB=[(565,1080),(582,1110),(590,1140),(605,1155),(622,1165),(640,1200),(680,1212),(720,1235),(760,1250),(800,1270),(835,1300),(865,1340),(890,1380),(905,1430),(905,1470),(890,1510),(870,1500),(845,1470),(824,1440),(824,1395),(805,1352),(780,1320),(740,1300),(690,1280),(650,1260),(620,1235),(595,1210),(575,1175),(562,1130)],
 tailA=[(745,905),(700,880),(715,840),(760,845),(790,828),(815,838),(800,870),(780,900),(800,930),(835,960),(858,990),(880,1040),(885,1090),(870,1140),(845,1190),(815,1230),(835,1300),(790,1300),(730,1290),(716,1340),(712,1380),(735,1440),(770,1475),(810,1480),(845,1470),(868,1430),(905,1470),(880,1520),(830,1548),(780,1555),(720,1540),(670,1510),(635,1460),(608,1390),(603,1320),(620,1255),(640,1210),(690,1190),(735,1140),(770,1090),(800,1060),(812,1010),(790,980),(760,940)],
 low=[(425,832),(480,812),(560,815),(620,835),(700,870),(715,920),(700,1000),(655,1035),(590,1065),(545,1080),(520,1100),(502,1130),(494,1180),(472,1235),(430,1277),(350,1303),(300,1295),(250,1260),(200,1290),(130,1230),(100,1150),(85,1100),(95,1030),(130,970),(180,920),(250,895),(330,900),(400,885),(425,860)],
 coil=[(262,640),(275,590),(300,545),(360,500),(350,440),(395,400),(480,400),(560,385),(600,370),(680,385),(760,395),(840,410),(880,460),(905,520),(915,600),(905,680),(870,745),(800,790),(700,812),(600,815),(500,822),(400,830),(330,810),(290,760),(268,700)])
ORDER=['coil','low','tailA','tailB','orb','head','arm','leg','hand2'] # 后面的压在前面的上面
def pmask(p,k=1.25): m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.round(np.array(p,np.float32)*k).astype(np.int32)],1); return m
def snap(): # 每一块往里缩一圈当种子，中间那圈让黑线来定
    PM={n:pmask(PO[n]) for n in ORDER}; top=np.zeros((H,W),np.int32)
    for i,n in enumerate(ORDER): top[PM[n]>0]=i+1
    mk=np.zeros((H,W),np.int32); E=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17))
    for i in range(len(ORDER)): mk[cv2.erode((top==i+1).astype(np.uint8),E)>0]=i+2
    out=(al<.3)|((top==0)&(cv2.dilate((top>0).astype(np.uint8),E)==0)); mk[out]=1
    ridge=(cv2.GaussianBlur(L,(0,0),2.0)*255).astype(np.uint8); w=cv2.watershed(np.dstack([ridge]*3),mk.copy()); w[w<1]=1; w=cv2.medianBlur(w.astype(np.uint8),7); return w

CM=W/2.92 # 每厘米多少像素
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
E=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*n+1,2*n+1)); close=lambda m,n:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,E(n)); opn=lambda m,n:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,E(n))
def big(m,a): n,lab,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8)); return np.isin(lab,[i for i in range(1,n) if st[i,4]>a]).astype(np.uint8)
def holes(m,a): return 1-big(1-m.astype(np.uint8),a) # 填掉小洞
def puff(m,k=2): # 一块形状自己鼓起来：细长的地方正好是半圆管子。返回厘米
    q=cv2.resize(m.astype(np.float32),(W//k,H//k),interpolation=cv2.INTER_AREA)>.5; q[0]=q[-1]=0; q[:,0]=q[:,-1]=0; ix=np.full(q.shape,-1); n=int(q.sum()); ix[q]=np.arange(n); yy_,xx_=np.nonzero(q); r=np.arange(n); I=[r];J=[r];V=[np.full(n,4.)]
    for dy,dx in ((0,1),(0,-1),(1,0),(-1,0)): t=ix[yy_+dy,xx_+dx]; g=t>=0; I.append(r[g]);J.append(t[g]);V.append(np.full(g.sum(),-1.))
    A_=sp.csc_matrix((np.concatenate(V),(np.concatenate(I),np.concatenate(J))),shape=(n,n)); u=sl.spsolve(A_,np.ones(n)); o=np.zeros(q.shape,np.float32); o[q]=np.sqrt(np.maximum(2*u,0)); return cv2.resize(o,(W,H),interpolation=cv2.INTER_CUBIC).clip(0)*k/CM*(G(m,1.2)>.02)
low_=lambda h,top,k=.55:top*(1-np.exp(-h*k/top)) # 压扁：细的保留，粗的封顶
# 细的东西：线稿圈出来的一格一格里，挑落在范围里的
nc,cell,cst,_=cv2.connectedComponentsWithStats(((L<.5)&(al>.3)).astype(np.uint8),connectivity=4)
def cells(polys,need=.6,grow=2):
    m=np.zeros((H,W),np.uint8)
    for p in polys: m|=pmask(p)
    n=np.bincount(cell[m>0],minlength=nc); k=(n>need*cst[:,4]); k[0]=False; return close(cv2.dilate(k[cell].astype(np.uint8),E(grow)),2)
def ribbon(pts,r): # 沿一条线画粗细渐变的带子（坐标是 0.8 倍图上的）
    p=np.array(pts,np.float32)*1.25; t=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; q=np.linspace(0,t[-1],240); from_=lambda a:np.interp(q,t,a); x,y=from_(p[:,0]),from_(p[:,1]); k=np.ones(15)/15; pad=lambda a:np.convolve(np.pad(a,7,mode='edge'),k,'valid'); x,y=pad(x),pad(y); m=np.zeros((H,W),np.uint8)
    for i in range(240): cv2.circle(m,(int(x[i]),int(y[i])),max(2,int(np.interp(i/239,[0,1],r)*1.25)),1,-1)
    return m
WHISK=[([(300,45),(312,22),(330,4),(352,2),(372,8),(400,40),(440,68),(500,80),(540,105),(565,145),(580,185),(600,222),(618,242)],(9,4)),([(288,214),(262,225),(245,240),(236,275),(245,315),(285,350),(340,372),(400,385),(440,400),(490,440),(525,495),(555,555),(590,600),(652,668)],(11,3))]
TIPS=[[(560,193),(620,195),(658,206),(645,214),(600,214),(572,212)],[(585,238),(660,238),(744,249),(738,260),(660,259),(600,258)],[(640,345),(690,356),(660,362),(630,360)],[(640,415),(727,464),(700,462),(640,440)],[(728,632),(757,650),(803,720),(820,770),(793,748),(752,692),(734,660)],[(850,318),(937,346),(880,345)]]
FING=[[(568,95),(628,90),(626,122),(616,140),(614,172),(600,172),(580,150),(570,125)],[(686,62),(698,36),(735,31),(747,38),(750,82),(735,90),(722,80),(715,77),(698,92)],[(824,166),(845,156),(864,168),(872,192),(862,212),(840,208),(828,218)]]

t0=time.time(); w=snap(); idx={n:i+2 for i,n in enumerate(ORDER)}; reg={n:(w==idx[n]).astype(np.uint8) for n in ORDER}; hd=reg['head']
horn=close(big(close(bei,4),900)|cells(TIPS,.55),5); whisk=np.zeros((H,W),np.uint8)
for p,r in WHISK: whisk|=ribbon(p,r)
ZONE=pmask([(545,185),(760,235),(948,328),(948,362),(700,385),(742,475),(832,778),(778,765),(640,560),(540,425),(492,308)]); horn&=ZONE; n=np.bincount(cell[whisk>0],minlength=nc); k=n>.62*cst[:,4]; k[0]=False; whisk=close(cv2.dilate(k[cell].astype(np.uint8),E(2)),3)&cv2.dilate(whisk,E(4))
flame=big(close(red&~((hd>0)|(reg['orb']>0)),4),900)&(1-horn)&(1-whisk); fin=big(close(blu,3),500)&(1-hd)&(1-horn)&(1-reg['orb']); fing=cells(FING,.5); claw=big(close((yel|org),3),260)&(1-hd)&(1-horn); reg.update(horn=horn,whisk=whisk,flame=flame,fin=fin,fing=fing,claw=claw)
done_=np.zeros((H,W),np.uint8)
for m in reg.values(): done_|=m
reg['rest']=big(opn((al>.5)&(done_==0),3),120); print('分块',round(time.time()-t0,1))
R=lambda *n:np.clip(sum(reg[k].astype(int) for k in n),0,1).astype(np.uint8); dt=lambda m:cv2.distanceTransform(m.astype(np.uint8),cv2.DIST_L2,5)/CM; Z=np.zeros((H,W),np.float32); Hh=Z.copy(); lum=(D[...,:3].max(-1)*.6+D[...,:3].min(-1)*.4)*(1-L); inside=lambda n,ex=2:cv2.dilate(pmask(PO[n]),E(ex)) # 一块在遮挡底下接着长
def lay_(m,own,step=0.,f=1.,sg=14): # 压在下面那层上：先托着底下的起伏，再加自己的厚度
    global Hh; m=m.astype(np.float32); b=G(np.maximum(Hh,0),sg)*f; soft=np.clip(G(m,1.0),0,1); Hh=Hh*(1-soft)+(b+step+own)*soft
# 上半截身子是一个圈：外沿往里是一根粗管子
top=R('arm','horn','flame','fin','whisk','claw','head'); m=holes(close((reg['coil']|(top&inside('coil',0))),6),40000); d=np.minimum(dt(m),.50); hw=.27; ring=.105*np.sqrt(np.clip(1-((d-hw)/hw)**2,0,1)); lay_(m,G(ring,5)*(m>0))
m=holes(close(reg['low']|(R('leg','flame','whisk')&inside('low',0)),5),20000); lay_(m,low_(puff(m),.115,.55),.004,.5)
a_,b_=reg['tailA'],reg['tailB']; cov=R('hand2','flame','claw'); cross=pmask([(600,1170),(640,1200),(740,1235),(790,1262),(800,1300),(740,1310),(660,1275),(605,1230)]); right=pmask([(800,1285),(1019,1285),(1019,1600),(560,1600),(560,1470),(800,1470)])
A1=holes(close(a_|(b_&(cross|right))|(cov&inside('tailA',0)),5),20000); B1=holes(close(b_|(a_&pmask([(690,1465),(1019,1430),(1019,1600),(690,1600)])),5),20000); pa,pb=low_(puff(A1),.10,.62),low_(puff(B1),.10,.62); lay_(a_|(cov&A1),pa,.004,.35); lay_(b_,pb,.0+.022*G(cross.astype(np.float32),30),.45*1)
lay_(reg['orb']|(R('horn','fing','flame','claw')&inside('orb',0)),low_(puff(holes(close(inside('orb',0),1),9e9)),.12,.62),.006,.2)
m=holes(close(reg['head']|(R('whisk','claw')&inside('head',0)),4),4000); lay_(m,low_(puff(m),.125,.50),.030,.55)
m=holes(close(reg['arm']|(R('whisk','flame','claw','horn')&inside('arm',0)),4),3000); lay_(m,low_(puff(m),.085,.62),.024,.75)
m=holes(close(reg['leg']|(R('flame','claw')&inside('leg',0)),4),3000); lay_(m,low_(puff(m),.085,.62),.022,.7)
m=holes(close(reg['hand2']|(R('flame','claw')&inside('hand2',0)),4),300); lay_(m,low_(puff(m),.07,.62),.024,.7); lay_(reg['fing'],low_(puff(reg['fing']),.06,.62),.018,.75)
lay_(reg['fin'],low_(puff(reg['fin']),.03,.5),.006,.95); lay_(reg['rest'],low_(puff(reg['rest']),.03,.5),.006,.95); lay_(reg['flame'],low_(puff(reg['flame']),.026,.45),.012,.97,10)
lay_(reg['horn'],low_(puff(reg['horn']),.06,.85),.020,.9,16); lay_(reg['claw'],low_(puff(reg['claw']),.05,.9),.012,.85,12); lay_(reg['whisk'],puff(reg['whisk'])*.9,.012,.95,10)
base=Hh.copy(); body=np.clip(G((R(*reg.keys())>0)|((L>.5)&(cv2.dilate(R(*reg.keys()),E(3))>0)),.9),0,1)
# 细节：线是刻进去的沟，黑块是挖下去的坑；鳞片白的那道边和脸上的明暗顺着画走
Lm=(L>.45).astype(np.uint8); dl=dt(Lm); pit=ss(.010,.024,G(dl*CM,1)/CM); groove=np.minimum(dl*1.25,.013)+.004*pit; ce=np.minimum(dt(1-Lm),.022); det=.010*(G(lum,1.4)-G(lum,16)); hd=R('head')
face=.040*(G(lum,9)-G(lum,46))*hd; mouth=hd*close(red,6)*.022; Hh=Hh+(ce*.42+det*1.2+face-mouth)*body-groove*body; Hh=G(np.maximum(Hh,0),.8)
np.savez_compressed('/tmp/dragon.npz',h=Hh.astype(np.float32),base=base.astype(np.float32),body=body.astype(np.float32),line=G(L,.6),pit=pit.astype(np.float32),lum=lum.astype(np.float32)); print('雕好',round(time.time()-t0,1),'最高',Hh.max())
