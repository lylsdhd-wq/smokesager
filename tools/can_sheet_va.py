# VA-11 HALL-A 啤酒罐展开平面图：上面是罐身印的一整圈（20.73 × 9 厘米，正反两面一样），下面是罐盖和罐底，都是同一个比例。cd tools && S=220 python3 can_va.py /tmp/canva && python3 can_full_va.py lid /tmp/can-lid.png 1496 40 && python3 can_full_va.py base /tmp/can-base.png 1496 40 && python3 can_sheet_va.py <输出.jpg>
import cv2, numpy as np, sys
S=220; g=.95; cm=lambda v:round(v*S); half=cv2.imread('/tmp/can-label.png'); wrap=np.hstack([half,half]).astype(np.float32); h,w=wrap.shape[:2]; assert abs(h-9*S)<3,'标签要用 S=220 排'
W=w+2*cm(g); H=h+3*cm(g)+cm(6.6); C=np.full((H,W,3),244,np.float32); C[cm(g):cm(g)+h,cm(g):cm(g)+w]=wrap
for n,k in (('lid',.25),('base',.75)): # 各放在一面的正中间下面
    a=cv2.imread(f'/tmp/can-{n}.png',-1).astype(np.float32); q=cm(6.8); a=cv2.resize(a,(q,q),interpolation=cv2.INTER_AREA) if a.shape[0]!=q else a; al=a[...,3:]/255; X=round(cm(g)+w*k-q/2); Y=round(cm(g)*2+h+cm(6.6)/2-q/2); C[Y:Y+q,X:X+q]=C[Y:Y+q,X:X+q]*(1-al)+a[...,:3]*al
cv2.imwrite(sys.argv[1],np.clip(C+.5,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444]); print(C.shape)
