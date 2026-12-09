/* 4편 장면 — 공통 도구는 cm-shorts/common.js · 새 그림은 img/agy-c4/(dump · dusk · peace — 어른 몸 비율) */
const BOXIMG = (sc, src, top, h, mt = 0, w = 100) => el(sc, `<img src="${src}" alt="" style="width:${w}%;display:block;margin-top:${mt}px">`, `left:0;top:${top}px;width:${W}px;height:${h}px;overflow:hidden`, 'abs');
const SCENES = {
 hook: { min: 10, tin: 'fade', lead: 1.0, build(sc, T) {
  const pc = PIC(sc, T, 'bee-cm-title06_v3.jpg', 1.1, 1.0, '540px 1500px'); pc.style.top = '520px'; TOPFADE(sc, 820);
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  const q = el(sc, HY(S('h_q')), 'top:290px;font-size:84px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); POP(q, T.o(.05), .45);
  // 묻어두기 — 학습서 그림 왼쪽 절반(돌아선 두 사람)
  const t1 = T.p('학습서에') - .3;
  const cov = el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:var(--cream)`, 'abs'); tw(cov, t1, .3, {o:[0,1]}, 'lin'); OUT(q, t1, .2);
  const bx = el(sc, `<img src="${IMG}bee-cm-stuffdump_ko.png" alt="" style="width:200%;display:block">`, 'left:160px;top:640px;width:760px;height:960px;overflow:hidden;border-radius:30px;background:#fff;box-shadow:0 8px 24px rgba(30,58,95,.12)', 'abs');
  tw(bx, t1 + .1, .45, {o:[0,1], y:[50,0]}, 'out'); cue(t1 + .1, 'whoosh');
  POP(el(sc, S('h_bury'), 'left:390px;top:560px;width:300px;background:var(--navy);color:#fff;font-size:44px', 'pill'), t1 + .3);
  const ts = T.p('영적') - .2;
  const st = el(sc, S('h_st'), 'left:170px;top:1080px;width:740px;padding:16px 0;border:12px solid #c0392b;border-radius:22px;color:#c0392b;font-size:96px;font-weight:900;text-align:center;background:rgba(255,255,255,.85)', 'abs serif');
  st.style.transformOrigin = '540px 1170px'; tw(st, ts, .35, {o:[0,1], s:[1.8,1], r:[-14,-8]}, 'back'); cue(ts, 'boom');
  fade(el(sc, S('h_src'), 'top:1660px;font-size:36px;font-weight:700;color:var(--mute)', 'c'), ts + .4);
  up(el(sc, HY(S('h_q')), 'top:250px;font-size:62px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), t1 + .2);
 }},
 dump: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'agy-c4/dump.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.1,1]}, 'out'); cue(T.o(0), 'swipe');
  TOPFADE(sc, 680);
  POP(el(sc, S('d_t'), 'left:390px;top:180px;width:300px;background:#c0392b;color:#fff;font-size:46px', 'pill'), T.o(.05));
  up(el(sc, HY(S('d_a')), 'top:290px;font-size:64px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('내 권리') - .3);
 }},
 verse: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'agy-c4/dusk.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.08]}, 'io');
  TOPFADE(sc, 760);
  REF(sc, S('v_ref'), 170, T.o(.1), 400);
  POP(el(sc, HY(S('v_q')), 'top:270px;font-size:66px;line-height:1.4;font-weight:900;color:var(--navy)', 'c serif'), T.p('분을 내어도') - .3, .45); cue(T.p('분을 내어도') - .3, 'pop');
  const ta = T.p('화를 인정') - .3;
  const b = el(sc, HY(S('v_a')), 'left:140px;top:1480px;width:800px;padding:30px 0;border-radius:30px;background:rgba(255,255,255,.92);font-size:64px;line-height:1.35;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.2)', 'abs serif');
  POP(b, ta, .4); cue(ta, 'pop');
 }},
 way: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  BADGE(sc, S('w_t'), 200, T.o(.05), 440);
  const c1 = el(sc, HY(S('w_1')), 'left:60px;top:330px;width:960px;padding:40px 0;border-radius:30px;background:#fff;font-size:56px;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.12)', 'abs serif');
  POP(c1, T.p('먼저') - .2, .4); cue(T.p('먼저') - .2, 'pop');
  const card = (x, k1, k2, col, t) => { const c = el(sc, `<div style="font-size:46px;line-height:1.3;color:var(--mute);font-weight:800">${S(k1)}</div><div style="margin-top:26px;font-size:84px;font-weight:900;color:${col}">${S(k2)}</div>`, `left:${x}px;top:640px;width:450px;padding:50px 0;border-radius:30px;background:#fff;text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.12);border-top:14px solid ${col}`, 'abs serif'); POP(c, t, .4); cue(t, 'pop'); };
  card(60, 'w_2a', 'w_2a2', 'var(--honey)', T.p('도움이 되면') - .3); card(570, 'w_2b', 'w_2b2', 'var(--navy)', T.p('삼갑니다') - .4);
  const ar = el(sc, '↓', 'left:510px;top:520px;width:60px;font-size:80px;color:var(--mute);text-align:center', 'abs'); fade(ar, T.p('먼저') + .3);
  fade(el(sc, S('w_safe'), 'left:80px;top:1180px;width:920px;font-size:32px;line-height:1.45;font-weight:700;color:#8a5a44;text-align:center', 'abs'), T.p('삼갑니다'));
 }},
 gospel: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'agy-c4/peace.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.08,1]}, 'out');
  TOPFADE(sc, 620);
  POP(el(sc, HY(S('g_a')), 'top:190px;font-size:72px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05), .4);
  const tg = T.p('서로 용서하기를') - .3;
  const band = el(sc, '', `left:0;top:1120px;width:${W}px;height:800px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  const rf = el(sc, S('g_ref'), 'left:340px;top:1180px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'); fade(rf, tg + .1);
  const q1 = QN(sc, 'g_q', 1280, 60, tg + .3);
  const tc = T.p('먼저 값없이') - .3; [rf, q1].forEach(e => OUT(e, tc, .25));
  fade(el(sc, S('g_c'), 'left:290px;top:1180px;width:500px;background:var(--honey);color:#fff;font-size:36px', 'pill'), tc + .2, .3);
  QN(sc, 'g_q2', 1280, 60, tc + .3);
  fade(el(sc, S('g_t'), 'top:1530px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), tc + .7);
 }},
 end: (() => { const e = ENDSC('bee-cm-title06_v3.jpg', 62, -120); const b0 = e.build;
   e.build = (sc, T) => { b0(sc, T); fade(el(sc, S('q_s'), 'top:560px;font-size:32px;line-height:1.4;font-weight:700;color:var(--mute)', 'c'), T.o(1.0)); }; return e; })()
};
const ORDER = ['hook','dump','verse','way','gospel','end'];
