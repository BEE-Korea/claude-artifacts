const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src, dx = -100, g = '35%,62%') => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, `left:${dx}px;top:0;width:1280px;height:1920px;transform-origin:${540 - dx}px 30%`, 'abs');
  if (g) { const [a, b] = g.split(','); el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) ${a},rgba(15,30,50,.82) ${b},rgba(15,30,50,.92) 100%)`, 'abs'); } return f; };
const BADGE = (sc, txt, top, t, w = 500) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const VERSE = (sc, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .03); return v; };
const HON = s => s.replace(/<em>/g, '<em style="color:var(--honey2)">');
const HY = s => s.replace(/<em>/g, '<em style="color:var(--honey)">');
const UL = s => s.replace('<u>', '<span style="position:relative;color:var(--honey2)">').replace('</u>', '<i data-ul style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey2);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const ULN = s => UL(s).replace('color:var(--honey2)">', 'color:var(--honey)">').replace('background:var(--honey2)', 'background:var(--honey)');
/* 문제 44 카드 — 묻는 장면과 답 장면이 같은 모양(hot = 켜진 보기). 보기가 길어 1편보다 넓고 작게 */
const QCARD = (sc, T, hot, oy = 360) => {
  BADGE(sc, S('ak_t'), 300 + oy, T.o(0), 480);
  const q = el(sc, S('ak_q'), `top:${400 + oy}px;font-size:70px;line-height:1.25`, 'c h1'); if (!hot) POP(q, T.o(.1));
  const rows = [];
  [1,2,3,4].forEach(i => { const on = hot === i, y = 610 + oy + (i - 1) * 140;
    const r = el(sc, `<span class="num" style="margin-right:24px;background:${on ? 'var(--honey)' : 'var(--navy)'}">${i}</span><span>${S('ak_' + i)}</span>`,
      `left:80px;top:${y}px;width:920px;height:118px;box-sizing:border-box;padding:0 30px;display:flex;align-items:center;border-radius:28px;font-size:48px;font-weight:900;white-space:nowrap;background:${on ? 'var(--navy)' : '#fff'};color:${on ? '#fff' : 'var(--navy)'};box-shadow:0 6px 24px rgba(30,58,95,.12)`, 'abs');
    if (hot && !on) r.style.opacity = .35;
    rows.push(r); });
  return rows; };
/* 답 적는 손(1편 Codex 그림) — 문제 장면 위쪽 띠. 1편과 같은 모양이라 시리즈가 이어져 보인다 */
const DESK = (sc, T) => { const b = el(sc, '<img src="rom-shorts/img/workbook-full.jpg" alt="" style="width:1080px;display:block;margin-top:-400px">', `left:0;top:0;width:${W}px;height:600px;overflow:hidden`, 'abs');
  tw(b.firstChild, T.o(0), T.len - .25, {s:[1.0,1.05]}, 'io');
  el(sc, '', `left:0;top:440px;width:${W}px;height:170px;background:linear-gradient(180deg,rgba(249,247,244,0),var(--cream))`, 'abs');
  return b; };
/* 손 그림(Codex 12/4) — 접힌 세 손가락의 화면 좌표(dx=-150 기준). 확대·둥근 빛이 여기로 간다 */
const FINGER = { src: 'rom-shorts/img/finger-full.jpg', dx: -150, fx: 530, fy: 1050 };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/pew-full.jpg', -100, null); f.style.transformOrigin = '300px 1300px';
  tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  BADGE(sc, S('h_t'), 170, T.o(0), 560);
  POP(el(sc, HY(S('h_a')), 'top:300px;font-size:74px;font-weight:900;color:var(--navy)', 'c serif'), T.p('성경을') - .3, .45);
  POP(el(sc, HY(S('h_b')), 'top:440px;font-size:96px;line-height:1.25;font-weight:900;color:var(--navy)', 'c serif'), T.p('하나님') - .15, .45);
 }},
 turn: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, FINGER.src, FINGER.dx, null); f.style.transformOrigin = `${FINGER.fx - FINGER.dx}px ${FINGER.fy}px`;
  BADGE(sc, S('tn_t'), 170, T.o(0), 340);
  up(el(sc, S('tn_a'), 'top:280px;font-size:76px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.2));
  const v = el(sc, ULN(S('tn_v')), 'top:1330px;font-size:80px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('남을 판단하는 것') - .1, .03);
  const t = T.p('네가') - .15;  // 「어?」 — 가리키던 손에서 제 쪽으로 접힌 세 손가락으로
  tw(f, t, .9, {s:[1.0,1.22]}, 'io'); cue(t, 'whoosh');
  const ring = el(sc, '', `left:${FINGER.fx - 150}px;top:${FINGER.fy - 150}px;width:300px;height:300px;border-radius:50%;border:10px solid var(--honey);box-shadow:0 0 50px rgba(232,150,62,.6)`, 'abs');
  POP(ring, t + .7, .4); cue(t + .7, 'pop');
  wipe(v.querySelector('[data-ul]'), t + .5, .5);
 }},
 father: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('fa_t'), 250, T.o(0), 300);
  up(el(sc, S('fa_h'), 'top:350px;font-size:60px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  const ts = [T.p('거짓말하면서') - .3, (T.p('거짓말하면서') + T.p('미워하면서')) / 2 - .1, T.p('미워하면서') - .3];
  [1,2,3].forEach((i, k) => { const r = el(sc, `<div style="font-size:42px;font-weight:700;color:var(--mute)">${S('fa_' + i + 'a')}</div><div style="font-size:60px;font-weight:900;color:var(--navy);margin-top:6px">→ ${HY(S('fa_' + i + 'b'))}</div>`,
    `left:90px;top:${520 + k * 250}px;width:900px;height:210px;box-sizing:border-box;padding:28px 40px;border-radius:28px;background:#fff;box-shadow:0 6px 24px rgba(30,58,95,.12);white-space:nowrap`, 'abs');
    tw(r, ts[k], .4, {o:[0,1], x:[-60,0]}, 'out'); cue(ts[k], 'pop'); });
  fade(el(sc, S('fa_q'), 'top:1330px;font-size:54px;line-height:1.4;font-weight:900;color:var(--honey)', 'c serif'), T.p('살인자를') + .2, .5);
 }},
 ask: { min: 6.2, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); DESK(sc, T);
  POP(el(sc, HY('성경을 <em>더 많이</em> 아는 사람은?'), 'top:540px;font-size:54px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  const rows = QCARD(sc, T, 0);
  rows.forEach((r, i) => { const t = T.p('주제를') + i * .4; tw(r, t, .35, {o:[0,1], x:[-50,0]}, 'out'); cue(t, 'pop'); });
  cue(T.o(T.len - XF), 'break');  // 정적은 쾅 바로 앞(1편 4판과 같게)
 }},
 ans: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); DESK(sc, T);
  el(sc, HY('성경을 <em>더 많이</em> 아는 사람은?'), 'top:540px;font-size:54px;font-weight:900;color:var(--navy)', 'c serif');
  const rows = QCARD(sc, T, 3); cue(T.o(0), 'boom');
  tw(rows[2], T.o(.02), .45, {s:[1.1,1]}, 'back');
  POP(el(sc, HON(S('an_x')), 'left:90px;top:1560px;width:900px;padding:26px 0;border-radius:32px;background:var(--navy);text-align:center;font-size:62px;font-weight:900;color:#fff', 'abs serif'), T.p('더 많이') - .2, .4);
 }},
 v323: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('v323_ref'), 'left:340px;top:330px;width:400px;background:var(--honey);color:#fff;font-size:44px', 'pill'), T.o(0));
  const v = VERSE(sc, UL(S('v323')), 500, 88, '#fff', T.p('모든') - .1);
  wipe(v.querySelector('[data-ul]'), T.p('모든') + .3, .5);
 }},
 map: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('mp_t'), 300, T.o(0), 640);
  const now = T.p('첫 단어') - .2;
  const card = (i, on) => el(sc, `<b style="font-size:120px">${S('mp_' + i)}</b><span style="font-size:44px;margin-left:36px;opacity:.8">${S('mp_' + i + 'r')}</span>`,
    `left:140px;top:${440 + (i - 1) * 280}px;width:800px;height:230px;box-sizing:border-box;border-radius:32px;display:flex;align-items:center;justify-content:center;font-weight:900;background:${on ? 'var(--honey)' : '#fff'};color:${on ? '#fff' : 'var(--navy)'};box-shadow:0 10px 30px rgba(30,58,95,.14)`, 'abs serif');
  [1,2,3].forEach(i => { const t = T.p(S('mp_' + i)) - .2, b = card(i, false);
    tw(b, t, .4, {o:[0,1], y:[50,0]}, 'out'); cue(t, 'pop'); if (i > 1) tw(b, now, .4, {o:[1,.35]}, 'out'); });
  const hot = card(1, true); tw(hot, now, .4, {o:[0,1], s:[1.08,1]}, 'back'); cue(now, 'pop');  // 「오늘은 첫 단어, 정죄」 — 정죄 칸만 꿀색
  POP(el(sc, S('mp_now'), 'left:820px;top:410px;width:160px;background:var(--navy);color:#fff;font-size:40px', 'pill'), now + .2, .35);
 }},
 tease: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/door-full.jpg', -100, null); f.style.top = '240px'; f.style.transformOrigin = '640px 1150px';  // 글 아래로 문을 내린다
  tw(f, T.o(0), T.len - .25, {s:[1.0,1.15]}, 'in');
  BADGE(sc, S('te_t'), 170, T.o(0), 340);
  POP(el(sc, S('te_a'), 'top:260px;font-size:120px;font-weight:900;color:var(--honey)', 'c serif'), T.p('이제는') - .2, .45);
  up(el(sc, S('te_v'), 'top:420px;font-size:56px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), T.p('하나님의') - .2);
  fade(el(sc, S('te_n'), 'left:340px;top:1700px;width:400px;background:var(--navy);color:#fff;font-size:42px', 'pill'), T.p('나타났으니'));
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:250px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:360px;font-size:66px;line-height:1.35', 'c h1'), T.o(.15));
  const t2 = T.p('로마서') - .2;
  const box = el(sc, '', `left:0;top:780px;width:${W}px;height:${H - 780}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  fade(el(sc, S('e_s'), 'top:830px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  const strip = el(sc, '', `left:60px;top:890px;width:${W - 120}px;height:360px`, 'abs');
  S('e_l').forEach((nm, i) => { const on = i === 1, x = (i % 4) * 245, y = Math.floor(i / 4) * 180;
    el(strip, `<b style="display:block;font-size:34px;color:${on ? '#fff' : 'var(--honey2)'}">${i + 1}과</b>${nm}`,
      `left:${x}px;top:${y}px;width:225px;height:160px;box-sizing:border-box;padding-top:14px;border-radius:20px;text-align:center;font-size:27px;line-height:1.2;font-weight:700;white-space:nowrap;background:${on ? 'var(--honey)' : 'rgba(255,255,255,.1)'};color:${on ? '#fff' : 'rgba(255,255,255,.8)'}`, 'abs'); });
  up(strip, t2 + .15);
  up(el(sc, S('e_a'), 'top:1300px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1400px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1500px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1640px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','turn','father','ask','ans','v323','map','tease','end'];
