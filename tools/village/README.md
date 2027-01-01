# 八尺夫人（生化危机 8）

120s 那盒。应用已接入 2027-01-01 定稿的横盒、细烟，以及银十字酒杯和 Ronson Crown。元梁定了什么、怎么装，看《交接手册》里「八尺夫人」那一段；尺寸和写法看根目录的《120s规格》。

**形状和贴图都做好了，直接拿去用，别重画。** 烟在 `ready/`，盒子在 `box/`。元梁原话：「把现成的喂到小 GPT 嘴里，要不然他老是给我乱做」。

**先看图再动手。** 元梁说过很多遍：不要把图总结成文字，再照着文字做。做哪一面，就把 `real/` 里的真盒照片和 `final/` 里的定稿图摆在一起，照着图改。桌面以 `table-candle.jpg`、`table-room.jpg` 和 `table-room-2.jpg` 为准。

## final 定稿图

- 盒子：`front` 正面，`back` 背面，`flap` 刚掀开盖子，`flap-up` 黑纸片掀起来，`flat` 六面展开图（最底下是烟支摊平，右边一列是盖子里面、黑纸片、说明卡两面）
- 烟装在盒里：`open` 整盒打开，`open-near` 凑近看
- 一根烟：`cig` 整根，`cig-ring` 银环两边，`cig-tip` 银嘴

## ready 烟，现成的

- `slim.js`：`slimSide` 烟身（烟纸、三道棱的银环、黑杆、收细又微微压扁的银嘴），`slimPlug` 银嘴里的棉芯，`slimTray` 黑纸托（后来不用了，两层烟直接叠着），`slimHomes` 二十支各躺在哪，`SLIM` 里是要用的数。轴向跟 `src/cig.js` 一样，沿 Y，-Y 是点火那头。用 three 0.170 跑过，贴图方向和字的正反都对
- `slim-c.webp` 颜色，`slim-f.webp` 粗糙度在绿、金属在蓝（跟应用的 `cig-f` 一样），`slim-h.webp` 高低。竖着放，顶上是银嘴，印字在正中那一列，451 × 4096，一厘米 341 像素

## box 定稿贴图

没有后缀的是颜色。`-metal` 金属，白的是银；`-rough` 粗糙度，越黑越亮；`-height` 高低，灰是平的，白是凸的，按 0 到 1 读，减 0.5 再乘 3.2，是「皮纹高低」的单位，拍照时 1 个单位约 0.1 毫米。皮子的质感全在 `-rough` 和 `-height` 里，只贴颜色会是一块黑板。

| 文件 | 哪一面 | 厘米 |
|---|---|---|
| `front`、`back` | 正面、背面 | 12.4 × 6.6 |
| `lid-inside` | 盖子里面，她的银签名 | 12.23 × 6.43 |
| `side-open` | 开口那条长边。上面 0.82 是盖子，下面 0.78 是盒身 | 12.4 × 1.6 |
| `side-hinge` | 合页那条长边，分法一样 | 12.4 × 1.6 |
| `end-tip`、`end-logo` | 银烟嘴那头、点火那头，分法一样 | 6.6 × 1.6 |
| `flap` | 银徽页正面。白背留空 | 12.05 × 5.75 |
| `card-jp`、`card-en` | 日英说明页两面 | 印张 11.9 × 5.5，放进盒里缩到 10.95 × 5.06 |
| `cig` | 烟支摊平，左边是点火那头，印字跨在上下两条边上。应用用 `ready/` 里转好方向的那套 | 12 × 1.32（一圈） |
| `table` | 早期占位，应用不再读取 | 60 × 45 |

两张独立的薄塑料页都能弯，表面有柔和的哑光。银徽页的黑面粗糙度约 0.59，银牌保留 0.42。日英说明页两面均为 0.56。

## src 画它们的脚本

`sh src/make.sh` 从头画一遍，中间文件在 `/tmp/v120`；`sh src/make.sh tex` 只画贴图，`flat` 只排展开图，`shots` 只拍照。画出来是 300 像素一厘米的原图，`box/` 里是缩到 200 的（烟支和说明卡没缩）。

- `f1.py` 正面，`b1.py` 背面、盖子里面、黑纸片、说明卡，`v1.py` 的 `ends()` 和 `e1.py` 四条侧边，`cig.py` 细烟，`wood.py` 桌面
- `hide.py` 皮子和银角，`press.py` 烫银和压白字，`title.py` 从字母表里取字
- `scene.py` 盒子、细烟、纸托的结构和尺寸，`shots.py` 灯和机位，`flat.py` 展开图

## 应用资源与检查

