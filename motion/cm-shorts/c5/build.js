/* 5편 장면 — 공통 도구는 cm-shorts/common.js · 새 그림은 img/agy-c5/(1tug · 2talk — 어른 몸 비율 · 표지 부부) */
const SCENES = {
 hook: { min: 10, tin: 'fade', lead: 1.0, build(sc, T) {
  const pc = PIC(sc, T, 'bee-cm-title7-8_ko.jpg', 1.1, 1.0, '540px 1500px'); pc.style.top = '560px'; TOPFADE(sc, 860);
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  const q = el(sc, HY(S('h_q')), 'top:290px;font-size:84px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); POP(q, T.o(.05), .45);
  // 학습서는 말합니다 → 줄다리기(agy)
  const t1 = T.p('학습서는') - .3;
  const cov = el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:var(--cream)`, 'abs'); tw(cov, t1, .3, {o:[0,1]}, 'lin'); OUT(q, t1, .2);
  const f = FULL(sc, IMG + 'agy-c5/1tug.jpg'); f.style.opacity = 0; tw(f, t1 + .1, .45, {o:[0,1], s:[1.08,1]}, 'out'); cue(t1 + .1, 'whoosh');
  const tf = TOPFADE(sc, 760); tf.style.opacity = 0; tw(tf, t1 + .1, .3, {o:[0,1]}, 'lin');
  POP(el(sc, S('h_p'), 'left:370px;top:200px;width:340px;background:#c0392b;color:#fff;font-size:46px', 'pill'), T.p('권력') - .2);
  up(el(sc, HY(S('h_a')), 'top:320px;font-size:70px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('창조') - .3);
  fade(el(sc, S('h_src'), 'top:560px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), T.p('죄가') + .2);
 }},
 restore: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  up(el(sc, HY(S('r_a')), 'top:220px;font-size:72px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05)); cue(T.o(.05), 'swipe');
  // 지배 → 상호 섬김
  const tx = T.p('지배는') - .3;
  const x = el(sc, S('r_x'), 'left:110px;top:560px;width:360px;padding:34px 0;border-radius:30px;background:#fff;font-size:76px;font-weight:900;color:#c0392b;text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.12)', 'abs serif');
  POP(x, tx, .4); cue(tx, 'pop');
  const ln = el(sc, '', 'left:150px;top:660px;width:280px;height:10px;background:#c0392b;border-radius:5px;transform-origin:0 50%', 'abs'); ln.style.opacity = 0;
  const ty = T.p('상호') - .2;
  tw(ln, ty - .2, .3, {o:[0,1], sx:[0,1]}, 'out');
  fade(el(sc, '→', 'left:480px;top:570px;width:120px;font-size:90px;color:var(--mute);text-align:center', 'abs'), ty - .1);
  const y = el(sc, S('r_y'), 'left:610px;top:560px;width:380px;padding:34px 0;border-radius:30px;background:var(--honey);font-size:76px;font-weight:900;color:#fff;text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.2)', 'abs serif');
  POP(y, ty, .4); cue(ty, 'pop');
  fade(el(sc, S('r_src'), 'top:780px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), ty + .4);
  const tg = T.p('그리스도를 경외') - .3;
  const band = el(sc, '', `left:0;top:1020px;width:${W}px;height:900px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  fade(el(sc, S('r_ref'), 'left:340px;top:1120px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'), tg + .1);
  QN(sc, 'r_q', 1260, 70, tg + .3);
 }},
 roles: { min: 10, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'agy-c5/2talk.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.1,1]}, 'out'); cue(T.o(0), 'swipe');
  TOPFADE(sc, 700);
  POP(el(sc, HY(S('o_a')), 'left:290px;top:180px;width:500px;background:var(--navy);color:#fff;font-size:42px', 'pill'), T.o(.1));
  up(el(sc, HY(S('o_b')), 'top:290px;font-size:68px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('의논') - .3);
  const tb = T.p('바울은') - .3;
  const band = el(sc, '', `left:0;top:1060px;width:${W}px;height:860px;background:var(--navy)`, 'abs'); tw(band, tb, .45, {o:[0,1], y:[80,0]}, 'out');
  fade(el(sc, S('o_ref'), 'left:340px;top:1130px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'), tb + .1);
  QN(sc, 'o_q', 1250, 56, T.p('각각') - .3);
  fade(el(sc, S('o_safe'), 'left:80px;top:1700px;width:920px;font-size:30px;line-height:1.45;font-weight:700;color:rgba(255,255,255,.75);text-align:center', 'abs'), T.p('각각') + 1.2);
 }},
 gospel: { min: 10, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'bee-cm-title7-8_ko.jpg'); f.style.top = '420px'; f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), T.len - .25, {s:[1.08,1]}, 'out');  // agy 그림 한도 아끼려 표지 다시 씀
  TOPFADE(sc, 660);
  const a = el(sc, HY(S('g_a')), 'top:200px;font-size:54px;line-height:1.4;font-weight:900;color:var(--navy)', 'c serif'); POP(a, T.o(.05), .4);
  const tb = T.p('그 사랑을') - .3;
  OUT(a, tb, .25);
  fade(el(sc, S('g_b'), 'left:340px;top:190px;width:400px;background:var(--honey);color:#fff;font-size:40px', 'pill'), tb + .1, .3);
  up(el(sc, HY(S('g_c')), 'top:300px;font-size:68px;font-weight:900;color:var(--navy)', 'c serif'), T.p('이기려') - .2);
  const tg = T.p('그러지') - .2;
  const band = el(sc, '', `left:0;top:1240px;width:${W}px;height:680px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  const pill = (k, x, t) => { POP(el(sc, S(k), `left:${x}px;top:1340px;width:380px;background:#fff;color:var(--navy);font-size:50px;font-weight:900`, 'pill'), t); cue(t, 'pop'); };
  pill('g_1', 110, T.p('주님께') - .2); pill('g_2', 590, T.p('배우자에게') - .2);
  QN(sc, 'g_3', 1500, 70, T.p('용서를') - .2);
  fade(el(sc, S('g_t'), 'top:1660px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), T.p('용서를') + .4);
 }},
 end: (() => { const e = ENDSC('bee-cm-title7-8_ko.jpg', 62, -120); const b0 = e.build;
   e.build = (sc, T) => { b0(sc, T); fade(el(sc, S('q_s'), 'top:600px;font-size:32px;line-height:1.4;font-weight:700;color:var(--mute)', 'c'), T.o(1.0)); }; return e; })()
};
const ORDER = ['hook','restore','roles','gospel','end'];
