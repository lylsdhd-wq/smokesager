# 正面：真盒那张照片拉正了摆在上面，照着它的位置排
import sys; from v1 import *
N3R=['たばこの煙は、周りの人の健康に悪影','響を及ぼします。健康増進法で禁じられ','ている場所では喫煙できません。']
def thin(m,k): return np.clip((G(m,1.0)-k)/(1-k)*1.9,0,1)
def warn(F,x,y,pt,lead,tr,k=.42): return white(F,thin(rowmask(F,N3R,x,y,pt,lead,tr=tr),k),col=(.93,.95,.98),wear=.16,deep=.45)
def front2():   # 四个银角贴住整面的四个角；上半块家徽、标题，一道通到头的银线，下半块三行警示文。没有花边
    h=3.10; F=hide(L,W,8); leatherbox(L,W,3,sc=.0018,edge=False,base=F)
    crest(F,L/2,1.02,1.00,k=1.6,h=1.0); stamp(F,titlemask(F,'CASTLE DIMITRESCU',L/2,2.30,.31)[0],wear=.16,drop=.2); stamp(F,bar(F,0,h-.025,L,h+.035),seed=9,wear=.10,drop=.1); warn(F,1.60,4.07,12.4,1.98,.20); return F
if __name__=='__main__': front2().save('/tmp/v120/tex/1/front')