- [日版开箱逐层依据和尺寸](../../120s规格.md)。`src/sleeve.js` 照 `real/wrap.jpg` 贴膜：撕带跟银线垂直，绕盒一圈，离了盒的膜才起皱。其他竖盒的膜仍由 `src/look.js` 处理。
- `src/folio.js` 管盒子、压纸和两张散页。银徽页和说明书都是散的，不连着盒子。点一下拿起，拖动旋转，松手停住，轻点翻面。点「放回」回盒，点「放下」才落桌，桌上的也能再拿。说明页的装盒尺寸取自 `src/shots.py`。
- `stone.py` 照 `table-candle.jpg` 画旧大理石：R 底色深浅，G 石花，B 磨旧的程度，四边连得上。`src/stone.js` 管颜色、倒影和影子。远景取自城堡大厅原图 `hall.jpg`，与其他主题共用 `tools/sky.py` 的圆光圈虚化，输出 1280 × 956。金属环境光单独从原图计算。
- 手动灭烟与自然燃尽共用触酒动作。碰到酒就灭，连杯子一起收走，这支丢掉，镜头不动。
- `src/rack.js` 直接调用 `ready/slim.js`。盒内、手中和点燃后共用定稿的烟身和棉芯。`src/cig.js` 在银嘴段限制小尺寸渲染时额外增加的粗糙度，保留拉丝反光。两层直接叠放，上层中心离底 1.09 cm，下层 0.59 cm。烟身和盒子皮面共用 `look.js` 的 `softbox`：三块柔光板只照细烟，银嘴中间那道宽宽的白、印字和黑杆上的柔光都从这里来，抽烟变暗时一起变暗。
- 酒杯优先对准 `goblet-*.jpg` 中能看到的部分。手套挡住的托底、垂珠和柄上花纹按元梁补的四面图延续。银托、杯身、酒液分件。酒量按旧液面以下的内壁体积减半，含弯月面约 16.31 ml。生成器算出的高度同时供酒面、落灰和湿熄使用。
- `goblet.py` 根据参考机位和截面标定尺寸，调用 `goblet_mesh.py` 在 Blender 中建模。银饰按 `goblet_chasing.py` 的曲线走向起伏，`goblet_capture.py` 排除手套和遮挡面并采样银面。应用读取 `goblet.bin` 和 `goblet-silver.webp`。文件解包后保留全部量化顶点和纹理通道。
- 打火机的结构和验证见 [ronson.md](ronson.md)。日常只改应用代码时，执行下面最后两条。重做资源用 Python 3、NumPy、SciPy、Pillow、OpenCV 和 Blender 4.3，在项目根目录运行。

```sh
python3 tools/village/package.py paper setting stone
python3 tools/village/goblet.py --blend /tmp/village-goblet.blend
blender -b /tmp/village-goblet.blend --python-exit-code 1 --python tools/village/check_goblet.py -- --strict
blender -b /tmp/village-goblet.blend --python-exit-code 1 --python tools/village/check_goblet.py -- --strict --quantized
node tools/village/shelf.mjs  # 货架上那一盒，改了正面要重拍
npm --prefix tools run bundle
npm --prefix tools test
```

## real 真盒照片

日版卡比龙总裁黑盒，元梁给的。只认单盒，印着 200/20s 的是整条的外盒，别拿来量。

- `front`、`back`、`open` 正面、背面、打开
- `side-open`、`side-hinge`、`end-logo`、`end-tip` 四条侧边（`side-hinge`、`end-logo` 是银色款，位置一样）
- `flap`、`flap-hinge` 是银徽页在盒内和拿起时的照片，`flap-up` 能看到白背。
- `card-jp` 日文面朝上放在烟支上，`card-en` 英文面，`card-plastic` 拿在手中的样子。
- `wrap` 没拆的黑色单盒，做塑封看这张：斜放在最上面那盒，能看到拆封带横穿银线，短端两侧的折角和中间的封痕。
- `strip` 银色款开盒，开口一侧有一条压纸压住靠外的烟，上层的烟一支挨着一支。
- `inside-1`、`inside-2`、`inside-3` 银色款一步步开盒：刚掀开，银徽页盖在最上面；银徽页拿起来靠着盖子，露出白背和底下的说明书；说明书拿出来，开口一侧的压纸还盖着外边几支。
- `take` 蓝白款正在取烟，压纸压着外侧，里面两层烟都露得出来。后面立着的是整条外盒，别拿来量。

## 素材

- 她本人：`stand` 站着举烟杆，透明底；`seated` 坐在椅子上，竖版；`ost` 同一张的黑胶封面，横向更宽，带腰封
- 油画像：`portrait-full` 全身，`portrait-half` 半身。盒子上不用了
- 家徽：`crest-silver` 银（用在正面），`crest-bronze` 古铜，都是透明底；`crest-tile` 菱形浮雕牌，透明底（用在背面和黑纸片，调成亮银）
- 书皮：`book` 黑皮压花，银包角。银角的形状从这里来；皮子照 `glove` 她的手套
- 烟杆：`holder`，第一版烟支照它分的段，后来换成了细烟。银环和银嘴照的是她手里那根（`glove`）
- 桌子：`table-candle` 烛台底下的圆桌，桌面最清楚；`table-room`、`table-room-2` 同一种桌子在暗处；`table`、`table-2`、`table-3` 早先的几张。只要桌面，不要金边
- 房间：`room`、`room-bright` 夫人的房间，同一个角度一暗一亮
- 酒杯 `goblet-*` 用于接灰和触酒熄灭。`front`、`front-2` 正面，`side` 侧面，`back`、`back-2` 背面的圆章，`quarter` 斜上方，`top`、`top-2` 从上往里看
- 打火机：`lighter` Ronson 镀银桌面打火机，元梁定了照它做
- 场景：`hall` 城堡大厅的吊灯
- 标志：`logo` 透明底，`logo-dark` 带黑影
- 字体：`font-alphabet` 字母表，盒上的大字英文用它
- 签名：`signature` Alcina Dimitrescu，透明底
- 没用上的：`wine` 红酒瓶，图很小；`rose-petal`、`rose-carved` 黑玫瑰；`necklace` 项链
