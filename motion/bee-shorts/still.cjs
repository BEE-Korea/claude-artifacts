// 장면 검사 + 장면 사진: N=bee-s1 L=ko|en node bee-shorts/still.cjs 3 10 20 …  (cl-shorts still.cjs 를 본뜸 · 사진은 $OUTDIR · 가로 잘림은 tools/check-clip.cjs 로)
const { chromium } = require(require('os').homedir() + '/ministry-manager-v2/node_modules/playwright'); const path = require('path');
const OUT = process.env.OUTDIR || '/tmp/claude-1000/bee-still';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  p.on('requestfailed', r => errs.push('못 읽음 ' + r.url().split('/').slice(-2).join('/')));
  const L = process.env.L || 'ko';
  await p.goto('file://' + path.resolve('motion/' + (process.env.N || 'bee-s1') + '.html') + '?render=1&lang=' + L); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const info = await p.evaluate(() => ({ dur: window.MOTION.duration, over: window.MOTION.overruns(), sc: window.MOTION.meta().scenes.map(s => [s.id, +s.start.toFixed(2), +s.len.toFixed(2)]) }));
  console.log(JSON.stringify(info)); console.log('errors', errs);
  for (const t of process.argv.slice(2).map(Number)) { await p.evaluate(t => window.MOTION.seek(t), t); await p.waitForTimeout(120); await p.screenshot({ path: `${OUT}/${L}-${String(t).padStart(5, '0')}.png` }); }
  await b.close();
})();
