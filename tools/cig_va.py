# VA-11 HALL-A 烟上那一圈小物件：绕烟 192 格正好一圈，脚踩同一条线。row 平时，pop 捏破以后（那罐 Karmotrine 变成蓝仙子）。cd tools && python3 cig_va.py [输出目录]
#   小物件是从元梁给的那页画集（va/book.webp）上按格子读回来的，罐子是他给的高清版（va/cans.webp），都存在 va/mini/，一个像素一格。拿掉的三件（茶瓶、电影海报、啤酒架）缩小以后是一团黑，也留在那儿
import cv2, numpy as np, os, sys
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/va').rstrip('/')+'/'; os.makedirs(O,exist_ok=True); L,H=192,38; RING=['lantern','plant','neko','can-pale','pc','daruma','poster'] # 从右往左
full=lambda a:a if a.shape[2]==4 else np.dstack([a,np.full(a.shape[:2],255,np.uint8)]); S={n:full(cv2.imread(f'va/mini/{n}.webp',-1)) for n in RING+['fairy']}; gap=(L-sum(S[n].shape[1] for n in RING))/len(RING)
def lay(pop):
    o=np.zeros((H,L,4),np.uint8); x=L-gap/2
    for n in RING:
        q=S[n]; x-=q.shape[1]; X=round(x)
        if n=='can-pale': 
            if pop: X+=(q.shape[1]-S['fairy'].shape[1])//2; q=S['fairy']
            else: print('罐子的中线在第几格',X+q.shape[1]/2,'（主题里的 MID 要一样）')
        h,w=q.shape[:2]; o[H-h:H,X:X+w]=q; x-=gap
    return o
for n,p in (('row',False),('pop',True)): cv2.imwrite(O+n+'.webp',lay(p),[cv2.IMWRITE_WEBP_QUALITY,101])
print('间隔',round(gap,1),'格')
