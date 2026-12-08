// 복음과 365일 — 장면마다 끝 무렵 정지 화면을 찍고, 글자가 화면 밖으로 나갔는지 검사한다.
//   node motion/gal365/check-stills.cjs motion/g365-008.html /tmp/d8   → /tmp/d8-<장면>.png + JSON 한 줄
//   JSON: over = 시간 넘침(엔진 overruns) · clip = 화면 옆/아래로 나간 글자 · 다른 것에 가려진 글자 (둘 다 [] 이어야 통과)
// 반증(2026-12-08): 8일차 key 「누구를 기쁘게 하나 — 하나님인가, 사람인가」 한 줄(74px)이 옆으로 넘쳐
//   「사람인가」가 잘린 판에서 clip 에 잡힘. <br> 로 나누자 아랫줄이 첫 상자에 가려짐 → 「가려짐」으로 잡힘
//   (틀이 상자 위치를 760px 고정) → 틀이 핵심 문장 줄 수만큼 내린 판에서 [] . 엔진 overruns 는 이것을 못 본다(시간만 본다).
const { chromium } = require(require('os').homedir() + '/ministry-manager-v2/node_modules/playwright');
const [,, html, out] = process.argv;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + require('path').resolve(html) + '?lang=ko&fmt=short&render=1'); await p.waitForTimeout(2500);
  const plan = await p.evaluate(() => window.MOTION.meta().scenes);
  const clip = [];
  for (const s of plan) {
    const t = s.start + s.len - 0.35; await p.evaluate(t => window.MOTION.seek(t), t); await p.waitForTimeout(150);
    if (out) await p.screenshot({ path: `${out}-${s.id}.png` });
    const bad = await p.evaluate(() => {
      const st = document.getElementById('stage').getBoundingClientRect(); const res = [];
      const w = document.createTreeWalker(document.getElementById('stage'), NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) {
        const txt = n.textContent.trim(); if (!txt) continue;
        const e = n.parentElement; if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const r = document.createRange(); r.selectNodeContents(n);
        for (const q of r.getClientRects()) {
          if (q.width < 1) continue;
          if (q.right > st.right + 2 || q.left < st.left - 2 || q.bottom > st.bottom + 2) { res.push(txt.slice(0, 24)); break; }
          // 가려짐: 글자 안 9점(위·가운데·아래 × 왼·가운데·오른)의 층을 위에서부터 보며, 보이고(opacity>0) 무언가를 칠하는
          // (배경·그림·글자) 남이 먼저 나오면 가려진 것. ⚠️ elementFromPoint 하나로는 안 된다 — 투명한 다음 장면 글자까지 맞혀
          // 전부 「가려짐」이 된다. ⚠️ 가운데 한 점도 안 된다 — 상자가 글자 아래 절반만 덮은 8일차를 놓쳤다(12/8 둘 다 겪음).
          const covered = (px, py) => { for (const x of document.elementsFromPoint(px, py)) {
            if (x === e || x.contains(e)) return false;
            if (e.contains(x) || !x.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
            const cs = getComputedStyle(x);
            if (x.tagName === 'IMG' || cs.backgroundImage !== 'none' || !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor) ||
                [...x.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) return true;
          } return false; };
          let hit = false;
          for (const fx of [.2, .5, .8]) for (const fy of [.25, .5, .8])
            if (!hit && covered(q.left + q.width * fx, q.top + q.height * fy)) hit = true;
          if (hit) { res.push('가려짐 ' + txt.slice(0, 20)); break; }
        }
      }
      return res;
    });
    for (const x of bad) clip.push({ scene: s.id, text: x });
  }
  console.log(JSON.stringify({ dur: await p.evaluate(() => window.MOTION.duration), over: await p.evaluate(() => window.MOTION.overruns()), clip, plan: plan.map(s => [s.id, +s.len.toFixed(2)]) }));
  await b.close();
})();
