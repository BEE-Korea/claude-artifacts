const IMG = n => `<img src="gal-shorts/img/${n}.png" alt="" style="width:100%;display:block;mix-blend-mode:multiply">`;
const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const WH = 'color:#fff';
const bigQ = (sc, T, n, txt, col, sub) => {           // 질문 한 장 — 번호 · 큰 글 · (작은 글)
  const num = el(sc, n, `top:720px;font-size:56px;font-weight:900;letter-spacing:4px;${col}`, 'c'); fade(num, T.o(0), .2);
  const q = el(sc, txt, `top:830px;font-size:128px;line-height:1.15;font-weight:900;letter-spacing:-3px;${col}`, 'c');
  tw(q, T.o(0), .35, {o:[0,1], s:[1.25,1]}, 'out');
  if (sub) fade(el(sc, sub, `top:1250px;font-size:42px;font-weight:500;${col};opacity:.8`, 'c'), T.o(.4));
};
const SCENES = {
 hook: { min: 3.6, tin: 'fade', build(sc, T) {
  const mark = el(sc, '?', 'left:0;right:0;top:300px;font-size:1150px;line-height:1;font-weight:900;color:var(--honey);opacity:0', 'c serif');
  tw(mark, T.o(0), 1.0, {o:[0,.12], s:[1.4,1]}, 'out'); cue(T.o(0), 'boom');
  chars(el(sc, S('h_a'), 'top:620px;font-size:64px', 'c h1'), T.o(.05), .03);
  const b = el(sc, S('h_b'), 'top:760px;font-size:130px', 'c h1'); tw(b, T.o(.7), .3, {o:[0,1], s:[1.3,1]}, 'out');
  const c = el(sc, S('h_c'), 'top:920px;font-size:130px', 'c h1'); tw(c, T.o(1.1), .35, {o:[0,1], s:[1.3,1]}, 'out'); cue(T.o(1.1), 'pop');
 }},
 qa: { min: 1.6, tin: 'cut', build(sc, T) { BG(sc, 'var(--navy)'); bigQ(sc, T, S('qa_n'), S('qa'), WH); }},
 qb: { min: 1.6, tin: 'cut', build(sc, T) { BG(sc, 'var(--honey)'); bigQ(sc, T, S('qb_n'), S('qb').replace('<em>','<em style="color:var(--navy)">'), WH); }},
 qc: { min: 1.8, tin: 'cut', build(sc, T) { bigQ(sc, T, S('qc_n'), S('qc'), 'color:var(--navy)', S('qc_s')); }},
 ago: { min: 3, tin: 'cut', build(sc, T) {
  const pic = el(sc, IMG('scroll'), 'left:90px;top:230px;width:900px;opacity:0', 'abs'); tw(pic, T.o(0), 3, {o:[0,1], s:[1.12,1]}, 'out');
  const a = el(sc, S('ag_a'), 'top:1060px;font-size:120px;font-weight:900;color:var(--honey);letter-spacing:-2px', 'c'); tw(a, T.o(.1), .35, {o:[0,1], s:[1.3,1]}, 'out');
  up(el(sc, S('ag_b'), 'top:1230px;font-size:72px;line-height:1.25', 'c h1'), T.o(.6), .4);
 }},
 an: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); const q = STR[LANG].q.an;
  fade(el(sc, S('an_ref'), 'left:340px;top:600px;width:400px;background:rgba(255,255,255,.12);color:var(--honey2)', 'pill'), T.o(0), .2);
  const a = el(sc, `<span style="position:relative;display:inline-block">${S('an_a')}<span class="strike"></span></span>`, 'top:780px;font-size:96px;font-weight:900;color:rgba(255,255,255,.9)', 'c');
  up(a, T.p(q[0]) - .3, .35); wipe(a.querySelector('.strike'), T.p(q[0]) + .9, .35); tw(a, T.p(q[0]) + .9, .35, {o:[1,.4]});
  const b = el(sc, S('an_b'), 'top:980px;font-size:124px;line-height:1.15;font-weight:900;color:#fff', 'c');
  tw(b, T.p(q[1]) - .2, .4, {o:[0,1], s:[1.3,1]}, 'out'); cue(T.p(q[1]) - .2, 'pop');
  fade(el(sc, S('an_c'), 'top:1310px;font-size:60px;font-weight:700;color:var(--honey2)', 'c'), T.p(q[1]) + .5);
 }},
 lu: { min: 2.6, tin: 'cut', build(sc, T) {
  const a = el(sc, S('lu_a'), 'top:560px;font-size:150px;font-weight:900;color:var(--honey);letter-spacing:-3px', 'c'); tw(a, T.o(0), .35, {o:[0,1], s:[1.3,1]}, 'out');
  up(el(sc, S('lu_b'), 'top:780px;font-size:84px;line-height:1.25', 'c h1'), T.o(.35), .4);
  fade(el(sc, S('lu_c'), 'top:1060px;font-size:40px;color:var(--mute);font-weight:500', 'c serif'), T.p(STR[LANG].q.lu[0]));
 }},
 twist: { min: 2.4, tin: 'cut', build(sc, T) {
  const pic = el(sc, IMG('hands'), 'left:190px;top:260px;width:700px;opacity:0', 'abs'); tw(pic, T.o(0), 2.5, {o:[0,1], s:[1.08,1]}, 'out');
  fade(el(sc, S('tw_a'), 'top:880px;font-size:64px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  const b = el(sc, S('tw_b'), 'top:980px;font-size:120px;line-height:1.15', 'c h1'); tw(b, T.o(.3), .35, {o:[0,1], s:[1.3,1]}, 'out'); cue(T.o(.3), 'pop');
 }},
 cr: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); const q = STR[LANG].q.cr;
  const a = el(sc, S('cr_a'), 'top:520px;font-size:76px;line-height:1.35;font-weight:900;color:rgba(255,255,255,.75)', 'c serif');
  chars(a, T.p(q[0]) - .2, .045); cue(T.p(q[0]) - .2, 'type');
  const b = el(sc, S('cr_b'), 'top:820px;font-size:86px;line-height:1.3;font-weight:900;color:#fff', 'c serif');
  chars(b, T.p(q[1]) - .2, .05);
  fade(el(sc, S('cr_ref'), 'top:1100px;font-size:40px;color:var(--honey2);font-weight:700', 'c'), T.p(q[1]) + .6);
 }},
 op: { min: 4, tin: 'cut', build(sc, T) {
  fade(el(sc, S('op_a'), 'top:330px;font-size:60px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  const b = el(sc, S('op_b'), 'top:430px;font-size:120px;line-height:1.15', 'c h1'); tw(b, T.o(.25), .35, {o:[0,1], s:[1.3,1]}, 'out');
  const t5 = T.p(STR[LANG].q.op[0]) - 1.2;
  pop(el(sc, S('op_h'), 'top:820px;font-size:76px;font-weight:900;color:var(--honey)', 'c serif'), t5, .5);
  S('op_chips').forEach((w, i) => {
    const c = el(sc, w, `left:${110 + (i % 3) * 290}px;top:${980 + Math.floor(i / 3) * 120}px;width:270px;background:#fff;border:3px solid var(--line);color:var(--navy)`, 'pill');
    tw(c, t5 + .4 + i * .06, .3, {o:[0,1], y:[30,0], bl:[10,10]}); });
  cue(t5 + .4, 'sparkle');
  fade(el(sc, S('op_ref'), 'top:1360px;font-size:40px;color:var(--honey);font-weight:700', 'c'), t5 + 1.2);
 }},
 end: { min: 6, tin: 'none', build(sc, T) {
  const circ = el(sc, '', `left:${W/2-100}px;top:${H/2-100}px;width:200px;height:200px;border-radius:50%;background:var(--navy)`, 'abs');
  tw(circ, T.o(0), .7, {s:[0, 23]}, 'io'); cue(T.o(0), 'boom');
  const a = el(sc, S('e_a'), 'top:420px;font-size:136px;font-weight:900;color:#fff;letter-spacing:4px', 'c serif');
  const b = el(sc, S('e_b'), 'top:620px;font-size:60px;color:var(--honey2);font-weight:700;letter-spacing:6px', 'c');
  chars(a, T.o(.3), .08); up(b, T.o(.9));
  const q = STR[LANG].q.end;
  up(el(sc, `<span class="num" style="margin-right:18px">1</span>${S('e_s1')}`, 'left:230px;top:840px;font-size:46px;color:#fff;font-weight:700', 'abs'), T.p(q[0]) - .2);
  up(el(sc, `<span class="num" style="margin-right:18px">2</span>${S('e_s2')}`, 'left:230px;top:950px;font-size:46px;color:#fff;font-weight:700', 'abs'), T.p(q[1]) - .2);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-230}px;top:1120px;width:460px`, 'abs'), T.p(q[1]) + .5, .6);
  fade(el(sc, S('e_url'), 'top:1290px;font-size:44px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), T.p(q[1]) + 1.0);
 }}
};
const ORDER = ['hook','qa','qb','qc','ago','an','lu','twist','cr','op','end'];
