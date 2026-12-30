import cv2, numpy as np, os, sys
I=sys.argv[1] if len(sys.argv)>1 else '/tmp/prints'; O=sys.argv[2] if len(sys.argv)>2 else '../assets'
rd=lambda n:cv2.imread(f'{I}/{n}.png'); wr=lambda n,a,q:cv2.imwrite(f'{O}/{n}.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])
wr('sheet-c',rd('sheet'),90)
S=(1560,1110); rz=lambda a:cv2.resize(a,S,interpolation=cv2.INTER_AREA); f,r=rd('foil'),rd('relief'); wr('sheet-f',np.block([[rz(f[...,1]),rz(f[...,0])],[rz(r[...,2]),rz(r[...,1])]]),88)
wr('cig-c',rd('cig'),92); os.path.exists(f'{I}/cigp.png') and wr('cig-p',rd('cigp'),92); wr('cig-f',np.clip(rd('cigf')[...,0].astype(float)/0xbb*255,0,255).astype(np.uint8),90)
wr('inside-c',rd('inside'),88); wr('inside-f',rd('insidef')[...,0],85); os.path.exists(f'{O}/film-d.webp') and cv2.imwrite(f'{O}/film-d.webp',rd('film')[...,0],[cv2.IMWRITE_WEBP_QUALITY,101]) # 斜率图一压就有台阶，反光边会锯齿，存无损
