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
/* 장부 두 칸 — 내 칸은 0원, 값은 다른 칸이 치른다(친구 → 하나님) */
const LEDGER = (sc, top, who, what, t, hot = true) => {
  const card = (x, a, b, on) => el(sc, `<div style="font-size:36px;font-weight:700;opacity:.8">${a}</div><div style="font-size:66px;font-weight:900;margin-top:4px" class="serif">${b}</div>`,
    `left:${x}px;top:${top}px;width:420px;padding:22px 0;border-radius:30px;text-align:center;background:${on ? 'var(--honey)' : 'rgba(255,255,255,.95)'};color:${on ? '#fff' : 'var(--navy)'};box-shadow:0 10px 28px rgba(30,58,95,.16)`, 'abs');
  const a = card(90, S('l_me'), S('l_zero'), false), b = card(570, who, what, hot);
  tw(a, t, .4, {o:[0,1], y:[30,0]}, 'out'); tw(b, t + .3, .4, {o:[0,1], s:[1.15,1]}, 'back'); cue(t + .3, 'pop'); return [a, b]; };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/scratch-full.jpg'); f.style.transformOrigin = '640px 1300px';
  tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  BADGE(sc, S('h_t'), 170, T.o(0), 560);
  POP(el(sc, S('h_a'), 'top:290px;font-size:100px;font-weight:900;color:var(--navy)', 'c serif'), T.p('괜찮아') - .3, .45);
  POP(el(sc, HY(S('h_b')), 'top:450px;font-size:80px;font-weight:900;color:var(--navy)', 'c serif'), T.p('수리비') - .3, .45);
 }},
 door: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/scratch-full.jpg'); f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  const t2 = T.p('수리비는') - .3;  // 긁힌 차 → 친구가 가져가는 영수증
  const g = FULL(sc, 'rom-shorts/img/receipt-full.jpg'); g.style.transformOrigin = '640px 1300px'; tw(g, t2, .5, {o:[0,1]}, 'out'); cue(t2, 'whoosh');
  LEDGER(sc, 200, S('l_fr'), S('l_pay'), T.p('친구가 냅') - .4);
  up(el(sc, S('d_a'), 'top:450px;font-size:54px;font-weight:900;color:var(--navy)', 'c serif'), T.p('용서는') - .2);
  POP(el(sc, HY(S('d_b')), 'top:540px;font-size:70px;font-weight:900;color:var(--navy)', 'c serif'), T.p('누군가') - .2, .45);
 }},
 free: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); MAP(sc, 190).forEach(c => fade(c, T.o(0), .2));
  const hot = HOT(sc, 190, 1); tw(hot, T.p('길은') - .2, .4, {o:[0,1], s:[1.1,1]}, 'back'); cue(T.p('길은') - .2, 'pop');  // 지도 둘째 칸 = 칭의
  up(el(sc, S('f_a'), 'top:440px;font-size:60px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  REF(sc, S('f_ref'), 590, T.p('24절') - .3);
  const v = el(sc, ULN(S('f_v')), 'top:710px;font-size:80px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('하나님의') - .1, .035);
  wipe(v.querySelector('[data-ul]'), T.p('값 없이') + .1, .5);
  const n = el(sc, HY(S('f_n')), 'left:90px;top:1290px;width:900px;padding:30px 0;border-radius:30px;background:#fff;text-align:center;font-size:42px;line-height:1.45;font-weight:700;color:var(--navy);box-shadow:0 10px 28px rgba(30,58,95,.12)', 'abs');
  tw(n, T.p('값 없이') + .6, .4, {o:[0,1], y:[30,0]}, 'out');
 }},
 pass: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/gavel-full.jpg'); f.style.transformOrigin = '640px 1400px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  const pa = el(sc, S('p_a'), 'top:260px;font-size:66px;font-weight:900;color:var(--navy)', 'c serif'); up(pa, T.o(.05));
  const pb = el(sc, HY(S('p_b')), 'top:370px;font-size:110px;font-weight:900;color:var(--navy)', 'c serif'); POP(pb, T.p('나에게') - .2, .4); cue(T.p('나에게') - .2, 'pop');
  const t = T.p('그럼') - .2; tw(pa, t, .25, {o:[1,0]}, 'lin'); tw(pb, t, .25, {o:[1,0]}, 'lin');
  fade(el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:rgba(30,58,95,.95)`, 'abs'), t, .35); cue(t, 'whoosh');
  fade(el(sc, S('p_ref'), 'top:600px;font-size:36px;line-height:1.4;font-weight:700;color:rgba(255,255,255,.75)', 'c'), t + .1);
  fade(el(sc, HON(S('p_q')), 'top:760px;font-size:92px;line-height:1.3;font-weight:900;color:#fff', 'c serif'), t + .1, .35);
  cue(T.o(T.len - XF), 'break');
 }},
 ans: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/cross-full.jpg'); f.style.transformOrigin = '640px 1200px'; tw(f, T.o(0), T.len - .25, {s:[1.08,1.0]}, 'out'); cue(T.o(0), 'boom');
  const w = el(sc, S('a_w'), 'top:200px;font-size:130px;font-weight:900;color:var(--honey)', 'c serif'); tw(w, T.o(.02), .45, {o:[0,1], s:[1.3,1]}, 'back');
  fade(el(sc, S('a_v'), 'top:380px;font-size:42px;line-height:1.35;font-weight:700;color:var(--navy)', 'c'), T.p('이 예수') - .2);
  fade(el(sc, S('a_ref'), 'top:500px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), T.p('이 예수'));
  up(el(sc, HY(S('a_d')), 'top:610px;font-size:58px;line-height:1.4;font-weight:900;color:var(--navy)', 'c serif'), T.p('하나님 자신') - .2);
  LEDGER(sc, 1000, S('l_god'), S('l_cross'), T.p('대신') - .3);  // 장부의 친구 칸 → 하나님 칸
  fade(el(sc, S('a_s'), 'left:390px;top:1720px;width:300px;background:var(--navy);color:#fff;font-size:36px', 'pill'), T.p('하나님 자신') + .3);
 }},
 v326: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('v326_ref'), 'left:340px;top:300px;width:400px;background:var(--honey);color:#fff;font-size:44px', 'pill'), T.o(0));
  const v = el(sc, UL2(S('v326')), 'top:460px;font-size:84px;line-height:1.35;font-weight:900;color:#fff', 'c serif'); chars(v, T.p('자기도') - .1, .03);
  const ta = T.p('의로우시며') + .2, tb = T.p('의롭다') + .2;
  wipe(v.querySelector('[data-ul]'), ta, .5); wipe(v.querySelector('[data-ul2]'), tb, .5);
  const pill = (x, k, t) => { POP(el(sc, `${S(k)} ✓`, `left:${x}px;top:1060px;width:360px;background:var(--honey);color:#fff;font-size:64px;padding:22px 0`, 'pill'), t, .4); cue(t, 'pop'); };
  pill(150, 'v_a', ta + .2); pill(570, 'v_b', tb + .2);
  up(el(sc, HON(S('v_c')), 'top:1330px;font-size:72px;line-height:1.35;font-weight:900;color:#fff', 'c serif'), T.p('덮어') - .2);
 }},
 uphold: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/scratch-full.jpg'); f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), 1.2, {s:[1.06,1.0]}, 'out');
  const a = el(sc, HY(S('u_a')), 'top:240px;font-size:72px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); up(a, T.o(.05));
  const t3 = T.p('31절') - .3;  // 친구 차 → 3:31
  tw(f, t3, .4, {o:[1,0]}, 'lin'); tw(a, t3, .3, {o:[1,0]}, 'lin');
  BADGE(sc, S('u_ref'), 200, t3, 300);
  up(el(sc, S('u_q'), 'top:300px;font-size:52px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), t3 + .1);
  const ts = T.p('그럴') - .2;
  POP(el(sc, `“${S('u_s')}”`, 'top:500px;font-size:92px;font-weight:900;color:var(--honey)', 'c serif'), ts, .45); cue(ts, 'boom');
  POP(el(sc, S('u_n'), 'left:420px;top:640px;width:240px;background:var(--honey);color:#fff;font-size:44px', 'pill'), ts + .4, .35);
  const v = el(sc, ULN(S('u_v')), 'top:790px;font-size:84px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); up(v, T.p('도리어') - .2);
  wipe(v.querySelector('[data-ul]'), T.p('굳게') + .1, .5);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:200px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:300px;font-size:62px;line-height:1.35', 'c h1'), T.o(.15));
  fade(el(sc, S('g_g'), 'top:600px;font-size:32px;line-height:1.45;font-weight:700;color:var(--mute)', 'c'), T.o(.6));
  const t2 = T.p('복음의') - .4;
  const box = el(sc, '', `left:0;top:780px;width:${W}px;height:${H - 780}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  fade(el(sc, S('e_s'), 'top:840px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  MAP(sc, 910, true).forEach(c => up(c, t2 + .15));
  up(HOT(sc, 910, 1), t2 + .15);
  POP(el(sc, S('e_now'), `left:${MAPX(1) + 42}px;top:1080px;width:100px;background:var(--honey2);color:var(--navy);font-size:32px`, 'pill'), t2 + .4, .35);
  up(el(sc, S('e_a'), 'top:1200px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1300px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1420px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1580px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','door','free','pass','ans','v326','uphold','end'];
