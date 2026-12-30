# Smokesager

手机优先的 3D 烟盒模拟器。现在有冰雪女王、星之卡比、食蛇者、龙如、死亡搁浅和 VA-11 HALL-A 六款，首次打开默认死亡搁浅。可以添加到主屏幕，下载好的款式可以离线使用。

- 在烟盒画面单指拖动旋转，双击自动展示一圈，触碰即可停下。打开系统的「减少动态效果」后，双击会短暂高亮并回正。
- 点烟盒拆封、掀盖、撕锡纸，点一支取出。点燃才扣除这支烟，放回或未点燃就刷新都保留原槽。每款独立存档，在货架重选当前款会换新盒。
- 桌面用滚轮缩放。网址加 `?fps` 可查看画面更新时的帧率。

## 开发

根目录是静态网站。Vercel 直接部署根目录，无需线上构建。改动 `src/`、`assets/` 或 `fonts/` 后，在仓库根目录运行以下命令，建议使用 Node.js 24。

```sh
npm --prefix tools install
npm --prefix tools run bundle
npm --prefix tools test
```

把重新生成的 `index.html`、`app.js`、`app.css` 与源码一起提交。测试覆盖手势、存档、帧调度、模拟场景、灰粒和拆封带、资源恢复与拟音。浏览器预览可在根目录运行 `python3 -m http.server 8080 --bind 127.0.0.1`，然后打开 <http://127.0.0.1:8080/>。离线缓存需要 HTTPS 或本机回环地址。

可选的货架回归使用 Python Playwright。在安装了 `playwright`、WebKit 和 Chromium 的环境里运行 `python3 tools/check-shelf.py`，会在本机模拟离线、旧图缓存损坏和自定义截图失败，逐款比对封面原件，再进入冰雪女王。
