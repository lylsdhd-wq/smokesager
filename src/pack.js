// 槽号按每款各自的固定顺序（普通盒 7、6、7，横盒从上层到下层各 10 支）从 0 开始。gone 数量留给旧版读取。
export function progress(cigs, stage) {
  const goneSlots = [], poppedSlots = [];
  if (stage === 3) cigs.forEach((c, i) => {
    if (c.gone) goneSlots.push(i);
    if (c.popped) poppedSlots.push(i);
  });
  return { stage, gone: goneSlots.length, goneSlots, poppedSlots };
}

export function readSlots(cigs, saved, capsule) {
  const stage = [1, 2, 3].includes(saved.stage) ? saved.stage : 0;
  // 老存档只有数量，和旧版一样从头排空。新存档以槽位为准。
  const gone = Array.isArray(saved.goneSlots) ? saved.goneSlots : null;
  const count = Number.isInteger(saved.gone) ? saved.gone : 0;
  const popped = capsule && Array.isArray(saved.poppedSlots) ? saved.poppedSlots : [];
  cigs.forEach((c, i) => {
    c.gone = stage === 3 && (gone ? gone.includes(i) : i < count);
    c.popped = stage === 3 && popped.includes(i);
    c.visible = !c.gone;
  });
  return stage;
}
