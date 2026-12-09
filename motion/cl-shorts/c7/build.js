const CROSS = (svg, x, y, h, col = 'var(--navy)') => { const w = h * .62, sw = Math.max(6, h * .14);
  return [PATH(svg, `M${x} ${y} L${x} ${y - h}`, sw, col), PATH(svg, `M${x - w / 2} ${y - h * .7} L${x + w / 2} ${y - h * .7}`, sw, col)]; };
const SCENES = {
 hook: { min: 4, tin: 'fade', lead: 1.0, build(sc, T) {
  PIC(sc, T, 'c7-kneel.jpg'); TOPFADE(sc, 760);
  BADGE(sc, S('h_t'), 150, T.o(0), 460);
  POP(el(sc, S('h_a'), 'top:250px;font-size:66px;font-weight:900;color:var(--navy)', 'c serif'), T.p('또 같은') - .3, .45);
  up(el(sc, S('h_b'), 'top:350px;font-size:50px;font-weight:900;color:var(--mute)', 'c serif'), T.p('다시는') - .2);
  POP(el(sc, HY(S('h_c')), 'top:450px;font-size:82px;line-height:1.2;font-weight:900;color:var(--navy)', 'c serif'), T.p('이런 나도') - .3, .45);
  cue(T.o(T.len - XF), 'break');
 }},
 lie: { min: 9, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)'); cue(T.o(0), 'whoosh');  // 그림은 글 아래 띠로 — 서 있는 두 사람이 머리까지 보이게(12/9)
  const bd = el(sc, `<img src="${IMG}cover-039.jpg" alt="" style="width:100%;display:block;margin-top:-420px">`, `left:0;top:990px;width:${W}px;height:${H - 990}px;overflow:hidden`, 'abs');
  bd.firstChild.style.transformOrigin = '540px 900px'; tw(bd.firstChild, T.o(0), T.len - .25, {s:[1.0, 1.08]}, 'io'); fade(bd, T.o(0), .5);
  el(sc, '', `left:0;top:990px;width:${W}px;height:120px;background:linear-gradient(var(--cream),rgba(0,0,0,0))`, 'abs');
  QC(sc, 'l_q1', 160, 46, T.p('사탄은') - .3);
  QC(sc, 'l_q2', 420, 46, T.p('유혹할 뿐') - .3);
  fade(el(sc, S('l_src'), 'top:660px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), T.p('유혹할 뿐') + .4);
  const tr = T.p('고린도후서') - .3;
  REF(sc, S('l_ref'), 780, tr, 380);
  const v = el(sc, UL(S('l_v')), 'top:870px;font-size:50px;font-weight:900;color:var(--navy)', 'c serif'); fade(v, tr + .1, .4);
  wipe(v.querySelector('[data-ul]'), T.p('사탄에게 속지') - .1, .5);
 }},
 back: { min: 9, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  fade(el(sc, S('b_t'), 'left:240px;top:200px;width:600px;background:rgba(255,255,255,.14);color:#fff;font-size:38px', 'pill'), T.o(0), .2);
  const lie = el(sc, `<span style="position:relative">${S('b_lie')}<i class="strike"></i></span>`, 'top:300px;font-size:64px;font-weight:900;color:rgba(255,255,255,.55)', 'c serif');
  up(lie, T.p('자격이') - .4); tw(lie.querySelector('.strike'), T.p('그러나 우리가') - .2, .4, {o:[0,1], sx:[0,1]}, 'io'); cue(T.p('그러나 우리가') - .2, 'swipe');
  QN(sc, 'b_q1', 500, 54, T.p('그러나 우리가') - .1);
  fade(el(sc, '', 'left:240px;top:800px;width:600px;height:4px;background:rgba(255,255,255,.25)', 'abs'), T.p('십자가에서 주신') - .4);
  QN(sc, 'b_q2', 870, 54, T.p('십자가에서 주신') - .3);
  fade(el(sc, S('b_src'), 'top:1140px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), T.p('십자가에서 주신') + .5);
 }},
 armor: { min: 11, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  QC(sc, 'a_q', 180, 46, T.o(.05));
  const tr = T.p('하나님의 전신') - .4;
  REF(sc, S('a_ref'), 470, tr, 360);
  const v = el(sc, UL(S('a_v')), 'top:560px;font-size:50px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, tr + .1, .4);
  wipe(v.querySelector('[data-ul]'), tr + .5, .5);
  ['a_1','a_2','a_3','a_4','a_5','a_6'].forEach((k, i) => { const r = Math.floor(i / 2), c = i % 2, t = tr + .7 + i * .18;
    const e = el(sc, S(k), `left:${130 + c * 430}px;top:${820 + r * 130}px;width:390px;background:${k === 'a_2' ? 'var(--honey)' : 'var(--navy)'};color:#fff;font-size:42px;padding:18px 0`, 'pill'); POP(e, t, .3); cue(t, 'pop'); });
 }},
 graph: { min: 8, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  const svg = SVG(sc);
  POP(el(sc, S('g_t'), 'top:200px;font-size:64px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05), .45);
  SHOW(PATH(svg, 'M90 1500 L1010 1500', 6, '#c8bfb4'), 0); CROSS(svg, 150, 1500, 150).forEach(p => SHOW(p, 0));
  fade(el(sc, S('g_x'), 'left:60px;top:1530px;width:180px;font-size:34px;font-weight:700;color:var(--navy);text-align:center', 'abs'), T.o(.1));
  const t1 = T.p('오르내리며') - .4;
  const a = PATH(svg, 'M150 1500 C240 1440 300 1380 380 1300 C440 1240 480 1200 540 1170', 9, 'var(--honey)'); DRAW(a, t1, 1.0);
  const fall = PATH(svg, 'M540 1170 C580 1200 600 1260 630 1300', 9, '#b9b0a4'); const tf = T.p('오르내리며') + .8; DRAW(fall, tf, .5);
  const fl = el(sc, S('g_fall'), 'left:560px;top:1330px;width:200px;background:#e3ddd4;color:var(--mute);font-size:34px;padding:10px 0', 'pill'); POP(fl, tf + .3); cue(tf + .3, 'pop');
  const tu = T.p('다시 일어서면') - .3;
  const b = PATH(svg, 'M630 1300 C680 1220 760 1100 840 980 C880 900 920 840 950 790', 9, 'var(--honey)'); DRAW(b, tu, 1.2);
  const ul = el(sc, S('g_up'), 'left:790px;top:1170px;width:250px;background:var(--honey);color:#fff;font-size:36px;padding:12px 0', 'pill'); POP(ul, tu + .5); cue(tu + .5, 'pop');
  const goal = el(sc, S('g_goal'), 'left:560px;top:630px;width:460px;padding:26px 0;border-radius:28px;background:var(--navy);color:#fff;font-size:44px;font-weight:900;text-align:center', 'abs serif');
  POP(goal, T.p('그리스도의 형상') - .2, .45); cue(T.p('그리스도의 형상') - .2, 'boom');
  const gn = el(sc, S('g_n'), 'left:330px;top:1600px;width:420px;background:var(--navy);color:#fff;font-size:38px;padding:14px 0', 'pill'); POP(gn, T.p('은혜를') - .2); cue(T.p('은혜를') - .2, 'pop');
 }},
 end: { min: 9, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  REF(sc, S('f_ref'), 150, T.o(0), 400);
  const v = el(sc, UL(S('f_v')), 'top:240px;font-size:52px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, T.o(.1), .4);
  wipe(v.querySelector('[data-ul]'), T.p('선한 싸움') - .1, .5);
  POP(el(sc, HY(S('f_q')), 'top:500px;font-size:56px;line-height:1.3', 'c h1'), T.p('넘어졌던') - .3);
  const tb = T.p('넘어졌던') + 1.0;  // 그림은 질문 바로 뒤 — 끝 글은 다음 join 장면으로(12/9 관리자 「소개가 끝났다 · 세미나에서 함께」)
  const ph = el(sc, `<img src="${IMG}cover-038.jpg" alt="" style="width:100%;display:block;margin-top:-420px">`, `left:0;top:720px;width:${W}px;height:${H - 720}px;overflow:hidden;opacity:0`, 'abs');
  tw(ph, tb, .6, {o:[0,1], y:[80,0]}, 'out'); tw(ph.firstChild, tb, T.len - (tb - T.o(0)) - .3, {s:[1.06,1]}, 'out');
 }},
 join: { min: 8, tin: 'dip', build(sc, T) {  // 시리즈 마무리: 1편 표지(여행의 시작)로 돌아가 세미나 초대
  BG(sc, 'var(--navy)'); cue(T.o(0), 'whoosh');
  const ph = el(sc, `<img src="${IMG}cover-001.jpg" alt="" style="width:100%;display:block;margin-top:-620px">`, `left:0;top:0;width:${W}px;height:900px;overflow:hidden`, 'abs');
  tw(ph.firstChild, T.o(0), T.len - .3, {s:[1.0,1.08]}, 'io'); fade(ph, T.o(0), .5);
  el(sc, '', `left:0;top:640px;width:${W}px;height:262px;background:linear-gradient(rgba(30,58,95,0),var(--navy))`, 'abs');
  fade(el(sc, S('j_t'), 'left:265px;top:760px;width:550px;background:rgba(255,255,255,.16);color:#fff;font-size:36px', 'pill'), T.o(.2), .3);
  POP(el(sc, HON(S('j_a')), 'top:860px;font-size:62px;line-height:1.35;font-weight:900;color:#fff', 'c serif'), T.p('일곱 편') - .3, .45);
  [['j_1','공부하고'],['j_2','나누며'],['j_3','자라 가요']].forEach(([k, w], i) => { const t = T.p(w) - .5;
    const e = el(sc, S(k), `left:${60 + i * 330}px;top:1110px;width:300px;background:${i === 2 ? 'var(--honey)' : 'rgba(255,255,255,.14)'};color:#fff;font-size:40px;padding:16px 0`, 'pill'); POP(e, t, .35); cue(t, 'pop'); });
  const te = T.p('그리스도인의 삶') - .4;
  fade(el(sc, '', 'left:240px;top:1270px;width:600px;height:4px;background:rgba(255,255,255,.25)', 'abs'), te);
  up(el(sc, S('e_a'), 'top:1330px;font-size:66px;font-weight:900;color:#fff', 'c serif'), te + .1);
  up(el(sc, S('e_b'), 'top:1425px;font-size:46px;font-weight:900;color:var(--honey2)', 'c serif'), te + .2);
  up(el(sc, S('e_c'), 'top:1540px;font-size:38px;color:#fff;font-weight:700', 'c'), te + .5);
  fade(el(sc, S('e_url'), 'top:1630px;font-size:44px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), te + .7);
 }}
};
const ORDER = ['hook','lie','back','armor','graph','end','join'];
