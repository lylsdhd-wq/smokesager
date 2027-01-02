# 拟音

所有声音都离线做好，应用里只管放。底子全是真实录音（CC0），剪下来的片段在 `src/`，出处在 `src/sources.json`。

- 改一个声音：改对应那组的 `.py`（`paper` 纸、`lay` 放纸、`strip` 挡纸和铝箔、`cig` 烟支、`coffret` 仿皮硬盒、`pack` 纸盒和货架、`wrap` 塑封、`zippo`、`flint`、`cling`、`crown`、`flame` 火、`breath` 呼吸、`ash` 灰和掐灭、`dish` 烟灰缸、`claw` 爪子和酒），跑一遍，再 `python3 bank.py`，回到仓库根目录 `npm --prefix tools run bundle`。
- 只嫌大声或小声：改 `bank.py` 最上面那张 `LEVEL` 表，再跑 `bank.py` 和打包。
- 第一次要先把每组的 `.py` 都跑一遍，`out/` 不进仓库。要用 numpy、scipy、ffmpeg，`look.py` 还要 Pillow。
- `python3 look.py 图.png out/某某_0.wav` 把声音画出来看。`node tools/foley.mjs 目录` 导出应用里真正放的大小。

元梁定过的：要轻、要细、要短；开盖那声「叮」保留；点烟和吸气只有气流，不要烟丝的噼啪；掐灭只留第一下，不要反复碾；放纸不能有「啪」。
