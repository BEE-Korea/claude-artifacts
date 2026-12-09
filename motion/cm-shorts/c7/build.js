/* 7편 장면 — 공통 도구는 cm-shorts/common.js · 새 agy 그림 없음(학습서 9과 표지 탁자의 두 사람 · 10과 표지 반지 낀 손 — 결혼 장면에만) */
const SCENES = {
 hook: { min: 8, tin: 'fade', lead: 1.0, build(sc, T) {
  const pc = PIC(sc, T, 'bee-cm-title09_ko.jpg', 1.1, 1.0, '540px 1500px'); pc.style.top = '600px'; TOPFADE(sc, 900);
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  POP(el(sc, HY(S('h_q')), 'top:290px;font-size:86px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05), .45);
  POP(el(sc, S('h_p'), 'left:290px;top:700px;width:500px;background:var(--honey);color:#fff;font-size:40px', 'pill'), T.p('연구과제') - .3);
 }},
 claim: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'bee-cm-title09_ko.jpg'); f.style.top = '600px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  TOPFADE(sc, 900);
  const c = el(sc, HY(S('c_q')), 'left:60px;top:200px;width:960px;padding:48px 0;border-radius:30px;background:#fff;font-size:52px;line-height:1.45;font-weight:800;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'abs serif');
  POP(c, T.p('그런데') - .3, .45); cue(T.p('그런데') - .3, 'pop');
  fade(el(sc, S('c_src'), 'top:690px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), T.p('그런데') + .3);
 }},
 answer: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'swipe');
  const tq = T.p('하나님이나') - .3;
  QN(sc, 'a_q', 520, 62, tq);
  fade(el(sc, S('a_src'), 'top:900px;font-size:36px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), tq + .5);
  const tb = T.p('결혼은') - .3;
  const b = el(sc, HY(S('a_b')), 'left:110px;top:1200px;width:860px;padding:36px 0;border-radius:30px;background:#fff;font-size:56px;font-weight:900;color:var(--navy);text-align:center', 'abs serif');
  POP(b, tb, .4); cue(tb, 'pop');
 }},
 body: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'bee-cm-title10_ko.jpg'); f.style.top = '560px'; tw(f, T.o(0), T.len - .25, {s:[1.1,1]}, 'out');
  TOPFADE(sc, 900);
  REF(sc, S('b_ref'), 170, T.o(.1), 440);
  POP(el(sc, HY(S('b_q')), 'top:280px;font-size:64px;font-weight:900;color:var(--navy)', 'c serif'), T.p('너희는') - .3, .45); cue(T.p('너희는') - .3, 'pop');
  up(el(sc, HY(S('b_a')), 'top:460px;font-size:60px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('억누르려') - .3);
  fade(el(sc, S('b_src'), 'top:660px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), T.p('안전한') + .2);
 }},
 gospel: { min: 12, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const a = el(sc, HY(S('g_a')), 'top:260px;font-size:76px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); POP(a, T.o(.05), .4);
  const tg = T.p('하나님의 받아들이심') - .3;
  const band = el(sc, '', `left:0;top:640px;width:${W}px;height:1280px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  const q1 = QN(sc, 'g_q1', 780, 64, T.p('오로지') - .3);
  const t2 = T.p('그리스도의 죽음') - .3;
  OUT(q1, t2, .25);
  QN(sc, 'g_q2', 780, 64, t2 + .2);
  fade(el(sc, S('g_t'), 'top:1100px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), t2 + .6);
  const tc = T.p('그 은혜') - .3;
  POP(el(sc, HY(S('g_c')), 'left:140px;top:1340px;width:800px;padding:34px 0;border-radius:30px;background:var(--honey);font-size:58px;font-weight:900;color:#fff;text-align:center', 'abs serif'), tc, .4); cue(tc, 'pop');
 }},
 end: (() => { const e = ENDSC('bee-cm-title09_ko.jpg', 58, -120); const b0 = e.build;
   e.build = (sc, T) => { b0(sc, T); fade(el(sc, S('q_s'), 'top:620px;font-size:28px;line-height:1.4;font-weight:700;color:var(--mute)', 'c'), T.o(1.0)); }; return e; })()
};
const ORDER = ['hook','claim','answer','body','gospel','end'];
