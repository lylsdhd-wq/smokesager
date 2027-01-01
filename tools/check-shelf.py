"""手机货架回归。在临时浏览器里破坏旧版缓存，不连接线上或读取用户的浏览器数据。"""
import base64
import hashlib
import os
import threading
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PACKS = ["queen", "kirby", "snake", "ryu", "ds", "va", "lucy", "village"]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def picture(name):
    return (ROOT / "assets" / (name + ".webp")).read_bytes()


def check(browser, origin):
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True,
                            is_mobile=True, reduced_motion="reduce")
    page.set_default_timeout(120_000)
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto(origin, wait_until="domcontentloaded")
    page.wait_for_function("window.sager?.ready && !document.body.classList.contains('loading')")
    # 等后台预取结束，再把旧版分开保存的货架图全部换成等长的坏文件。
    deadline = time.monotonic() + 60
    while not page.evaluate("""async () => {
      const keys = await (await caches.open('smokesager')).keys();
      return ['queen-fx', 'zip-d', 'sheet-c', 'cave'].every(name =>
        keys.some(r => r.url.includes('/assets/' + name + '.webp?')));
    }"""):
        if time.monotonic() > deadline:
            raise TimeoutError("冰雪女王资源未完成预取")
        page.wait_for_timeout(100)
    for name in ["shelf", "shade", *("pack-" + p for p in PACKS)]:
        data = picture(name)
        path = "assets/" + name + ".webp?v=" + hashlib.sha1(data).hexdigest()[:8]
        page.evaluate("""async ([path, size]) => {
          const cache = await caches.open('smokesager');
          await cache.put(path, new Response(new Uint8Array(size), {headers: {'content-type': 'image/webp'}}));
        }""", [path, len(data)])

    page.context.set_offline(True)
    page.evaluate("sager.look = () => 'data:,'")  # 同时模拟当前款的自定义截图解码失败
    page.get_by_role("button", name="选烟盒", exact=True).tap()
    # 只有首屏和后台预取的两款可离线进入。每个槽位都应有一层阴影和两层封面。
    page.wait_for_function("""n => document.querySelector('.shelf')?.getAnimations().some(a => a.playState === 'finished')
      && document.querySelectorAll('.slot.absent').length === n""", arg=len(PACKS)-2)
    assert page.locator(".slot img").count() == len(PACKS)*3
    assert page.evaluate("""
      [...document.querySelectorAll('.slot img')].every(m => m.complete && m.naturalWidth && m.naturalHeight)""")
    images = page.locator(".slot").evaluate_all("""slots => slots.map(s =>
      [s.querySelector('.pack img').src, s.querySelector('.shade').src])""")
    assert len(images) == len(PACKS)
    for theme, (cover, shade) in zip(PACKS, images):
        assert base64.b64decode(cover.split(",")[1]) == picture("pack-" + theme), theme
        assert base64.b64decode(shade.split(",")[1]) == picture("shade")
    page.get_by_role("button", name="冰雪女王", exact=True).tap()
    page.wait_for_function("sager.theme === 'queen' && !sager.acting && !document.querySelector('.shelf')")
    assert page.evaluate("!document.querySelector('#app').inert && !sager.renderer.getContext().isContextLost()")
    assert not errors, errors


if __name__ == "__main__":
    handler = partial(Handler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            for engine in ["webkit", "chromium"]:
                browser = getattr(pw, engine).launch(executable_path=os.getenv(engine.upper() + "_PATH"))
                try:
                    check(browser, "http://127.0.0.1:%d/" % server.server_port)
                    print(engine, f"{len(PACKS)} 款封面与阴影和原图一致，离线切换冰雪女王通过")
                finally:
                    browser.close()
        finally:
            server.shutdown()
