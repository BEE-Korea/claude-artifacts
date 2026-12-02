const IMG = n => `<img src="gal-shorts/img/${n}.png" alt="" style="width:100%;display:block;mix-blend-mode:multiply">`;
const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t) => tw(e, t, .35, {o:[0,1], s:[1.3,1]}, 'out');
const VERSE = (sc, T, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .04); cue(t0, 'type'); return v; };
const SCENES = {
 hook: { min: 3.6, tin: 'fade', build(sc, T) {
  const mark = el(sc, '?', 'left:0;right:0;top:300px;font-size:1150px;line-height:1;font-weight:900;color:var(--honey);opacity:0', 'c serif');
  tw(mark, T.o(0), 1.0, {o:[0,.12], s:[1.4,1]}, 'out'); cue(T.o(0), 'boom');
  chars(el(sc, S('h_a'), 'top:640px;font-size:66px', 'c h1'), T.o(.05), .03);
  POP(el(sc, S('h_b'), 'top:770px;font-size:130px', 'c h1'), T.o(.7));
  POP(el(sc, S('h_c'), 'top:930px;font-size:130px', 'c h1'), T.o(1.2)); cue(T.o(1.2), 'pop');
 }},
 mistake: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); const t1 = T.p(STR[LANG].q.mi[0]) - .2;
  fade(el(sc, S('mi_a'), 'top:560px;font-size:64px;color:rgba(255,255,255,.7);font-weight:700', 'c'), T.o(0), .2);
  const b = el(sc, S('mi_b'), 'top:650px;font-size:110px;font-weight:900;color:#fff', 'c'); POP(b, T.o(.2));
  tw(b, t1, .3, {o:[1,.35]});
  POP(el(sc, S('mi_c'), 'top:860px;font-size:110px;line-height:1.2;font-weight:900;color:var(--honey2)', 'c serif'), t1); cue(t1, 'boom');
  fade(el(sc, S('mi_ref'), 'top:1150px;font-size:42px;color:#fff;font-weight:700', 'c'), t1 + .5);
 }},
 sign: { min: 4, tin: 'cut', build(sc, T) {
  const q = STR[LANG].q.sg;
  fade(el(sc, S('sg_t'), 'left:70px;top:200px', 'chip'), T.o(0), .2);
  const sg = el(sc, `<div style="width:360px;height:360px;border-radius:50%;border:46px solid #d9452b;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:900 150px/1 'Noto Sans KR';color:#222">${S('sg_n')}</div>`,
    'left:360px;top:540px;width:360px;height:360px', 'abs');
  tw(sg, T.o(.1), .5, {o:[0,1], s:[.4,1], r:[-12,0]}, 'back'); cue(T.o(.1), 'pop');
  const svg = svgLine(sc); const pole = line(svg, 540, 900, 540, 1040, 18, '#8a8178'); drawLine(pole, T.o(.3), .3);
  up(el(sc, `<span class="num" style="margin-right:20px">1</span>${S('sg_1')}`, 'left:150px;top:1100px;font-size:56px;font-weight:700;color:var(--navy)', 'abs'), T.p(q[0]) - .2);
  up(el(sc, `<span class="num" style="margin-right:20px">2</span>${S('sg_2')}`, 'left:150px;top:1220px;font-size:56px;font-weight:700;color:var(--navy)', 'abs'), T.p(q[1]) - .2);
 }},
 sin: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--honey)');
  fade(el(sc, S('sn_a'), 'top:600px;font-size:64px;color:#fff;font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('sn_b'), 'top:700px;font-size:104px;font-weight:900;color:var(--navy)', 'c'), T.o(.2)); cue(T.o(.2), 'pop');
  POP(el(sc, S('sn_c'), 'top:840px;font-size:104px;font-weight:900;color:var(--navy)', 'c'), T.o(.6));
  up(el(sc, S('sn_d'), 'top:1030px;font-size:60px;font-weight:700;color:#fff', 'c'), T.p(STR[LANG].q.sn[0]) - .3);
  fade(el(sc, S('sn_ref'), 'top:1150px;font-size:40px;color:var(--navy);font-weight:700', 'c'), T.p(STR[LANG].q.sn[0]) + .4);
 }},
 tutor: { min: 4.4, tin: 'cut', build(sc, T) {
  const q = STR[LANG].q.tu;
  fade(el(sc, S('tu_chip'), 'left:70px;top:200px', 'chip'), T.o(0), .2);
  const pic = el(sc, IMG('tutor'), 'left:280px;top:300px;width:520px;opacity:0', 'abs'); tw(pic, T.o(.1), 2.5, {o:[0,1], s:[1.1,1]}, 'out');
  up(el(sc, S('tu_a'), 'top:1100px;font-size:64px;color:var(--mute);font-weight:700', 'c'), T.p(q[0]) - .2);
  POP(el(sc, S('tu_b'), 'top:1200px;font-size:84px', 'c h1'), T.p(q[1]) - .6); cue(T.p(q[1]) - .6, 'pop');
 }},
 verse: { min: 4.5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  VERSE(sc, T, S('vs_v'), 640, 86, '#fff', T.o(.1));
  fade(el(sc, S('vs_ref'), 'top:1080px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(2.2));
 }},
 after: { min: 4.5, tin: 'cut', build(sc, T) {
  fade(el(sc, S('af_a'), 'top:500px;font-size:64px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  VERSE(sc, T, S('af_v'), 680, 80, 'var(--navy)', T.p(STR[LANG].q.af[0]) - .2);
  fade(el(sc, S('af_ref'), 'top:1050px;font-size:42px;color:var(--honey);font-weight:700', 'c'), T.p(STR[LANG].q.af[0]) + 1.6);
 }},
 open: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('op_a'), 'top:560px;font-size:60px;color:rgba(255,255,255,.7);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('op_b'), 'top:670px;font-size:120px;line-height:1.2;font-weight:900;color:#fff', 'c'), T.o(.3)); cue(T.o(.3), 'pop');
  POP(el(sc, S('op_c') + ' →', 'left:290px;top:1060px;width:500px;background:var(--honey);color:#fff;font-size:48px', 'pill'), T.p(STR[LANG].q.op[0]) - .2);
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
const ORDER = ['hook','mistake','sign','sin','tutor','verse','after','open','end'];
