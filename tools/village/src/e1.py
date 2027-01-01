import sys; sys.argv=['x']
from v1 import *
from multiprocessing.pool import ThreadPool
def logo(F,cx,cy,w,box=None):   # 标志整个放，不拆
    a=sprite('logo.webp',w,box); h,wd=a.shape[:2]; X,Y=round(cx*S-wd/2),round(cy*S-h/2); m=np.zeros_like(F.m); m[Y:Y+h,X:X+wd]=a[...,3]; stamp(F,m,wear=.10,drop=.1)
def mk(k):
    E_=hide(W,T,6); c=LID+(T-LID)/2
    if k=='A': logo(E_,W/2,c,1.02,(0,0,902,442))
    return E_
if __name__=='__main__': mk('A').save('/tmp/v120/tex/1/end1')
