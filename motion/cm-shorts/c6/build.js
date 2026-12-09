/* 6편 장면 — 공통 도구는 cm-shorts/common.js · 새 agy 그림 없음(학습서 10과 표지 손 · 4과 표지 소파의 부부 · 두 극단은 그림 대신 움직이는 선) */
const SCENES = {
 hook: { min: 10, tin: 'fade', lead: 1.0, build(sc, T) {
  const pc = PIC(sc, T, 'bee-cm-title10_ko.jpg', 1.1, 1.0, '540px 1500px'); pc.style.top = '560px'; TOPFADE(sc, 860);
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  const q = el(sc, HY(S('h_q')), 'top:290px;font-size:84px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); POP(q, T.o(.05), .45);
  const t1 = T.p('학습서는') - .3; OUT(q, t1, .25);
  const a = el(sc, HY(S('h_a')), 'left:60px;top:300px;width:960px;padding:44px 0;border-radius:30px;background:#fff;font-size:58px;line-height:1.4;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'abs serif');
  POP(a, T.p('천지') - .4, .45); cue(T.p('천지') - .4, 'pop');
  fade(el(sc, S('h_src'), 'top:600px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), T.p('천지') + .2);
 }},
 scale: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); cue(T.o(0), 'swipe');
  const ln = el(sc, '', 'left:90px;top:640px;width:900px;height:12px;background:var(--navy);border-radius:6px;transform-origin:540px 50%', 'abs'); tw(ln, T.o(0), .5, {o:[0,1], sx:[0,1]}, 'out');
  [90, 978].forEach(x => fade(el(sc, '', `left:${x}px;top:600px;width:12px;height:92px;background:var(--navy);border-radius:6px`, 'abs'), T.o(.3)));
  const lab = (k, x, t) => { const e = el(sc, HY(S(k)), `left:${x}px;top:330px;width:420px;font-size:56px;line-height:1.3;font-weight:900;color:#c0392b;text-align:center`, 'abs serif'); POP(e, t, .4); cue(t, 'pop'); return e; };
  const l = lab('s_l', 40, T.p('세상은') - .1), r = lab('s_r', 620, T.p('불결한') - .3);
  const tn = T.p('둘 다') - .3;
  [l, r].forEach(e => tw(e, tn, .4, {o:[1,.35]}, 'lin'));
  const ar = el(sc, '↓', 'left:465px;top:430px;width:150px;font-size:170px;font-weight:900;color:var(--honey);text-align:center;line-height:1', 'abs'); POP(ar, tn, .4); cue(tn, 'pop');
  fade(el(sc, S('s_no'), 'left:340px;top:740px;width:400px;background:var(--honey);color:#fff;font-size:44px', 'pill'), tn + .2);
  const tg = T.p('모든 사람은') - .3;
  const band = el(sc, '', `left:0;top:1060px;width:${W}px;height:860px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  fade(el(sc, S('s_ref'), 'left:340px;top:1160px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'), tg + .1);
  QN(sc, 's_q', 1300, 60, tg + .3);
 }},
 gift: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'bee-cm-title10_ko.jpg'); f.style.top = '380px'; f.style.transformOrigin = '640px 1100px'; tw(f, T.o(0), T.len - .25, {s:[1.25,1.1]}, 'io');
  TOPFADE(sc, 820);
  POP(el(sc, S('f_p'), 'left:240px;top:180px;width:600px;background:var(--navy);color:#fff;font-size:42px', 'pill'), T.o(.1));
  up(el(sc, HY(S('f_a')), 'top:300px;font-size:76px;font-weight:900;color:var(--navy)', 'c serif'), T.p('놀랍고도') - .3);
  up(el(sc, HY(S('f_b')), 'top:430px;font-size:76px;font-weight:900;color:var(--navy)', 'c serif'), T.p('하나님이 주신') - .3);
  fade(el(sc, S('f_src'), 'top:560px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), T.p('하나님이 주신') + .3);
 }},
 care: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'bee-cm-title04_ko.jpg'); f.style.top = '540px'; tw(f, T.o(0), T.len - .25, {s:[1.1,1]}, 'out'); cue(T.o(0), 'swipe');
  TOPFADE(sc, 820);
  POP(el(sc, S('c_p'), 'left:240px;top:180px;width:600px;background:var(--honey);color:#fff;font-size:42px', 'pill'), T.o(.1));
  up(el(sc, HY(S('c_a')), 'top:300px;font-size:72px;font-weight:900;color:var(--navy)', 'c serif'), T.p('사랑과') - .3);
  up(el(sc, HY(S('c_b')), 'top:420px;font-size:62px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), T.p('무관심') - .3);
  fade(el(sc, S('c_src'), 'top:620px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), T.p('무관심') + .5);
 }},
 gospel: { min: 10, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'bee-cm-title10_ko.jpg'); f.style.top = '300px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.08]}, 'io');
  TOPFADE(sc, 700);
  up(el(sc, HY(S('g_a')), 'top:230px;font-size:62px;font-weight:900;color:var(--navy)', 'c serif'), T.p('왜곡') - .4);
  const tg = T.p('그리스도께서는') - .3;
  const band = el(sc, '', `left:0;top:820px;width:${W}px;height:1100px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  fade(el(sc, S('g_ref'), 'left:320px;top:920px;width:440px;background:var(--honey);color:#fff;font-size:38px', 'pill'), tg + .1);
  QN(sc, 'g_q', 1050, 54, tg + .3);
  const tc = T.p('후회와') - .3;
  QN(sc, 'g_c', 1460, 64, tc);
 }},
 end: (() => { const e = ENDSC('bee-cm-title10_ko.jpg', 56, -300); const b0 = e.build;
   e.build = (sc, T) => { b0(sc, T); fade(el(sc, S('q_s'), 'top:600px;font-size:32px;line-height:1.4;font-weight:700;color:var(--mute)', 'c'), T.o(1.0)); }; return e; })()
};
const ORDER = ['hook','scale','gift','care','gospel','end'];
