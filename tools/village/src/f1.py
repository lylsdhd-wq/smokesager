# 正面：真盒那张照片拉正了摆在上面，照着它的位置排
import sys; from v1 import *
N3R=['たばこの煙は、周りの人の健康に悪影','響を及ぼします。健康増進法で禁じられ','ている場所では喫煙できません。']
SPEC=10.58
def thin(m,k): return np.clip((G(m,1.0)-k)/(1-k)*1.9,0,1)
def warn(F,x,y,pt,lead,tr,k=.42): return white(F,thin(rowmask(F,N3R,x,y,pt,lead,tr=tr),k),col=(.93,.95,.98),wear=.16,deep=.45)
TOPLINE,ARMSAT,SIGNAT,CORNER=(.43,.170,.96,1.35),(.84,.37),(2.00,4.40),.0013   # 最上面一行字：基线、大写多高、字距、词距；小家徽：中心、多高；签名：中心、多长；四角银花多大（原图一个像素合多少厘米）
def autograph(w):   # 她的签名，用元梁放平的那张。盒子正面、盖子里面都是它，不歪着
    a=Image.open(V+'signature-flat.webp').convert('RGBA').getchannel('A'); a=a.crop(a.point(lambda v:255*(v>60)).getbbox()); return resize(np.asarray(a,np.float32)/255,w*S,w*S*a.height/a.width)
def upper(F):   # 银线以上，照 real/front.jpg 排：城堡的名字、小家徽、签名，右上角规格
    y,cap,gap,sp=TOPLINE; stamp(F,titlemask(F,'CASTLE DIMITRESCU',L/2,y,cap,gap=gap,space=sp)[0],wear=.10,drop=.1)
    from cig import arms; a,lit=arms(ARMSAT[1]*S); m=np.zeros_like(F.m); Y,X=round(ARMSAT[0]*S-a.shape[0]/2),round(L/2*S-a.shape[1]/2); m[Y:Y+a.shape[0],X:X+a.shape[1]]=a*(.84+.16*lit); stamp(F,m,seed=6,wear=.06,drop=.05)
    a=autograph(SIGNAT[1]); m=np.zeros_like(F.m); Y,X=round(SIGNAT[0]*S-a.shape[0]/2),round(L/2*S-a.shape[1]/2); m[Y:Y+a.shape[0],X:X+a.shape[1]]=a; stamp(F,m,col=(.84,.84,.86),rough=.30,seed=4,wear=.14,drop=.15); print('签名高 %.2f'%(a.shape[0]/S))
    stamp(F,np.maximum(titlemask(F,'Long Slims',SPEC,1.17,.200,gap=.13,space=.5)[0],titlemask(F,'LONG HOLDER FILTER',SPEC,1.48,.106,gap=.17,space=.6)[0]),seed=5,wear=.10,drop=.1); return F   # 规格的说法跟说明书、盖子里面、烟嘴那头一致。英文都用 font-alphabet.webp
def front2():   # 四个小银角贴住整面的四个角；上半块见 upper，一道通到头的银线，下半块三行警示文。没有花边
    h=3.10; F=hide(L,W,8); leatherbox(L,W,3,sc=CORNER,edge=False,base=F); upper(F)
    stamp(F,bar(F,0,h-.025,L,h+.035),seed=9,wear=.10,drop=.1); warn(F,1.60,4.07,12.4,1.98,.20); return F
if __name__=='__main__': front2().save('/tmp/v120/tex/1/front')
