/* 1편 장면 — 공통 도구는 bee-shorts/common.js · 한/영 낱말 타이밍은 TP(T, 한국어, English) */
const ART = 's1/';  // 그림(Codex/agy · 사실적 회화풍) — bee-shorts/img/s1/
/* 사진 카드 — 가로 사진을 흰 테두리 카드로, 천천히 다가간다 */
const PHOTO = (sc, T, src, top, cap) => {
  const c = el(sc, `<div style="overflow:hidden;border-radius:18px"><img src="${IMG}photo/${src}" alt="" style="width:100%;display:block"></div>`,
    `left:50px;top:${top}px;width:980px;padding:14px;background:#fff;border-radius:28px;box-shadow:0 14px 40px rgba(30,58,95,.18);box-sizing:border-box`, 'abs');
  tw(c, T.o(0), .5, {o:[0,1], y:[40,0]}, 'out'); tw(c.querySelector('img'), T.o(0), T.len - .25, {s:[1.0,1.07]}, 'lin');
  fade(el(sc, S(cap), `top:${top + 760}px;font-size:30px;font-weight:700;color:var(--mute)`, 'c'), T.o(.4));
  return c; };
const SCENES = {
 hook: { min: 8, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = PIC(sc, T, ART + 'hook.jpg', 1.12, 1.0, '540px 1350px'); TOPFADE(sc, 760);
  BADGE(sc, S('h_t'), 150, T.o(0), 520);
  const a = el(sc, HY(S('h_a')), 'top:260px;font-size:82px;line-height:1.28;font-weight:900;color:var(--navy)', 'c serif'); up(a, T.o(.2));
  const tq = TP(T, '어디를', 'Where') - .3; OUT(a, tq, .25);
  POP(el(sc, HY(S('h_q')), 'top:250px;font-size:92px;line-height:1.25;font-weight:900;color:var(--navy)', 'c serif'), tq + .2, .45); cue(tq + .2, 'pop');
 }},
 grad: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  POP(el(sc, HY(S('g_a')), 'top:190px;font-size:80px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05), .4);
  PHOTO(sc, T, 'nepal-graduation-2023.jpg', 330, 'g_cap');
  const chip1 = (k, top, t, col) => { const e = el(sc, S(k), `left:90px;top:${top}px;width:900px;background:${col};color:#fff;font-size:44px;padding:20px 0`, 'pill'); tw(e, t, .45, {o:[0,1], x:[-60,0]}, 'out'); cue(t, 'pop'); };
  chip1('g_1', 1180, TP(T, '하루', 'whole day') - .3, 'var(--navy)');
  chip1('g_2', 1310, TP(T, '새벽', 'three') - .3, 'var(--honey)');
  chip1('g_3', 1440, TP(T, '열두', 'twelve') - .3, 'var(--navy)');
 }},
 deer: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  // 산 능선과 그 위를 오르내리는 점선 길
  const svg = SVG(sc);
  DRAW(PATH(svg, 'M0 1560 L190 1330 L330 1450 L560 1150 L760 1400 L900 1280 L1080 1480', 6, 'rgba(255,255,255,.35)'), T.o(0), 1.2);
  const trail = PATH(svg, 'M120 1700 C260 1600 300 1520 420 1480 C560 1430 640 1560 760 1600 C880 1640 960 1560 1040 1540', 7, 'var(--honey2)');
  trail.setAttribute('stroke-dasharray', '0.02 0.025'); tw(trail, T.o(.2), T.len - .6, {o:[0,1]}, 'lin');
  const q = el(sc, HON(S('d_q')), 'top:300px;font-size:104px;line-height:1.3;font-weight:900;color:#fff', 'c serif'); tw(q, TP(T, '이 사람들은', 'These people') - .3, .5, {o:[0,1], s:[1.08,1]}, 'out'); cue(TP(T, '이 사람들은', 'These people') - .3, 'pop');
  up(el(sc, S('d_b'), 'top:680px;font-size:52px;line-height:1.4;font-weight:700;color:rgba(255,255,255,.88)', 'c'), TP(T, '우리 같은', 'Ordinary') - .3);
  fade(el(sc, S('d_by'), 'top:880px;font-size:38px;font-weight:700;color:var(--honey2)', 'c'), TP(T, '우리 같은', 'Ordinary') + .2);
 }},
 past: { min: 9, tin: 'dip', build(sc, T) {
  PIC(sc, T, ART + 'wait.jpg', 1.0, 1.1, '540px 1250px'); TOPFADE(sc, 820);
  fade(el(sc, S('p_t'), 'left:90px;top:170px;width:900px;background:var(--navy);color:#fff;font-size:38px', 'pill'), T.o(0), .3);
  const a = el(sc, HY(S('p_a')), 'top:300px;font-size:76px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); POP(a, TP(T, '두 사람이', 'two men') - .3, .45); cue(TP(T, '두 사람이', 'two men') - .3, 'pop');
 }},
 ask: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('a_t'), 'left:240px;top:420px;width:600px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .3);
  const card = el(sc, '', 'left:60px;top:560px;width:960px;height:640px;border-radius:36px;background:#fff;box-shadow:0 14px 40px rgba(30,58,95,.15)', 'abs');
  const tq = TP(T, '그 목사님처럼', 'Let us') - .3; POP(card, tq - .1, .35);
  const q = el(sc, HY(S('a_q')), 'top:660px;font-size:80px;line-height:1.38;font-weight:900;color:var(--navy)', 'c serif'); POP(q, tq, .45); cue(tq, 'boom');
 }},
 teach: { min: 8, tin: 'cut', build(sc, T) {
  PIC(sc, T, ART + 'teach.jpg', 1.1, 1.0, '540px 1300px'); TOPFADE(sc, 800);
  const a = el(sc, HY(S('t_a')), 'top:210px;font-size:78px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); up(a, TP(T, '먼저 배운', 'three local') - .4);
  const tb = TP(T, '배운 사람이', 'Those who') - .3; OUT(a, tb, .25);
  POP(el(sc, HY(S('t_b')), 'top:210px;font-size:84px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), tb + .15, .45); cue(tb + .15, 'pop');
  REF(sc, S('t_ref'), 470, tb + .5, 380);
 }},
 now: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  PHOTO(sc, T, 'nepal-students-2024.jpg', 140, 'n_cap');
  const t78 = TP(T, '일흔여덟', 'seventy-eight') - .4;
  fade(el(sc, S('n_k'), 'top:960px;font-size:44px;font-weight:700;color:var(--mute)', 'c'), t78);
  const n = el(sc, '0', 'top:1010px;font-size:190px;font-weight:900;color:var(--honey);letter-spacing:-4px', 'c serif'); tw(n, t78, 1.0, {num:[0,78]}, 'out'); fade(n, t78, .2); cue(t78, 'pop');
  fade(el(sc, S('n_u'), 'top:1240px;font-size:54px;font-weight:900;color:var(--navy)', 'c'), t78 + .3);
  fade(el(sc, S('n_src'), 'top:1320px;font-size:28px;font-weight:700;color:var(--mute)', 'c'), t78 + .5);
  up(el(sc, HY(S('n_b')), 'top:1420px;font-size:72px;line-height:1.25;font-weight:900;color:var(--navy)', 'c serif'), TP(T, '학교가', 'The school') - .3);
  const lg = el(sc, '<img src="bee-logo.png" alt="BEE Korea" style="height:110px;display:block">', 'left:0;right:0;top:1680px;display:flex;justify-content:center', 'abs');
  tw(lg, TP(T, '비 코리아', 'BEE Korea') - .3, .45, {o:[0,1], s:[.85,1]}, 'out');
 }},
 end: { min: 6.5, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('e_t'), 'left:190px;top:200px;width:700px;background:var(--navy);color:#fff;font-size:42px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('e_q')), 'top:330px;font-size:84px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  const tb = T.o(.9);
  const box = el(sc, '', `left:0;top:820px;width:${W}px;height:${H - 820}px;background:var(--navy)`, 'abs'); tw(box, tb, .5, {o:[0,1], y:[120,0]}, 'out');
  const ph = el(sc, `<img src="${IMG}${ART}hook.jpg" alt="" style="width:100%;display:block;margin-top:-520px">`, `left:0;top:820px;width:${W}px;height:560px;overflow:hidden;opacity:0`, 'abs');
  tw(ph, tb, .6, {o:[0,.55]}, 'out');
  up(el(sc, S('e_a'), 'top:1440px;font-size:64px;font-weight:900;color:#fff', 'c serif'), tb + .3);
  fade(el(sc, S('e_url'), 'top:1550px;font-size:56px;color:var(--honey2);font-weight:900;letter-spacing:1px', 'c'), tb + .5);
  const lg = el(sc, `<img src="bee-logo.png" alt="BEE Korea" style="height:70px;display:block;filter:brightness(0) invert(1)"><span style="color:rgba(255,255,255,.8);font-size:34px;font-weight:700;margin-left:22px">${S('e_s')}</span>`, 'left:0;right:0;top:1720px;display:flex;justify-content:center;align-items:center', 'abs');
  fade(lg, tb + .7);
 }}
};
const ORDER = ['hook','grad','deer','past','ask','teach','now','end'];
