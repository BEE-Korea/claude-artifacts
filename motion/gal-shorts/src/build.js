const IMG = n => `<img src="gal-shorts/img/${n}.png" alt="" style="width:100%;display:block;mix-blend-mode:multiply">`;
const SCENES = {
 q: { min: 5, tin: 'fade', build(sc, T) {
  const mark = el(sc, '?', 'left:0;right:0;top:360px;font-size:1100px;line-height:1;font-weight:900;color:var(--honey);opacity:0', 'c serif');
  tw(mark, T.o(0), 1.4, {o:[0,.10], s:[1.25,1]}, 'out'); cue(T.o(0), 'boom');
  const a = el(sc, S('q_a'), 'top:620px;font-size:70px', 'c h1');
  const b = el(sc, S('q_b'), 'top:740px;font-size:70px', 'c h1');
  const c = el(sc, S('q_c'), 'top:860px;font-size:96px', 'c h1');
  chars(a, T.o(.15), .035); chars(b, T.o(.9), .04); pop(c, T.o(1.5), .7);
 }},
 flurry: { min: 8, tin: 'slide', build(sc, T) {
  chip(el(sc, `<b>?</b>${S('f_chip')}`, 'left:70px;top:200px', 'chip'), T.o(.2));
  const pic = el(sc, IMG('bible'), 'left:280px;top:290px;width:520px;opacity:0', 'abs');
  tw(pic, T.o(.3), 1.2, {o:[0,1], y:[30,0]});
  const q = STR[LANG].q.flurry;
  S('f_cards').forEach((t, i) => {
    const c = el(sc, `<div style="font-size:44px;font-weight:700;color:var(--navy);line-height:1.35">${t}</div>`,
      `left:110px;top:${960 + i * 178}px;width:860px;padding:22px 30px 22px 110px;text-align:left`, 'card');
    el(c, '?', 'left:28px;top:50%;margin-top:-30px;width:60px;height:60px;border-radius:50%;background:var(--honey);color:#fff;font:900 40px/60px "Noto Sans KR";text-align:center', 'abs');
    const tt = T.p(q[i]) - .2; tw(c, tt, .6, {o:[0,1], x:[80,0], r:[i % 2 ? 2 : -2, i % 2 ? 1 : -1]}, 'back'); cue(tt, 'pop');
    if (i < 2) tw(c, T.p(q[i + 1]) - .2, .5, {o:[1,.45]}); });
  // 카드 높이가 달라도 겹치지 않게 아래로 쌓기
  up(el(sc, S('f_c'), 'top:1515px;font-size:40px', 'c sub'), T.p(q[3]));
 }},
 letter: { min: 8, tin: 'slide', build(sc, T) {
  chip(el(sc, `<b>01</b>${S('l_chip')}`, 'left:70px;top:200px', 'chip'), T.o(.2));
  const pic = el(sc, IMG('scroll'), 'left:190px;top:290px;width:700px;opacity:0', 'abs');
  tw(pic, T.o(.2), 1.4, {o:[0,1], s:[1.06,1]}, 'out');
  const q = STR[LANG].q.letter;
  up(el(sc, S('l_pill'), 'left:200px;top:1060px;width:680px;background:#fff;border:3px solid var(--navy);color:var(--navy)', 'pill'), T.p(q[0]));
  const v = el(sc, S('l_v'), 'top:1180px;font-size:96px;line-height:1.25;font-weight:900;color:var(--navy)', 'c serif');
  chars(v, T.p(q[1]) - .3, .07); cue(T.p(q[1]) - .3, 'type');
  fade(el(sc, S('l_ref'), 'top:1440px;font-size:36px;color:var(--honey);font-weight:700', 'c'), T.p(q[1]) + .8);
 }},
 parts: { min: 8, tin: 'zoom', build(sc, T) {
  chip(el(sc, `<b>02</b>${S('p_chip')}`, 'left:70px;top:200px', 'chip'), T.o(.2));
  const q = STR[LANG].q.parts, tA = T.p(q[0]), tU = T.p(q[1]);
  const ring = (t1, t2, x, col) => el(sc, `<div style="font-size:64px;font-weight:900;color:#fff">${t1}</div><div style="font-size:32px;color:rgba(255,255,255,.88);margin-top:10px;line-height:1.35">${t2}</div>`,
    `left:${x}px;top:420px;width:400px;height:400px;border-radius:50%;background:${col};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;opacity:.95`, 'abs');
  const A = ring(S('p_a'), S('p_a2'), 100, 'var(--navy)'), B = ring(S('p_b'), S('p_b2'), 580, 'var(--honey)');
  tw(A, tA - .2, .7, {o:[0,.95], s:[.6,1]}, 'back'); tw(B, tA + .4, .7, {o:[0,.95], s:[.6,1]}, 'back'); cue(tA - .2, 'pop'); cue(tA + .4, 'pop');
  tw(A, tU, 1.0, {x:[0,110]}, 'io'); tw(B, tU, 1.0, {x:[0,-110]}, 'io'); cue(tU + .8, 'sparkle');
  pop(el(sc, S('p_c'), 'top:930px;font-size:72px', 'c h1'), tU + .5, .7, false);
  up(el(sc, S('p_d'), 'top:1080px;font-size:46px;line-height:1.45;font-weight:500;color:var(--ink)', 'c'), T.p(q[2]));
 }},
 living: { min: 8, tin: 'slide', build(sc, T) {
  chip(el(sc, `<b>03</b>${S('v_chip')}`, 'left:70px;top:200px', 'chip'), T.o(.2));
  const q = STR[LANG].q.living;
  const v = el(sc, S('v_v'), 'top:330px;font-size:84px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif');
  chars(v, Math.max(T.o(.3), T.p(q[0]) - .3), .06); cue(T.p(q[0]) - .3, 'type');
  fade(el(sc, S('v_ref'), 'top:580px;font-size:36px;color:var(--honey);font-weight:700', 'c'), T.p(q[0]) + 1.2);
  // 씨앗 → 자라는 줄기
  const svg = svgLine(sc);
  const stem = line(svg, 540, 1330, 540, 900, 10, '#5f8f4e');
  const seed = el(sc, '', 'left:500px;top:1310px;width:80px;height:46px;border-radius:50%;background:var(--honey)', 'abs');
  const leaf = (x, r) => el(sc, '', `left:${x}px;top:${r}px;width:120px;height:56px;border-radius:60px 0;background:#7fb069;opacity:0`, 'abs');
  const L1 = leaf(420, 1080), L2 = leaf(545, 960);
  const tF = T.p(q[1]), tL = T.p(q[2]);
  pop(seed, tF - .3, .6);
  el(sc, S('v_a'), 'top:1390px;font-size:40px;font-weight:700;color:var(--honey)', 'c');
  fade(sc.lastChild, tF - .1);
  drawLine(stem, tL - .4, 1.6); tw(L1, tL + .3, .7, {o:[0,1], s:[0,1]}, 'back'); tw(L2, tL + .8, .7, {o:[0,1], s:[0,1]}, 'back'); cue(tL - .4, 'rise');
  const lb = el(sc, S('v_b'), 'top:800px;font-size:56px;font-weight:900;color:#4f7d3e', 'c'); pop(lb, tL + 1.2, .7, false);
 }},
 burden: { min: 8, tin: 'slide', build(sc, T) {
  chip(el(sc, `<b>04</b>${S('b_chip')}`, 'left:70px;top:200px', 'chip'), T.o(.2));
  const pic = el(sc, IMG('hands'), 'left:240px;top:290px;width:600px;opacity:0', 'abs');
  tw(pic, T.o(.2), 1.2, {o:[0,1], y:[30,0]});
  const qq = el(sc, S('b_q'), 'top:1000px;font-size:60px;line-height:1.35', 'c h2');
  chars(qq, T.o(.6), .03);
  const q = STR[LANG].q.burden, tA = T.p(q[0]);
  fade(el(sc, `“${S('b_v')}”  <span style="color:var(--honey)">${S('b_ref')}</span>`, 'top:1270px;font-size:36px;color:var(--navy);font-weight:700', 'c serif'), tA - .8);
  pop(el(sc, S('b_pill'), 'left:140px;top:1360px;width:800px;background:var(--navy);color:#fff', 'pill'), tA);
 }},
 end: { min: 7, tin: 'none', build(sc, T) {
  const circ = el(sc, '', `left:${W/2-100}px;top:${H/2-100}px;width:200px;height:200px;border-radius:50%;background:var(--navy)`, 'abs');
  tw(circ, T.o(0), 1.0, {s:[0, 23]}, 'io'); cue(T.o(0), 'boom');
  const a = el(sc, S('e_a'), 'top:420px;font-size:136px;font-weight:900;color:#fff;letter-spacing:4px', 'c serif');
  const b = el(sc, S('e_b'), 'top:620px;font-size:60px;color:var(--honey2);font-weight:700;letter-spacing:6px', 'c');
  chars(a, T.o(.6), .12); up(b, T.o(1.4));
  const q = STR[LANG].q.end;
  const s1 = el(sc, `<span class="num" style="margin-right:18px">1</span>${S('e_s1')}`, 'left:170px;top:840px;font-size:42px;color:#fff;font-weight:700', 'abs');
  const s2 = el(sc, `<span class="num" style="margin-right:18px">2</span>${S('e_s2')}`, 'left:170px;top:950px;font-size:42px;color:#fff;font-weight:700', 'abs');
  up(s1, T.p(q[0]) - .2); up(s2, T.p(q[1]) - .2);
  const logo = el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-230}px;top:1120px;width:460px`, 'abs');
  up(logo, T.p(q[1]) + .8, .8);
  fade(el(sc, S('e_url'), 'top:1290px;font-size:44px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), T.p(q[1]) + 1.4);
 }}
};
const ORDER = ['q','flurry','letter','parts','living','burden','end'];
