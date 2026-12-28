// 在后台线程里把音效一份份算好交回去，画面一帧都不卡
import { cook } from "./foley.js";
onmessage = ({ data: [keys, sr] }) => { for (const k of keys) { const x = cook(k, sr); postMessage([k, x], x.map((c) => c.buffer)); } close(); };
