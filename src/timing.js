// 一个场景只有一个未执行的帧。动画回调内的 wake 和帧尾的续帧共用这个入口。
export function frameLoop(frame, present) {
  let id = null, last = null, paused = null, hidden = 0, elapsed = 0;
  // 一些 WebKit 合成器静止时会停在倒数第二帧。下一次刷新只重送最终合成层，
  // 不重画场景、不推进模拟。新动作或切后台直接撤掉这次提交。
  let final = null;
  function cancelFinal() {
    if (final !== null) cancelAnimationFrame(final);
    final = null;
  }
  function finish() {
    if (present && final === null) final = requestAnimationFrame(() => { final = null; present(); });
  }
  function wake() {
    if (id !== null || paused !== null) return;
    cancelFinal();
    id = requestAnimationFrame(tick);
  }
  function tick(t) {
    id = null;
    if (paused !== null) return;
    if (last !== null && t <= last) return wake();
    const interval = last === null ? 0 : t - last;
    last = t;
    // 首帧不计入帧时统计，也不把静止期间的时间算进动作。
    const dt = interval || 1000 / 60;
    elapsed += dt;
    if (frame(t, dt)) wake();
    if (id === null && paused === null) {
      last = null;
      finish();
    }
  }
  function pause() {
    if (paused === null) paused = performance.now();
    if (id !== null) cancelAnimationFrame(id);
    id = last = null;
    cancelFinal();
  }
  function resume() {
    if (paused !== null) hidden += performance.now() - paused;
    paused = null;
    wake();
  }
  // 串行动画按累计时间对齐，避免低刷新率下每段多等半帧，一路叠加。
  function sequence(limit = Infinity) {
    let end = elapsed;
    return (ms) => {
      const duration = Math.min(limit, ms);
      // 长卡顿后也保留动作本身，最多抵消 15 Hz 的一帧。
      end = Math.max(end, elapsed - Math.min(1000 / 15, duration * 0.5)) + duration;
      return end - elapsed;
    };
  }
  return { wake, pause, resume, sequence, seconds: () => ((paused ?? performance.now()) - hidden) / 1000 };
}

// 火星、惯性和打火机用短步长。前台偶尔卡很久也只补八步，动画和燃烧另用实际经过时间。
export const physicsTime = (ms) => Math.min(ms, 8 * 1000 / 60);

// 每秒 60 次独立的发烟机会，保留原来 60 Hz 时的随机浓淡。用累计进度避免取整丢失。
export function ignitionPuffs(ms) {
  let sampled = 0;
  return (progress) => {
    let n = 0;
    const total = Math.floor(progress * ms * 60 / 1000);
    while (sampled < total) { sampled++; if (Math.random() < 0.16) n++; }
    return n;
  };
}

export function fpsCounter() {
  const frames = [];
  return (t) => {
    if (!Number.isFinite(t) || t <= frames[frames.length - 1]) return;
    frames.push(t);
    while (t - frames[0] > 1000) frames.shift();
    if (frames.length > 2) return Math.round((frames.length - 1) * 1000 / (t - frames[0]));
  };
}
