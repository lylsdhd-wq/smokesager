#!/bin/sh
# 八尺夫人 120s 烟盒：画贴图、展开图、拍照。   sh make.sh [tex|flat|shots]，不写就全做
# 要 python3 加 numpy scipy pillow fonttools brotli；拍照另要 pip install bpy。中间文件都在 /tmp/v120
cd "$(dirname "$0")"; W=/tmp/v120; mkdir -p $W/tex/1; what=${1:-all}
if [ $what = all ] || [ $what = tex ]; then
  python3 f1.py & python3 b1.py b1 & python3 b1.py lid & wait
  python3 b1.py flap & python3 b1.py cards & python3 b1.py ends & python3 e1.py & wait
  python3 -c "from common import cig; cig()" & python3 wood.py & wait
fi
if [ $what = all ] || [ $what = flat ]; then python3 flat.py; fi   # $W/flat_1.png
if [ $what = all ] || [ $what = shots ]; then
  export GR=0 EDGE=.03,.03,.032 NECK=.005,.005,.006 T=${T:-4}
  s() { python3 scene.py 1 $1 $W/$2.png 1200 900 22 > $W/$2.log 2>&1; }
  s front front; s back back; s open open                                  # 正面、背面、打开
  export SPAN=15.6 AY=2.0 AX=.1 EL=40
  FLAP=1 s open flap; FLAP=2 s open flap-up                                # 刚掀盖、掀起黑纸片
fi
