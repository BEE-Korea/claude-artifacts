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
/* 「그럴 수 없느니라」 아홉 칸 — 채운 칸 n개, 마지막 칸은 t 에 채워진다 */
const NINE = (sc, top, n, t, t0) => { for (let i = 0; i < 9; i++) { const x = 130 + i * 94;
  const o = el(sc, '', `left:${x}px;top:${top}px;width:70px;height:70px;border-radius:50%;border:4px solid var(--honey);box-sizing:border-box`, 'abs'); fade(o, t0, .3);
  const d = el(sc, '', `left:${x}px;top:${top}px;width:70px;height:70px;border-radius:50%;background:var(--honey)`, 'abs');
  if (i < n - 1) fade(d, t0, .3); else if (i === n - 1) { tw(d, t, .35, {o:[0,1], s:[1.6,1]}, 'back'); } else d.style.opacity = 0; } };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--navy)'); const f = FULL(sc, 'rom-shorts/img/onelight-full.jpg'); f.style.transformOrigin = '640px 1300px';
  tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  BADGE(sc, S('h_t'), 170, T.o(0), 560);
  POP(el(sc, S('h_a'), 'top:300px;font-size:100px;font-weight:900;color:#fff', 'c serif'), T.p('떠나고') - .3, .45);
  POP(el(sc, S('h_a2'), 'top:430px;font-size:100px;font-weight:900;color:#fff', 'c serif'), T.p('남았다') - .3, .45);
  POP(el(sc, HON(S('h_b')), 'top:610px;font-size:76px;font-weight:900;color:#fff', 'c serif'), T.p('정말') - .3, .45);
 }},
 door: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/table-full.jpg'); f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  const a = el(sc, S('d_a'), 'top:230px;font-size:76px;font-weight:900;color:var(--navy)', 'c serif'); up(a, T.o(.05));
  const b = el(sc, S('d_b'), 'top:350px;font-size:62px;font-weight:900;color:var(--navy)', 'c serif'); up(b, T.p('복음') - .2);
  const t2 = T.p('하나님의') - .3; tw(a, t2, .25, {o:[1,0]}, 'lin'); tw(b, t2, .25, {o:[1,0]}, 'lin');
  DIM(sc, .93, t2); cue(t2, 'whoosh');
  fade(el(sc, HON(S('d_q')), 'top:700px;font-size:96px;line-height:1.3;font-weight:900;color:#fff', 'c serif'), t2 + .1, .4);
 }},
 kin: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  up(el(sc, HY(S('k_a')), 'top:190px;font-size:64px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  REF(sc, S('k_ref'), 420, T.p('나에게') - .3, 440);
  const v = el(sc, ULN(S('k_v')), 'top:540px;font-size:70px;line-height:1.38;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('나에게') - .1, .03);
  const tg = T.p('골육') - .1; wipe(v.querySelector('[data-ul]'), tg, .5);
  const n = el(sc, HY(S('k_n')), 'left:90px;top:1280px;width:900px;padding:30px 0;border-radius:30px;background:#fff;text-align:center;font-size:38px;line-height:1.45;font-weight:700;color:var(--navy);box-shadow:0 10px 28px rgba(30,58,95,.12)', 'abs');
  tw(n, tg + .4, .4, {o:[0,1], y:[30,0]}, 'out');
 }},
 q: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  up(el(sc, HY(S('q_a')), 'top:170px;font-size:68px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  const t1 = T.p('그럴') - .25, t2 = T.p('그럴', '버리셨') - .25;
  [t1, t2].forEach((ts, i) => { const [ref, q] = S('st')[i], y = 420 + i * 330;
    const card = el(sc, '', `left:90px;top:${y}px;width:900px;height:290px;border-radius:30px;background:#fff;box-shadow:0 10px 28px rgba(30,58,95,.12)`, 'abs');
    const tq = i ? T.p('하나님이 자기') - .2 : T.p('불의') - .4; tw(card, tq, .3, {o:[0,1], y:[30,0]}, 'out');
    fade(el(sc, ref, `left:130px;top:${y + 34}px;width:200px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), tq, .3);
    fade(el(sc, q, `left:350px;top:${y + 30}px;width:600px;text-align:left;font-size:44px;line-height:1.3;font-weight:700;color:var(--navy)`, 'abs'), tq, .3);
    STAMP(sc, S('s_no'), `left:310px;top:${y + 170}px;width:460px`, ts, 50);
    const n = el(sc, `${i + 7} / 9`, `left:420px;top:1520px;width:240px;background:var(--honey);color:#fff;font-size:48px`, 'pill');
    tw(n, ts, .2, {o:[0,1]}, 'lin'); if (!i) tw(n, t2, .1, {o:[1,0]}, 'lin'); });
  const tm = T.p('나도') - .2;
  POP(el(sc, S('q_me'), 'top:1150px;font-size:76px;font-weight:900;color:var(--honey)', 'c serif'), tm, .45); cue(tm, 'pop');
  fade(el(sc, S('q_e1'), 'left:190px;top:1290px;width:700px;background:var(--navy);color:#fff;font-size:38px', 'pill'), tm + .4);
 }},
 elijah: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); const f = FULL(sc, 'rom-shorts/img/onelight-full.jpg'); f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  fade(el(sc, S('e_ref'), 'left:300px;top:190px;width:480px;background:var(--honey);color:#fff;font-size:38px', 'pill'), T.o(0));
  const q = el(sc, S('e_q'), 'top:290px;font-size:84px;line-height:1.3;font-weight:900;color:#fff', 'c serif'); fade(q, T.p('주여') - .2, .4);
  const one = el(sc, S('e_1'), 'top:560px;font-size:300px;font-weight:900;color:var(--honey2)', 'c serif'); POP(one, T.p('남았는데') - .2, .4);
  const t7 = T.p('칠천') - .5;
  const g = FULL(sc, 'rom-shorts/img/lights-full.jpg'); g.style.transformOrigin = '640px 1300px'; tw(g, T.p('바알') - .3, .6, {o:[0,1]}, 'out');
  tw(q, T.p('바알') - .3, .3, {o:[1,0]}, 'lin'); tw(one, T.p('바알') - .3, .3, {o:[1,0]}, 'lin');
  fade(el(sc, S('e_v'), 'top:300px;font-size:52px;line-height:1.4;font-weight:900;color:#fff', 'c serif'), T.p('바알') - .1, .4);
  const sev = el(sc, S('e_7'), 'top:520px;font-size:220px;font-weight:900;color:var(--honey2)', 'c serif'); tw(sev, t7, .45, {o:[0,1], s:[1.6,1]}, 'back'); cue(t7, 'boom');
  fade(el(sc, S('e_e2'), 'left:190px;top:840px;width:700px;background:var(--honey);color:#fff;font-size:38px', 'pill'), t7 + .6);
 }},
 now: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const t2 = T.p('그럼') - .3, A = [];
  const r = el(sc, S('n_ref'), 'left:370px;top:190px;width:340px;background:var(--honey);color:#fff;font-size:38px', 'pill'); fade(r, T.o(0)); A.push(r);
  const v = el(sc, ULN(S('n_v')), 'top:300px;font-size:80px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.o(.1), .035); A.push(v);
  wipe(v.querySelector('[data-ul]'), T.p('남은 자') + .1, .5);
  const p = el(sc, HY(S('n_p')), 'top:720px;font-size:66px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); up(p, T.p('하나님은') - .2); A.push(p);
  const ps = el(sc, S('n_s'), 'top:920px;font-size:32px;font-weight:700;color:var(--mute)', 'c'); fade(ps, T.p('하나님은') + .3); A.push(ps);
  A.forEach(e => tw(e, t2, .25, {o:[1,0]}, 'lin'));
  REF(sc, S('f_ref'), 190, t2, 440);
  up(el(sc, S('f_q'), 'top:300px;font-size:76px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), t2 + .1);
  const ts = T.p('그럴') - .25;
  STAMP(sc, S('s_no'), 'left:190px;top:540px;width:700px', ts, 72); cue(ts + .02, 'boom');
  NINE(sc, 760, 9, ts + .3, t2 + .1);
  POP(el(sc, '9 / 9', 'left:420px;top:870px;width:240px;background:var(--honey);color:#fff;font-size:52px', 'pill'), ts + .4, .35);
  up(el(sc, HY(S('f_v')), 'top:1060px;font-size:70px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('넘어짐으로') - .2);
  cue(T.o(T.len - XF), 'break');
 }},
 praise: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/sky-full.jpg'); f.style.transformOrigin = '640px 1200px'; tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out'); cue(T.o(0), 'boom');
  fade(el(sc, S('p_a'), 'top:200px;font-size:46px;font-weight:700;color:var(--navy)', 'c'), T.o(.05));
  REF(sc, S('p_ref'), 300, T.p('깊도다') - .3, 340);
  const v = el(sc, S('p_v'), 'top:410px;font-size:100px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('깊도다') - .1, .05);
  fade(el(sc, S('p_s'), 'top:850px;font-size:32px;font-weight:700;color:var(--navy)', 'c'), T.p('깊도다') + 1);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:200px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:300px;font-size:62px;line-height:1.35', 'c h1'), T.o(.15));
  fade(el(sc, S('g_g'), 'top:600px;font-size:28px;line-height:1.45;font-weight:700;color:var(--mute)', 'c'), T.o(.6));
  const t2 = T.p('복음의') - .4;
  const box = el(sc, '', `left:0;top:780px;width:${W}px;height:${H - 780}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  fade(el(sc, S('e_s'), 'top:840px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  MAP(sc, 910, true).forEach(c => up(c, t2 + .15));
  up(HOT(sc, 910, 3), t2 + .15);
  POP(el(sc, S('e_now'), `left:${MAPX(3) + 42}px;top:1080px;width:100px;background:var(--honey2);color:var(--navy);font-size:32px`, 'pill'), t2 + .4, .35);
  up(el(sc, S('e_a'), 'top:1200px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1300px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1420px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1580px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','door','kin','q','elijah','now','praise','end'];
