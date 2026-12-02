const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, 'left:-100px;top:0;width:1280px;height:1920px', 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 72%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const THUMB = (sc, n, x, y, w, t) => { const e = el(sc, `<img src="gal-shorts/img/${n}.png" alt="" style="width:100%;display:block;border-radius:24px">`, `left:${x}px;top:${y}px;width:${w}px;opacity:0`, 'abs'); tw(e, t, .45, {o:[0,1], s:[.85,1]}, 'back'); return e; };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/tablets-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(el(sc, S('h_a'), 'top:1040px;font-size:60px;color:rgba(255,255,255,.85);font-weight:700', 'c'), T.o(.2), .3);
  POP(el(sc, S('h_b'), 'top:1130px;font-size:110px;font-weight:900;color:#fff', 'c'), T.o(.5));
  POP(el(sc, S('h_c'), 'top:1270px;font-size:96px;font-weight:900;color:#fff', 'c'), T.p('하나님은') - .1);
 }},
 promise: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const tA = T.o(.1), tB = T.p('율법은') - .2;
  THUMB(sc, 'stars', 90, 330, 380, tA); cue(tA, 'pop');
  POP(el(sc, S('pr_a'), 'left:90px;top:870px;width:380px;text-align:center;font-size:84px;font-weight:900;color:var(--navy)', 'abs'), tA + .2);
  fade(el(sc, S('pr_a2'), 'left:90px;top:980px;width:380px;text-align:center;font-size:44px;font-weight:700;color:var(--honey)', 'abs'), tA + .4);
  const svg = svgLine(sc); drawLine(line(svg, 480, 640, 600, 640, 8, 'var(--honey)'), tB - .6, .6);
  POP(el(sc, S('pr_y'), 'left:440px;top:560px;width:200px;text-align:center;font-size:50px;font-weight:900;color:var(--honey)', 'abs'), tB - .3);
  THUMB(sc, 'tablets', 610, 330, 380, tB); cue(tB, 'pop');
  POP(el(sc, S('pr_b'), 'left:610px;top:870px;width:380px;text-align:center;font-size:84px;font-weight:900;color:var(--navy)', 'abs'), tB + .2);
  fade(el(sc, S('pr_b2'), 'left:610px;top:980px;width:380px;text-align:center;font-size:44px;font-weight:700;color:var(--mute)', 'abs'), tB + .4);
  up(el(sc, S('pr_n'), 'top:1110px;font-size:44px;line-height:1.5;font-weight:700;color:var(--navy)', 'c serif'), tB + 1.0);
  fade(el(sc, S('pr_ref'), 'top:1270px;font-size:36px;color:var(--mute);font-weight:700', 'c'), tB + 1.4);
 }},
 q321: { min: 2.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const v = el(sc, S('q_v'), 'top:700px;font-size:92px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.o(.05), .035);
  cue(T.o(0) + (window.NARR.q321 ? window.NARR.q321.dur : 2) + .35, 'break');
 }},
 a321: { min: 2.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const v = el(sc, S('a_v'), 'top:760px;font-size:140px;line-height:1.2;font-weight:900;color:#fff', 'c serif'); tw(v, T.o(0), .5, {o:[0,1], s:[1.4,1]}, 'out'); cue(T.o(0), 'boom');
  fade(el(sc, S('a_ref'), 'top:1120px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), T.o(.6));
 }},
 sign: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const sg = el(sc, `<div style="width:340px;height:340px;border-radius:50%;border:44px solid #d9452b;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:900 140px/1 'Noto Sans KR';color:#222">${S('sg_n')}</div>`, 'left:370px;top:420px;width:340px;height:340px', 'abs');
  tw(sg, T.o(.05), .5, {o:[0,1], s:[.5,1]}, 'back'); cue(T.o(.05), 'pop');
  const svg = svgLine(sc); drawLine(line(svg, 540, 760, 540, 880, 16, '#8a8178'), T.o(.25), .3);
  fade(el(sc, S('sg_a'), 'top:950px;font-size:56px;color:var(--mute);font-weight:700', 'c'), T.o(.4));
  POP(el(sc, S('sg_b'), 'top:1040px;font-size:96px', 'c h1'), T.p('너무') - .1);
  up(el(sc, S('sg_c'), 'top:1210px;font-size:52px;font-weight:700;color:var(--navy)', 'c'), T.p('율법') - .1);
  fade(el(sc, S('sg_ref'), 'top:1300px;font-size:36px;color:var(--honey);font-weight:700', 'c'), T.p('율법') + .4);
 }},
 blank: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const card = el(sc, '', 'left:70px;top:560px;width:940px;height:560px;background:#fff;border-radius:28px;box-shadow:0 20px 50px rgba(30,58,95,.12);border:1px solid var(--line)', 'abs'); tw(card, T.o(0), .4, {o:[0,1], y:[60,0]}, 'out');
  fade(el(sc, S('bl_t'), 'left:290px;top:510px;width:500px;background:var(--navy);color:#fff;font-size:36px', 'pill'), T.o(.1));
  const BK = (id, w) => `<span style="display:inline-block;position:relative;width:${w}px;height:1.1em;border-bottom:6px solid var(--honey);vertical-align:-0.15em;margin:0 10px"><span data-a="${id}" style="position:absolute;left:0;right:0;bottom:-10px;text-align:center;color:var(--honey);font-weight:900;opacity:0">${S(id)}</span></span>`;
  const txt = `${S('bl_a')}${BK('bl_1', 230)}${S('bl_b')}<br>${BK('bl_2', 330)}${S('bl_c')}<br>${S('bl_d')}`;
  const v = el(sc, txt, 'top:680px;font-size:66px;line-height:1.75;font-weight:700;color:var(--ink)', 'c serif'); fade(v, T.o(.3));
  const fill = (id, t) => { const a = v.querySelector(`[data-a="${id}"]`); tw(a, t, .45, {o:[0,1], y:[20,0]}, 'out'); cue(t, 'type'); };
  fill('bl_1', T.p('모세') - .1); fill('bl_2', T.p('그리스도') - .1);
  fade(el(sc, S('bl_ref'), 'top:1160px;font-size:36px;color:var(--honey);font-weight:700', 'c'), T.p('그리스도') + .3);
 }},
 escort: { min: 3, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/tutor-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.2], y:[0,-160]}, 'io');
  fade(el(sc, S('es_a'), 'left:240px;top:1060px;width:600px;background:rgba(255,255,255,.15);color:#fff;font-size:38px', 'pill'), T.o(0), .25);
  POP(el(sc, S('es_b'), 'top:1170px;font-size:88px;line-height:1.25;font-weight:900;color:#fff', 'c'), T.o(.2));
 }},
 handover: { min: 3, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/handover-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.15,1.0]}, 'out');
  fade(el(sc, S('ho_a'), 'top:1080px;font-size:60px;color:rgba(255,255,255,.85);font-weight:700', 'c'), T.o(0), .25);
  POP(el(sc, S('ho_b'), 'top:1170px;font-size:96px;line-height:1.25;font-weight:900;color:#fff', 'c'), T.p('선생님께') - .1); cue(T.p('선생님께') - .1, 'sparkle');
 }},
 v24a: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const v = el(sc, S('v1'), 'top:620px;font-size:90px;line-height:1.35;font-weight:900;color:#fff', 'c serif'); chars(v, T.o(.1), .035);
  v.querySelectorAll('em').forEach(e => { e.style.borderBottom = '8px solid var(--honey)'; });
  fade(el(sc, S('v_ref'), 'top:1100px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(.4));
 }},
 v24b: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const v = el(sc, S('v2'), 'top:580px;font-size:88px;line-height:1.3;font-weight:900;color:#fff', 'c serif'); chars(v, T.o(.05), .035);
  v.querySelectorAll('em').forEach(e => { e.style.borderBottom = '8px solid var(--honey)'; });
  el(sc, S('v_ref'), 'top:1150px;font-size:42px;color:var(--honey2);font-weight:700', 'c');
 }},
 point: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('pt_a'), 'top:560px;font-size:58px;color:rgba(255,255,255,.6);font-weight:700', 'c'), T.o(0), .25);
  POP(el(sc, S('pt_b').replace('<em>','<em style="color:var(--honey2)">'), 'top:680px;font-size:100px;font-weight:900;color:#fff', 'c serif'), T.p('하나님의') - .1, .45);
  const c = el(sc, S('pt_c').replace('<em>','<em style="color:var(--honey2)">'), 'top:860px;font-size:92px;line-height:1.3;font-weight:900;color:#fff', 'c'); POP(c, T.p('그리스도께') - .5, .45); cue(T.p('그리스도께') - .5, 'sparkle');
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:420px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, S('g_q'), 'top:540px;font-size:84px;line-height:1.3', 'c h1'), T.o(.15));
  const t2 = T.p('학습서') - .2;
  const box = el(sc, '', `left:0;top:1000px;width:${W}px;height:${H - 1000}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  up(el(sc, S('e_a'), 'top:1080px;font-size:62px;font-weight:900;color:#fff', 'c serif'), t2 + .15);
  up(el(sc, S('e_c'), 'top:1180px;font-size:46px;color:var(--honey2);font-weight:700', 'c'), t2 + .35);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1270px;width:400px`, 'abs'), t2 + .5, .5);
  fade(el(sc, S('e_url'), 'top:1400px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .6);
 }}
};
const ORDER = ['hook','promise','q321','a321','sign','blank','escort','handover','v24a','v24b','point','end'];
