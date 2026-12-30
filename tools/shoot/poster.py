import cv2, sys
n=sys.argv[1]; a=cv2.GaussianBlur(cv2.resize(cv2.imread(f'/tmp/poster-{n}.png'),(156,338),interpolation=cv2.INTER_AREA),(0,0),1.3); cv2.imwrite('poster'+('' if n=='queen' else '-'+n)+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,38]) # 在 tools/ 里跑
