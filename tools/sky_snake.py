import cv2, numpy as np
# 食蛇者反光用的灯：沿用影棚那两套，偏蓝的部分转成灰绿。背景图在 sky.py
for n in ('env','env-m'):
    r=(cv2.imread('../assets/'+n+'.webp')[...,::-1].astype(np.float32)/255)**2.2; e=r/(1-r*.985); l=e@np.array([.3,.59,.11],np.float32); d=np.maximum(e[...,2]-e[...,0],0); w=np.maximum(e[...,0]-e[...,2],0); o=np.stack([l-d*.05+w*.22,l+d*.10+w*.07,l-d*.10-w*.18],-1).clip(0,30); q=(o/(1+o*.985))**(1/2.2); cv2.imwrite('../assets/snake/'+n+'.webp',(q[...,::-1]*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
