// 所有主题，按货架从上到下的顺序。每个主题一个文件：默认外观、印刷内容、每一面怎么画；图放在 assets/<名字>/，默认款的直接放在 assets/
import * as queen from "./themes/queen.js";
import * as kirby from "./themes/kirby.js";
import * as snake from "./themes/snake.js";
import * as ryu from "./themes/ryu.js";
import * as ds from "./themes/ds.js";
export const THEMES = { queen: { id: "queen", ...queen }, kirby: { id: "kirby", ...kirby }, snake: { id: "snake", ...snake }, ryu: { id: "ryu", ...ryu }, ds: { id: "ds", ...ds } };
