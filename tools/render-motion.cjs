// 모션 HTML → MP4 (또는 장면 사진)
//   node tools/render-motion.cjs motion/bee-intro.html out.mp4 [--q "lang=en&fmt=short"]   # 전체 영상 (30fps, 소리 없음)
//   → out.mp4 + out.mp4.json (장면·내레이션 시작·효과음 표지 — tools/soundtrack.py 가 읽는다)
//   node tools/render-motion.cjs motion/bee-intro.html out-dir --stills 3,10,20   # 그 초의 장면 사진만
// HTML 은 ?render=1 로 열리고 window.MOTION = {seek(t), duration} 을 내놓아야 한다.
// 시간을 직접 정해서 한 장씩 찍으므로 컴퓨터가 느려도 영상은 끊기지 않는다.
// playwright 는 이 저장소에 없다 → 깔려 있는 곳(mmv2)의 것을 빌려 쓴다
const { chromium } = (() => { try { return require('playwright'); } catch { return require(require('os').homedir() + '/ministry-manager-v2/node_modules/playwright'); } })();
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

(async () => {
  const [src, out, flag, list] = process.argv.slice(2);
  if (!src || !out) { console.error('usage: render-motion.cjs <html> <out.mp4|dir> [--stills 1,2,3] [--fps 30]'); process.exit(2); }
  const fps = Number(process.argv.includes('--fps') ? process.argv[process.argv.indexOf('--fps') + 1] : 30);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const q = process.argv.includes('--q') ? '&' + process.argv[process.argv.indexOf('--q') + 1] : '';
  await page.goto('file://' + path.resolve(src) + '?render=1' + q);
  await page.evaluate(() => document.fonts.ready);
  // 그림이 다 불러와지고 풀릴 때까지 기다린다 (12/7 은퇴식 영상: 사진 75장 — 안 기다리면 큰 사진이 검게 찍혔다)
  await page.evaluate(() => Promise.all([...document.images].map(i => (i.complete ? Promise.resolve() : new Promise(r => { i.onload = i.onerror = r; })).then(() => i.decode && i.decode().catch(() => {})))));
  const meta = await page.evaluate(() => window.MOTION.meta());
  await page.setViewportSize({ width: meta.w, height: meta.h });
  await page.waitForTimeout(800);
  const dur = meta.duration;
  if (flag !== '--stills') fs.writeFileSync(out + '.json', JSON.stringify(meta, null, 1));

  if (flag === '--stills') {
    fs.mkdirSync(out, { recursive: true });
    for (const t of list.split(',').map(Number)) {
      await page.evaluate(t => window.MOTION.seek(t), t);
      await page.screenshot({ path: path.join(out, `t${String(t).padStart(5, '0')}.png`) });
    }
    await browser.close();
    return;
  }

  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', out],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(dur * fps);
  const started = Date.now();
  for (let i = 0; i <= total; i++) {
    await page.evaluate(t => window.MOTION.seek(t), i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % (fps * 8) === 0) process.stderr.write(`  ${i}/${total} 장 (${Math.round((Date.now() - started) / 1000)}초)\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log(`완료: ${out} (${total + 1}장, ${dur}초, ${Math.round((Date.now() - started) / 1000)}초 걸림)`);
})();
