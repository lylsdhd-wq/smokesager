# 烟盒展开图：盒顶接在正面上边，盒底接在正面下边。python3 shoot/flat.py <印张目录> <输出.png>。印张目录是 prints.mjs 的输出，盒底的喷码是运行时才印的，这里空着
import cv2, numpy as np, sys
a=cv2.imread(sys.argv[1]+'/sheet.png')[...,:3]; S=a.shape[1]/15.6; c=lambda v:round(v*S); W,H,D=5.5,8.8,2.3; m=c(.5)
row=a[:c(H)]; top=a[c(H):c(H+D),c(D):c(D+W)]; bot=a[c(H):c(H+D),c(2*D+W):c(2*D+2*W)]; o=np.full((c(H)+2*top.shape[0]+2*m,a.shape[1]+2*m,3),244,np.uint8); y=m+top.shape[0]; x=m+c(D)
o[y:y+row.shape[0],m:m+row.shape[1]]=row; o[m:y,x:x+top.shape[1]]=top; o[y+row.shape[0]:y+row.shape[0]+bot.shape[0],x:x+bot.shape[1]]=bot; cv2.imwrite(sys.argv[2],o)
