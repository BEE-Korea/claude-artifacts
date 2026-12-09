const SCENES = {
 hook: { min: 4, tin: 'fade', lead: 1.0, build(sc, T) {
  PIC(sc, T, 'c5-rain.jpg'); TOPFADE(sc, 820);
  BADGE(sc, S('h_t'), 150, T.o(0), 460);
  up(el(sc, S('h_a'), 'top:250px;font-size:58px;font-weight:900;color:var(--mute)', 'c serif'), T.p('이유를') - .2);
  POP(el(sc, S('h_b'), 'top:340px;font-size:70px;font-weight:900;color:var(--navy)', 'c serif'), T.p('계속됩니다') - .3, .45);
  POP(el(sc, HY(S('h_c')), 'top:450px;font-size:64px;line-height:1.25;font-weight:900;color:var(--navy)', 'c serif'), T.p('내가 뭘') - .3, .45);
  cue(T.o(T.len - XF), 'break');
 }},
 love: { min: 8, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  fade(el(sc, S('l_t'), 'left:340px;top:300px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'), T.o(0), .2);
  QN(sc, 'l_q1', 430, 56, T.p('하나님의 지혜롭고') - .3);
  fade(el(sc, '', 'left:240px;top:850px;width:600px;height:4px;background:rgba(255,255,255,.25)', 'abs'), T.p('고난 가운데서도') - .4);
  QN(sc, 'l_q2', 920, 56, T.p('고난 가운데서도') - .3);
  fade(el(sc, S('l_src'), 'top:1110px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), T.p('고난 가운데서도') + .5);
 }},
 why: { min: 8, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  POP(el(sc, HY(S('w_q')), 'top:250px;font-size:80px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05), .45);
  QC(sc, 'w_1', 450, 50, T.p('하나님이 언제나') - .3);
  const tn = T.p('고난이 늘') - .3;
  const n = el(sc, S('w_n'), 'left:190px;top:820px;width:700px;background:#fff;color:var(--navy);font-size:46px;padding:18px 0;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'pill'); POP(n, tn); cue(tn, 'pop');
  QC(sc, 'w_2', 980, 50, T.p('지나치게') - .3);
  fade(el(sc, S('w_src'), 'top:1160px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), T.p('지나치게') + .4);
 }},
 choice: { min: 9, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  QC(sc, 'c_q', 170, 52, T.o(.05));
  const svg = SVG(sc), tf = T.p('성장할') - .3;
  const base = PATH(svg, 'M120 820 L440 820', 10, 'var(--navy)'); DRAW(base, T.o(.2), .5);
  const upP = PATH(svg, 'M440 820 C 560 820, 640 640, 940 600', 10, 'var(--honey)'); DRAW(upP, tf, .7);
  const dnP = PATH(svg, 'M440 820 C 560 820, 640 960, 940 1010', 10, '#b9b0a4'); DRAW(dnP, T.p('침체하거나') - .3, .7);
  const me = el(sc, S('c_me'), 'left:110px;top:860px;width:200px;background:var(--navy);color:#fff;font-size:40px;padding:14px 0', 'pill'); fade(me, T.o(.3));
  const u = el(sc, S('c_up'), 'left:760px;top:500px;width:200px;background:var(--honey);color:#fff;font-size:44px;padding:14px 0', 'pill'); POP(u, tf + .5); cue(tf + .5, 'pop');
  const d = el(sc, S('c_dn'), 'left:700px;top:1040px;width:280px;background:#e3ddd4;color:var(--mute);font-size:40px;padding:14px 0', 'pill'); up(d, T.p('퇴보할') - .2);
  const tr = T.p('하지만') - .3;
  REF(sc, S('c_ref'), 1230, tr, 340);
  const v = el(sc, UL(S('c_v')), 'top:1320px;font-size:44px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, tr + .1, .4);
  wipe(v.querySelector('[data-ul]'), T.p('모든 것이') - .1, .6);
 }},
 gold: { min: 7, tin: 'dip', build(sc, T) {
  PIC(sc, T, 'c5-gold.jpg', 1.0, 1.12, '540px 1300px'); TOPFADE(sc, 960);
  REF(sc, S('g_ref'), 150, T.o(0), 400);
  const v = el(sc, UL(S('g_v')), 'top:250px;font-size:48px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, T.o(.1), .4);
  wipe(v.querySelector('[data-ul]'), T.p('금보다') - .1, .5);
  const n = el(sc, HON(S('g_n')), 'left:110px;top:1660px;width:860px;background:var(--navy);color:#fff;font-size:40px;padding:20px 0', 'pill'); POP(n, T.p('칭찬과') + .3); cue(T.p('칭찬과') + .3, 'boom');
 }},
 end: ENDSC('cover-028.jpg', 64, -880)
};
const ORDER = ['hook','love','why','choice','gold','end'];
