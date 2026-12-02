const IMG = n => `<img src="gal-shorts/img/${n}.png" alt="" style="width:100%;display:block;${n === 'stars' ? 'border-radius:28px' : 'mix-blend-mode:multiply'}">`;  // 별 그림은 바탕이 꽉 찬 남색
const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t) => tw(e, t, .35, {o:[0,1], s:[1.3,1]}, 'out');
const SCENES = {
 hook: { min: 3.4, tin: 'fade', build(sc, T) {
  const mark = el(sc, '?', 'left:0;right:0;top:300px;font-size:1150px;line-height:1;font-weight:900;color:var(--honey);opacity:0', 'c serif');
  tw(mark, T.o(0), 1.0, {o:[0,.12], s:[1.4,1]}, 'out'); cue(T.o(0), 'boom');
  chars(el(sc, S('h_a'), 'top:640px;font-size:76px', 'c h1'), T.o(.05), .03);
  POP(el(sc, S('h_b'), 'top:770px;font-size:110px', 'c h1'), T.o(.6));
  POP(el(sc, S('h_c'), 'top:920px;font-size:120px', 'c h1'), T.o(1.1)); cue(T.o(1.1), 'pop');
 }},
 instinct: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('in_n'), 'top:640px;font-size:48px;color:var(--honey2);font-weight:700;letter-spacing:4px', 'c'), T.o(0), .2);
  POP(el(sc, S('in_a'), 'top:740px;font-size:110px;font-weight:900;color:#fff', 'c'), T.o(.1));
  POP(el(sc, S('in_b'), 'top:880px;font-size:110px;font-weight:900;color:#fff', 'c'), T.o(.7)); cue(T.o(.7), 'pop');
  const c = el(sc, S('in_c'), 'top:1100px;font-size:64px;font-weight:700;color:var(--honey2)', 'c'); POP(c, T.o(1.6));
 }},
 galatia: { min: 3.4, tin: 'cut', build(sc, T) {
  fade(el(sc, S('ga_a'), 'top:560px;font-size:56px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('ga_b'), 'top:650px;font-size:96px', 'c h1'), T.o(.2));
  const q = el(sc, S('ga_c'), 'top:860px;font-size:88px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif');
  chars(q, T.o(.8), .04); cue(T.o(.8), 'type');
 }},
 line: { min: 4, tin: 'cut', build(sc, T) {
  const q = STR[LANG].q.tl;
  up(el(sc, S('tl_t'), 'top:330px;font-size:72px', 'c h1'), T.o(0), .35);
  const pic = el(sc, IMG('stars'), 'left:90px;top:470px;width:420px;opacity:0', 'abs');
  const tab = el(sc, IMG('tablets'), 'left:570px;top:470px;width:420px;opacity:0', 'abs');
  const ta = T.p(q[0]) - .2, tb = Math.max(ta + .8, T.p(q[1]) - .4);
  tw(pic, ta, .5, {o:[0,1], s:[.85,1]}, 'back'); cue(ta, 'pop');
  const A = el(sc, `<div style="font-size:60px;font-weight:900;color:var(--navy)">${S('tl_a')}</div><div style="font-size:40px;color:var(--honey);font-weight:700">${S('tl_a2')}</div>`, 'left:90px;top:1130px;width:420px;text-align:center', 'abs');
  up(A, ta + .2);
  const svg = svgLine(sc); const L = line(svg, 300, 1300, 780, 1300, 8, 'var(--honey)'); drawLine(L, tb, .8);
  const y = el(sc, S('tl_y'), 'top:1330px;font-size:84px;font-weight:900;color:var(--honey)', 'c'); POP(y, tb + .5); cue(tb + .5, 'rise');
  tw(tab, tb + .6, .5, {o:[0,1], s:[.85,1]}, 'back');
  const B = el(sc, `<div style="font-size:60px;font-weight:900;color:var(--navy)">${S('tl_b')}</div><div style="font-size:40px;color:var(--mute);font-weight:700">${S('tl_b2')}</div>`, 'left:570px;top:1130px;width:420px;text-align:center', 'abs');
  up(B, tb + .8);
 }},
 abraham: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); const q = STR[LANG].q.ab;
  const pic = el(sc, IMG('stars'), 'left:330px;top:200px;width:420px;opacity:0', 'abs'); tw(pic, T.o(0), 1.2, {o:[0,1], s:[1.08,1]}, 'out');
  const v = el(sc, S('ab_v'), 'top:800px;font-size:84px;line-height:1.3;font-weight:900;color:#fff', 'c serif');
  chars(v, T.o(.1), .045); cue(T.o(.1), 'type');
  fade(el(sc, S('ab_ref'), 'top:1330px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.p(q[1]));
 }},
 point: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--honey)');
  fade(el(sc, S('pt_a'), 'top:620px;font-size:64px;color:#fff;font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('pt_b'), 'top:720px;font-size:140px;font-weight:900;color:var(--navy);letter-spacing:-3px', 'c'), T.o(.25)); cue(T.o(.25), 'pop');
  POP(el(sc, S('pt_c').replace('<em>','<em style="color:#fff">'), 'top:920px;font-size:96px;font-weight:900;color:var(--navy)', 'c'), T.o(1.0));
  fade(el(sc, S('pt_ref'), 'top:1110px;font-size:40px;color:#fff;font-weight:700', 'c'), T.o(1.6));
 }},
 children: { min: 3.6, tin: 'cut', build(sc, T) {
  const v = el(sc, S('ch_v'), 'top:600px;font-size:82px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif');
  chars(v, T.o(.1), .045); cue(T.o(.1), 'type');
  fade(el(sc, S('ch_ref'), 'top:860px;font-size:40px;color:var(--honey);font-weight:700', 'c'), T.o(1.2));
  const c = el(sc, S('ch_c'), 'left:290px;top:1000px;width:500px;background:var(--navy);color:#fff;font-size:52px', 'pill');
  POP(c, T.p(STR[LANG].q.ch[0]) - .2); cue(T.p(STR[LANG].q.ch[0]) - .2, 'sparkle');
 }},
 open: { min: 3.6, tin: 'cut', build(sc, T) {
  fade(el(sc, S('op_a'), 'top:600px;font-size:64px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('op_b'), 'top:700px;font-size:130px;line-height:1.15', 'c h1'), T.o(.25)); cue(T.o(.25), 'pop');
  const n = el(sc, S('op_c') + ' →', 'left:290px;top:1080px;width:500px;background:var(--honey);color:#fff;font-size:48px', 'pill');
  POP(n, T.p(STR[LANG].q.op[0]) - .2);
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
const ORDER = ['hook','instinct','galatia','line','abraham','point','children','open','end'];
