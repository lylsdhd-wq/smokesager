// 八尺夫人。尺寸、纸托、燃烧终点都取自同一份细烟定稿。
import { SLIM } from "../../tools/village/ready/slim.js";
const black = "#100f11";
export const label = "八尺夫人", whole = true, sources = [], paper = "#171719";
export const LOOK = { film: "matte", amt: .42, base: black, tip: "theme", ring: "silver", tape: "theme" };
export const FIXED = { brand: "CASTLE DIMITRESCU", kana: "ドミトレスク", maker: "THE HOUSE OF DIMITRESCU", tar: 6, nic: .6, count: 20, jan: "4906021" };
export const COLORS = [[black, "黑"]];
export const format = {
  flat: true, width: 12.4, height: 1.6, depth: 6.6, lid: .82, wall: .085, inset: .105, neck: 1.4,
  rows: Array(SLIM.ROWS).fill(SLIM.PER_ROW), length: SLIM.CL, radius: SLIM.CR, burn: SLIM.MAX, ring: SLIM.RING,
  top: 1.09, tip: SLIM.TIP,
};
export const set = { slab: true, lamp: [0xfff5e9, .76, 1.4], amb: [.234,.214,.203], beam: [0,0,0], smoke: [1,.99,.97] };
export const glare = .21, bright = [1, .88, .63], light = .82;
export const dish = "goblet", lighter = "ronson";
