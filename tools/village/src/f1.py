# 正面：真盒那张照片拉正了摆在上面，照着它的位置排
import sys; from v1 import *
N3R=['たばこの煙は、周りの人の健康に悪影','響を及ぼします。健康増進法で禁じられ','ている場所では喫煙できません。']
# 下面这些数都是从拉正的真盒照片上量的（real/front.jpg 四角拉到 12.4 × 6.6），单位厘米
NAME=(.43,.22,5.86)   # 最上面一行字：基线、大写多高、整行多宽
ARMSAT=(.865,.38)     # 小家徽：中心、多高，放在真盒 AAA 的位置
SIGNAT=(2.03,4.65)    # 签名：中心、多长。她的签名比真盒的标志扁，长一点，两个占的面积就一样
SPECS=(('Long Slims',10.66,1.085,.225,2.05,.5),('LONG HOLDER FILTER',10.66,1.485,.15,2.78,.5))   # 右上角两行：中线、基线、大写多高、多宽、词距。第二行比真盒的 XL FILTER 长得多，一样高就放不下
WARN=(.49,(4.09,4.99,5.90),((1.600,2.127,2.684,3.141,3.718,4.275,4.772,5.162,5.699,6.246,6.753,7.280,7.887,8.464,9.061,9.668,10.235),(1.630,2.187,2.744,3.291,3.838,4.275,4.762,5.189,5.649,6.276,6.843,7.370,7.907,8.424,8.961,9.508,9.875,10.322),(1.590,2.027,2.534,3.031,3.538,4.045,4.542,5.069,5.616,6.193,6.690,7.157,7.684,8.161,8.638)))   # 警示文：字多大、三行的基线、每个字从哪里起。拿我们的字一个一个对到真盒上去的
CORNER=.0013   # 四角银花多大（原图一个像素合多少厘米）
def thin(m,k): return np.clip((G(m,1.0)-k)/(1-k)*1.9,0,1)
def warn(F,k=.42):
    s,ys,xs=WARN; m=F.mask(lambda d:[text(d,ch,x,y,s) for line,y,row in zip(N3R,ys,xs) for ch,x in zip(line,row)]); return white(F,thin(m,k),col=(.93,.95,.98),wear=.16,deep=.45)
def autograph(w):   # 她的签名，用元梁放平的那张。盒子正面、盖子里面都是它，不歪着
    a=Image.open(V+'signature-flat.webp').convert('RGBA').getchannel('A'); a=a.crop(a.point(lambda v:255*(v>60)).getbbox()); return resize(np.asarray(a,np.float32)/255,w*S,w*S*a.height/a.width)
def upper(F):   # 银线以上，照 real/front.jpg 排：城堡的名字、小家徽、签名，右上角规格
    y,cap,w=NAME; stamp(F,titlemask(F,'CASTLE DIMITRESCU',L/2,y,cap,gap=spread('CASTLE DIMITRESCU',cap,w,1.),space=1.)[0],wear=.10,drop=.1)
    from cig import arms; a,lit=arms(ARMSAT[1]*S); m=np.zeros_like(F.m); Y,X=round(ARMSAT[0]*S-a.shape[0]/2),round(L/2*S-a.shape[1]/2); m[Y:Y+a.shape[0],X:X+a.shape[1]]=a*(.84+.16*lit); stamp(F,m,seed=6,wear=.06,drop=.05)
    a=autograph(SIGNAT[1]); m=np.zeros_like(F.m); Y,X=round(SIGNAT[0]*S-a.shape[0]/2),round(L/2*S-a.shape[1]/2); m[Y:Y+a.shape[0],X:X+a.shape[1]]=a; stamp(F,m,col=(.84,.84,.86),rough=.30,seed=4,wear=.14,drop=.15); print('签名高 %.2f'%(a.shape[0]/S))
    stamp(F,np.maximum(*[titlemask(F,t,x,y,cap,gap=spread(t,cap,w,sp),space=sp)[0] for t,x,y,cap,w,sp in SPECS]),seed=5,wear=.10,drop=.1); return F   # 规格的说法跟说明书、盖子里面、烟嘴那头一致。英文都用 font-alphabet.webp
def front2():   # 四个小银角贴住整面的四个角；上半块见 upper，一道通到头的银线，下半块三行警示文。没有花边
    h=3.13; F=hide(L,W,8); leatherbox(L,W,3,sc=CORNER,edge=False,base=F); upper(F)
    stamp(F,bar(F,0,h-.028,L,h+.027),seed=9,wear=.10,drop=.1); warn(F); return F
if __name__=='__main__': front2().save('/tmp/v120/tex/1/front')
