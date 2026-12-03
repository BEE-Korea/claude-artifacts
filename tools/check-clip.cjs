// 글자가 화면 밖(가로)으로 나가거나 양 끝 16px 안에 닿는지 검사 — 장면마다 여러 시점에서 글자 상자 끝을 잰다.
//   node tools/check-clip.cjs motion/gal-q6.html [lang=ko]
// 반증(12/3): gal-q6 4:7 구절 「아들이면 하나님으로 말미암아」 한 줄(84px) → 잡혀야 한다. <br> 로 나눈 뒤 0.
// ⚠️ ?render=1 + document.fonts.ready 없이 재면 다른 화면을 재서 0 이 나온다(첫판에서 실제로 놓침).
const { chromium } = (() => { try { return require('playwright'); } catch { return require(require('os').homedir() + '/ministry-manager-v2/node_modules/playwright'); } })();
const path = require('path');
(async () => {
  const [src, q = 'lang=ko'] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(src) + '?render=1&' + q); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const dur = await p.evaluate(() => window.MOTION.duration);
  const bad = new Map();
  for (let t = 0.3; t < dur; t += 0.5) {
    const hits = await p.evaluate(async (t) => {
      window.MOTION.seek(t); await new Promise(r => requestAnimationFrame(r));
      const W = window.innerWidth, M = 16, out = [];
      document.querySelectorAll('body *').forEach(e => {
        if (!e.childNodes.length || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
        const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity === 0) return;
        let o = 1, a = e; while (a) { const v = +getComputedStyle(a).opacity; o *= isNaN(v) ? 1 : v; a = a.parentElement; } if (o < .05) return;
        const rg = document.createRange(); rg.selectNodeContents(e);
        for (const r of rg.getClientRects()) if (r.width && (r.left < M || r.right > W - M)) { const box = e.textContent.trim().length <= 2 ? e.parentElement : e; out.push(box.textContent.trim().slice(0, 40) + ` [${Math.round(r.left)}..${Math.round(r.right)}]`); }
      });
      return out;
    }, t);
    hits.forEach(h => { const k = h.replace(/ \[.*/, ''); if (!bad.has(k)) bad.set(k, `${t.toFixed(1)}s ${h}`); });
  }
  await b.close();
  if (bad.size) { console.log('✗ 가로 잘림', bad.size + '건'); bad.forEach(v => console.log('  ' + v)); process.exit(1); }
  console.log('✓ 가로 잘림 0건 (0.5초 간격 · ' + dur.toFixed(1) + '초 전체)');
})();
