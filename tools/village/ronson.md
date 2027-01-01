# Ronson Crown

[实物照片](lighter.jpg)决定了默认视角和机头朝向。长按左侧拱形压杆，右侧灭火帽抬起，松手盖灭。转到背面，左右随之对调。右下角按钮可以代替长按，点一次压住，再点一次松开。

## 参考

- [Crown 实物、平顶帽年代与外廓尺寸](https://table-lighters.blogspot.com/2009/04/ronson-crown-1936-1954.html)。这台用镀银棉芯款，长 7.5 cm、宽 4.5 cm、高 6.2 cm。
- [RE19023，图 3、5、6](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/RE19023)。压杆齿扇、回位簧、擦轮和灭火帽怎样联动。
- [US2481195，图 3 至 11](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/2481195)。单向离合怎样在回程脱开。

专利图用来核对工作原理。两轴位置、六倍角位移、行程时长、火苗尺寸和珠槽曲线是根据照片和屏幕效果选取的模型参数。声音用现有录音素材分层拟制。

应用把整台 Ronson 按实物比例缩到 90%，台面占地约 6.75 × 4.05 cm，高 5.58 cm。压杆、轮轴、火帽、棉芯和火焰保持同一比例，触火检测仍使用细烟的实际半径。

## 实现与验证

- `src/crown.js` 和 `src/silversmith.js` 构造银座，`src/ronson.js` 构造机芯。单独烘焙银座反光，避免改变其他物件的灯光。
- `src/scene.js` 将压杆位置连到擦火、火焰和声音。自动点烟用同一台机芯，检测烟头和火焰相交才点着。独立查看打火机时切到后台会复位。
- `src/softflame.js` 的棉芯模式使用一股火。Lucy 的双黄焰保留独立的两孔间距和分叉。
- 在项目根目录运行 `npm --prefix tools test` 检查机械行程、单向轮转动、遮挡、触控取消、后台恢复、自动点烟和拟音。运行 `npm --prefix tools run bundle` 刷新发布文件。
