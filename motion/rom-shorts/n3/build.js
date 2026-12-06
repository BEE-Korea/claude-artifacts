const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src, dx = -100) => el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, `left:${dx}px;top:0;width:1280px;height:1920px;transform-origin:${540 - dx}px 30%`, 'abs');
const BADGE = (sc, txt, top, t, w = 500) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const HON = s => s.replace(/<em>/g, '<em style="color:var(--honey2)">');
const HY = s => s.replace(/<em>/g, '<em style="color:var(--honey)">');
const UL = s => s.replace('<u>', '<span style="position:relative;color:var(--honey2)">').replace('</u>', '<i data-ul style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey2);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const ULN = s => UL(s).replace('color:var(--honey2)">', 'color:var(--honey)">').replace('background:var(--honey2)', 'background:var(--honey)');
/* 답 적는 손(옛 1편 그림) — 문제 장면 위쪽 띠 */
const DESK = (sc, T) => { const b = el(sc, '<img src="rom-shorts/img/workbook-full.jpg" alt="" style="width:1080px;display:block;margin-top:-400px">', `left:0;top:0;width:${W}px;height:600px;overflow:hidden`, 'abs');
  tw(b.firstChild, T.o(0), T.len - .25, {s:[1.0,1.05]}, 'io');
  el(sc, '', `left:0;top:440px;width:${W}px;height:170px;background:linear-gradient(180deg,rgba(249,247,244,0),var(--cream))`, 'abs');
  return b; };
/* 로마서 지도 띠 — 다섯 칸(정죄·칭의·성화·신실하심·교회). 편마다 한 칸씩 켜진다. dark = 남색 바탕 위 */
const MAPX = i => 60 + i * 194;
const MAP = (sc, top, dark = false) => S('m').map(([nm, r], i) => el(sc, `<b style="display:block;font-size:44px">${nm}</b><span style="font-size:28px;opacity:.75">${r}</span>`,
  `left:${MAPX(i)}px;top:${top}px;width:184px;height:150px;box-sizing:border-box;padding-top:26px;border-radius:24px;text-align:center;font-weight:900;white-space:nowrap;background:${dark ? 'rgba(255,255,255,.1)' : '#fff'};color:${dark ? 'rgba(255,255,255,.85)' : 'var(--navy)'};box-shadow:${dark ? 'none' : '0 8px 24px rgba(30,58,95,.12)'}`, 'abs serif'));
const HOT = (sc, top, i) => { const [nm, r] = S('m')[i];
  return el(sc, `<b style="display:block;font-size:44px">${nm}</b><span style="font-size:28px;opacity:.9">${r}</span>`,
    `left:${MAPX(i)}px;top:${top}px;width:184px;height:150px;box-sizing:border-box;padding-top:26px;border-radius:24px;text-align:center;font-weight:900;white-space:nowrap;background:var(--honey);color:#fff`, 'abs serif'); };
const UL2 = s => UL(s).replace('<u2>', '<span style="position:relative;color:var(--honey2)">').replace('</u2>', '<i data-ul2 style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey2);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const REF = (sc, txt, top, t, w = 420) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--honey);color:#fff;font-size:38px`, 'pill'), t);
/* 「그럴 수 없느니라」 도장 — 비스듬한 꿀색 테두리 */
const STAMP = (sc, txt, css, t, size = 40) => { const e = el(sc, txt, `${css};border:5px solid var(--honey);color:var(--honey);border-radius:16px;padding:8px 0;text-align:center;font-size:${size}px;font-weight:900;background:rgba(255,255,255,.92)`, 'abs serif');
  tw(e, t, .3, {o:[0,1], s:[1.7,1], r:[-8,-8]}, 'out'); cue(t, 'pop'); return e; };
const DIM = (sc, a, t, d = .4) => fade(el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:rgba(30,58,95,${a})`, 'abs'), t, d);
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--navy)'); const f = FULL(sc, 'rom-shorts/img/night-full.jpg'); f.style.transformOrigin = '640px 1300px';
  tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  BADGE(sc, S('h_t'), 170, T.o(0), 560);
  POP(el(sc, S('h_a'), 'top:290px;font-size:96px;font-weight:900;color:#fff', 'c serif'), T.p('넘어졌네') - .3, .45);
  POP(el(sc, S('h_a2'), 'top:410px;font-size:96px;font-weight:900;color:#fff', 'c serif'), T.p('끝이야') - .3, .45);
  POP(el(sc, HON(S('h_b')), 'top:580px;font-size:72px;font-weight:900;color:#fff', 'c serif'), T.p('판결') - .3, .45);
 }},
 door: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/note-full.jpg'); f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  fade(el(sc, S('d_t'), 'left:390px;top:200px;width:300px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0));
  const a = el(sc, S('d_a'), 'top:310px;font-size:66px;font-weight:900;color:var(--navy)', 'c serif'); up(a, T.p('사흘') - .2);
  const t2 = T.p('목소리') - .3; tw(a, t2, .25, {o:[1,0]}, 'lin');
  DIM(sc, .93, t2); cue(t2, 'whoosh');
  fade(el(sc, S('d_q'), 'top:640px;font-size:104px;line-height:1.3;font-weight:900;color:#fff', 'c serif'), T.p('그러고도') - .2, .4);
 }},
 stamps: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  up(el(sc, HY(S('s_a')), 'top:190px;font-size:64px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  const t1 = T.p('그럴') - .25, t2 = T.p('그럴', '율법') - .25;
  const ts = [t1 - .5, t1 + .25, t2 - .5, t2 + .25];
  S('st').forEach(([ref, q], i) => { const x = 60 + (i % 2) * 500, y = 360 + Math.floor(i / 2) * 560;
    const card = el(sc, '', `left:${x}px;top:${y}px;width:460px;height:500px;border-radius:30px;background:#fff;box-shadow:0 10px 28px rgba(30,58,95,.12)`, 'abs');
    tw(card, ts[i] - .3, .3, {o:[0,1], y:[30,0]}, 'out');
    fade(el(sc, ref, `left:${x + 130}px;top:${y + 40}px;width:200px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), ts[i] - .3, .3);
    fade(el(sc, q, `left:${x}px;top:${y + 140}px;width:460px;text-align:center;font-size:40px;line-height:1.35;font-weight:700;color:var(--navy)`, 'abs'), ts[i] - .3, .3);
    STAMP(sc, S('s_no'), `left:${x + 40}px;top:${y + 340}px;width:380px`, ts[i], 44);
    const n = el(sc, `${i + 3} / 9`, `left:420px;top:1500px;width:240px;background:var(--honey);color:#fff;font-size:48px`, 'pill');
    tw(n, ts[i], .2, {o:[0,1]}, 'lin'); if (i < 3) tw(n, ts[i + 1], .1, {o:[1,0]}, 'lin'); });
 }},
 cry: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/chained-full.jpg'); f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  const a = el(sc, HY(S('c_a')), 'top:220px;font-size:72px;font-weight:900;color:var(--navy)', 'c serif'); up(a, T.o(.05));
  const t2 = T.p('오호라') - .3; tw(a, t2, .25, {o:[1,0]}, 'lin');
  REF(sc, S('c_ref'), 200, t2, 340);
  const v = el(sc, ULN(S('c_v')), 'top:320px;font-size:80px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); chars(v, t2 + .1, .04);
  wipe(v.querySelector('[data-ul]'), T.p('누가') + .1, .5);
  cue(T.o(T.len - XF), 'break');
 }},
 nocon: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/freed-full.jpg'); f.style.transformOrigin = '640px 1200px'; tw(f, T.o(0), T.len - .25, {s:[1.08,1.0]}, 'out'); cue(T.o(0), 'boom');
  REF(sc, S('n_ref'), 200, T.o(0), 340);
  const v = el(sc, ULN(S('n_v')), 'top:320px;font-size:84px;line-height:1.32;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('그러므로') - .1, .035);
  wipe(v.querySelector('[data-ul]'), T.p('결코') + .1, .5);
 }},
 who: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/gavel-full.jpg'); f.style.transformOrigin = '640px 1400px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  POP(el(sc, HY(S('w_q')), 'top:190px;font-size:104px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.02), .45); cue(T.o(.02), 'pop');
  fade(el(sc, S('w_v'), 'top:360px;font-size:42px;line-height:1.4;font-weight:700;color:var(--navy)', 'c'), T.p('죽으실') - .2);
  fade(el(sc, S('w_ref'), 'top:550px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), T.p('죽으실'));
  const tg = T.p('간구하시는') - .2;
  const x = el(sc, S('w_x'), 'left:150px;top:650px;width:360px;background:#d9d3cb;color:#7a7268;font-size:60px;padding:18px 0;text-decoration:line-through', 'pill'); POP(x, tg - .5, .35);
  POP(el(sc, S('w_o'), 'left:570px;top:650px;width:360px;background:var(--honey);color:#fff;font-size:60px;padding:18px 0', 'pill'), tg, .4); cue(tg, 'pop');
  up(el(sc, HY(S('w_s')), 'top:830px;font-size:64px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('봐주시는') - .2);
  const tc = T.p('봐주시는') + .4;
  const card = el(sc, '', 'left:90px;top:1100px;width:900px;height:330px;border-radius:30px;background:#fff;box-shadow:0 10px 28px rgba(30,58,95,.14)', 'abs'); tw(card, tc, .4, {o:[0,1], y:[30,0]}, 'out');
  fade(el(sc, S('w_c'), 'left:90px;top:1130px;width:900px;text-align:center;font-size:32px;font-weight:700;color:var(--mute)', 'abs'), tc);
  ['w_c1','w_c2','w_c3'].forEach((k, i) => fade(el(sc, S(k), `left:150px;top:${1200 + i * 70}px;width:800px;font-size:40px;font-weight:700;color:var(--navy)`, 'abs'), tc + .15 + i * .2));
 }},
 list: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('l_ref'), 'left:340px;top:220px;width:400px;background:var(--honey);color:#fff;font-size:42px', 'pill'), T.o(0));
  up(el(sc, HON(S('l_q')), 'top:360px;font-size:88px;line-height:1.3;font-weight:900;color:#fff', 'c serif'), T.o(.05));
  const t0 = T.p('환난') - .3;
  S('l_w').forEach((w, i) => { const x = 90 + (i % 4) * 230, y = 900 + Math.floor(i / 4) * 150;
    const e = el(sc, w, `left:${x}px;top:${y}px;width:210px;background:rgba(255,255,255,.12);color:#fff;font-size:48px;padding:16px 0`, 'pill');
    tw(e, t0 + i * .22, .25, {o:[0,1], s:[1.3,1]}, 'out'); if (i % 2 === 0) cue(t0 + i * .22, 'tick'); });
  cue(T.o(T.len - XF), 'break');
 }},
 sure: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/dawn-full.jpg'); f.style.transformOrigin = '640px 1200px'; tw(f, T.o(0), T.len - .25, {s:[1.08,1.0]}, 'out'); cue(T.o(0), 'boom');
  REF(sc, S('u_ref'), 200, T.o(0), 520);
  const v = el(sc, S('u_v'), 'top:320px;font-size:58px;line-height:1.4;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('사망') - .1, .03);
  STAMP(sc, S('u_s'), 'left:140px;top:720px;width:800px', T.p('끊을') - .15, 96);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:200px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:300px;font-size:62px;line-height:1.35', 'c h1'), T.o(.15));
  fade(el(sc, S('g_g'), 'top:600px;font-size:30px;line-height:1.45;font-weight:700;color:var(--mute)', 'c'), T.o(.6));
  const t2 = T.p('복음의') - .4;
  const box = el(sc, '', `left:0;top:780px;width:${W}px;height:${H - 780}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  fade(el(sc, S('e_s'), 'top:840px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  MAP(sc, 910, true).forEach(c => up(c, t2 + .15));
  up(HOT(sc, 910, 2), t2 + .15);
  POP(el(sc, S('e_now'), `left:${MAPX(2) + 42}px;top:1080px;width:100px;background:var(--honey2);color:var(--navy);font-size:32px`, 'pill'), t2 + .4, .35);
  up(el(sc, S('e_a'), 'top:1200px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1300px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1420px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1580px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','door','stamps','cry','nocon','who','list','sure','end'];
