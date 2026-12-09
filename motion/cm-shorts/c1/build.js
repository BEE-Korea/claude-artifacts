/* 1편 장면 — 공통 도구는 cm-shorts/common.js */
/* 엔진 선으로 그리는 집 하나(반듯 · 기운 집) — 작은 svg 를 따로 띄워 통째로 기울인다 */
const HOUSE = (sc, x, y, col) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('width', 400); s.setAttribute('height', 420);
  s.style.cssText = `position:absolute;left:${x}px;top:${y}px;overflow:visible;transform-origin:200px 400px`; sc.append(s);
  const ps = [PATH(s, 'M60 400 L60 190 L200 60 L340 190 L340 400 Z', 9, col), PATH(s, 'M170 400 L170 300 L230 300 L230 400', 7, col),
    PATH(s, 'M95 230 L145 230 L145 280 L95 280 Z', 6, col), PATH(s, 'M255 230 L305 230 L305 280 L255 280 Z', 6, col)];
  return [s, ps]; };
const SCENES = {
 hook: { min: 3, tin: 'fade', lead: 1.0, build(sc, T) {
  PIC(sc, T, 'bee-cm-title01_ko.jpg', 1.14, 1.0, '640px 1500px'); TOPFADE(sc, 860);
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  POP(el(sc, S('h_a'), 'top:290px;font-size:96px;font-weight:900;color:var(--navy)', 'c serif'), T.p('결혼에도') - .3, .45);
  POP(el(sc, HY(S('h_b')), 'top:415px;font-size:110px;font-weight:900;color:var(--navy)', 'c serif'), T.p('설계도') - .3, .45);
  POP(el(sc, S('h_c'), 'top:560px;font-size:96px;font-weight:900;color:var(--navy)', 'c serif'), T.p('있을까요') - .3, .45);
 }},
 build: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  up(el(sc, S('b_t'), 'top:380px;font-size:62px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  const gr = SVG(sc); SHOW(PATH(gr, 'M60 1110 L1020 1110', 6, '#c8bfb4'), 0);
  const [h1, p1] = HOUSE(sc, 40, 710, 'var(--navy)'), [h2, p2] = HOUSE(sc, 600, 710, '#9a8f84');
  const t1 = T.p('그대로') - .3, t2 = T.p('제멋대로') - .3;
  p1.forEach((p, i) => DRAW(p, T.p('설계도를') + i * .12, .7));
  const L = (k, x, top, t, fs, col) => { const e = el(sc, S(k), `left:${x}px;top:${top}px;width:440px;font-size:${fs}px;font-weight:900;color:${col};text-align:center`, 'abs serif'); POP(e, t); return e; };
  L('b_1', 20, 1170, t1, 56, 'var(--navy)'); L('b_1n', 20, 1250, t1 + .3, 42, 'var(--honey)'); cue(t1, 'pop');
  p2.forEach((p, i) => DRAW(p, t2 + i * .1, .6));
  const crack = PATH(h2, 'M200 70 L180 150 L215 200 L190 290', 6, '#c0392b'); DRAW(crack, T.p('큰 재난') - .2, .4);
  tw(h2, T.p('큰 재난') - .2, .7, {r:[0, 9]}, 'back'); cue(T.p('큰 재난') - .2, 'break');
  L('b_2', 580, 1170, t2, 56, '#7a6f64'); L('b_2n', 580, 1250, T.p('큰 재난') - .1, 42, '#c0392b');
 }},
 plan: { min: 6, tin: 'cut', build(sc, T) {
  PIC(sc, T, 'bee-cm-title01_ko.jpg', 1.0, 1.1, '540px 900px');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:rgba(249,247,244,.55)`, 'abs');
  const band = el(sc, '', `left:0;top:300px;width:${W}px;height:520px;background:var(--navy)`, 'abs'); tw(band, T.o(0), .4, {o:[0,.94], y:[40,0]}, 'out');
  fade(el(sc, S('p_t'), 'left:215px;top:350px;width:650px;background:var(--honey);color:#fff;font-size:36px', 'pill'), T.o(.1), .3);
  QN(sc, 'p_q', 470, 66, T.p('한 분의') - .3);
  const b = el(sc, HY(S('p_b')), 'left:60px;top:1290px;width:960px;padding:34px 0;border-radius:32px;background:rgba(255,255,255,.94);font-size:60px;line-height:1.4;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'abs serif');
  POP(b, T.p('그런데') - .2, .4); cue(T.p('그런데') - .2, 'pop');
 }},
 ask: { min: 9.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  REF(sc, S('k_ref'), 260, T.p('창세기') - .2, 380);
  const BL = '<span data-bl style="display:inline-block;width:190px;height:86px;margin:0 8px;vertical-align:-18px;border-bottom:8px solid var(--honey);background:rgba(232,150,62,.12);border-radius:10px 10px 0 0"></span>';
  const rows = [S('k_1') + ' ' + BL, S('k_2') + ' ' + BL, S('k_3a') + ' ' + BL + S('k_3b')];
  rows.forEach((r, i) => { const e = el(sc, r, `top:${400 + i * 160}px;font-size:66px;font-weight:900;color:var(--navy)`, 'c serif'); up(e, T.p('창세기') + .3 + i * .35); });
  const k = el(sc, HY('<em>' + S('k_q') + '</em>'), 'top:1000px;font-size:72px;font-weight:900', 'c serif'); POP(k, T.p('빈칸') - .2, .45);
  [0, 1, 2].forEach(i => cue(T.p('빈칸') + .6 + i * .3, 'tick'));
  cue(T.o(T.len - XF), 'break');
 }},
 answer: { min: 4.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  const ws = S('a_w'), at = [T.p('떠나'), T.p('합하여'), T.p('한 몸')];
  ws.forEach((w, i) => { const e = el(sc, w, `top:${380 + i * 230}px;font-size:150px;font-weight:900;color:var(--honey2)`, 'c serif');
    tw(e, at[i] - .15, .45, {o:[0,1], s:[1.4,1]}, 'out'); if (i) cue(at[i] - .15, 'pop'); });
  fade(el(sc, HON(S('a_v')), 'top:1180px;font-size:38px;line-height:1.55;font-weight:700;color:rgba(255,255,255,.88)', 'c'), at[2] + .4, .5);
 }},
 three: { min: 9, tin: 'cut', build(sc, T) {
  const f2 = PIC(sc, T, 'bee-cm-title02_ko.jpg', 1.0, 1.12, '540px 1100px');
  const tc = T.p('하나 되는') - .4;
  const f3 = FULL(sc, IMG + 'bee-cm-title03_ko.jpg'); f3.style.opacity = 0; tw(f3, tc, .6, {o:[0,1]}, 'lin'); tw(f3, tc, T.len - (tc - T.o(0)) - .3, {s:[1.1,1.0]}, 'out');
  el(sc, '', `left:0;top:1080px;width:${W}px;height:${H - 1080}px;background:linear-gradient(0deg,rgba(249,247,244,.96) 72%,rgba(249,247,244,0))`, 'abs');
  const ts = [T.p('부모와의'), T.p('배우자에게'), T.p('하나 되는')];
  S('t_r').forEach(([a, b], i) => { const e = el(sc, `<b style="display:inline-block;width:170px;color:var(--honey)">${a}</b>${b}`, `left:90px;top:${1270 + i * 120}px;width:900px;font-size:54px;font-weight:900;color:var(--navy)`, 'abs serif');
    chip(e, ts[i] - .2); cue(ts[i] - .2, 'pop'); });
  BADGE(sc, S('t_n'), 1660, T.p('학습서는') - .2, 560);
 }},
 god: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('g_t'), 'left:340px;top:230px;width:400px;background:var(--honey);color:#fff;font-size:36px', 'pill'), T.o(0), .2);
  QN(sc, 'g_q', 370, 64, T.o(.1));
  const tb = T.p('그분의') - .3;
  const b = el(sc, HY(S('g_b')), 'left:70px;top:1060px;width:940px;padding:36px 0;border-radius:32px;background:var(--cream);font-size:58px;line-height:1.4;font-weight:900;color:var(--navy);text-align:center', 'abs serif');
  POP(b, tb, .4); cue(tb, 'pop');
  fade(el(sc, S('g_bn'), 'top:1330px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), tb + .4);
 }},
 end: ENDSC('bee-cm-title01_ko.jpg', 54, -480)
};
const ORDER = ['hook','build','plan','ask','answer','three','god','end'];
