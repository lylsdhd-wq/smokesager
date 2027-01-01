// 所有主题，按货架从上到下的顺序。每个主题一个文件：默认外观、印刷内容、每一面怎么画；图放在 assets/<名字>/，冰雪女王的直接放在 assets/，也是大家共用的
import * as queen from "./themes/queen.js";
import * as kirby from "./themes/kirby.js";
import * as snake from "./themes/snake.js";
import * as ryu from "./themes/ryu.js";
import * as ds from "./themes/ds.js";
import * as va from "./themes/va.js";
import * as lucy from "./themes/lucy.js";
import * as village from "./themes/village.js";
export const THEMES = { queen: { id: "queen", ...queen }, kirby: { id: "kirby", ...kirby }, snake: { id: "snake", ...snake }, ryu: { id: "ryu", ...ryu }, ds: { id: "ds", ...ds }, va: { id: "va", ...va }, lucy: { id: "lucy", ...lucy }, village: { id: "village", ...village } };
// 打开时是哪一款：存着哪款就哪款；很早的存档（只有 cfg，没有 packs）是冰雪女王；没有存档就是默认的死亡搁浅。src/index.html 里开机那一下的模糊图也照这个规矩写了一遍，改默认要两处一起改
export const opening = (save) => (Object.hasOwn(THEMES, save?.theme) ? save.theme : save?.cfg && !save.packs ? "queen" : "ds");
