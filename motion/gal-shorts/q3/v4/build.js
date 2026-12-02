const IMG = n => `<img src="gal-shorts/img/${n}.png" alt="" style="width:100%;display:block;mix-blend-mode:multiply">`;
const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, 'left:-100px;top:0;width:1280px;height:1920px', 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 72%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const URL = (sc, t, col) => fade(el(sc, 'lms.beekorea.org', `top:1380px;font-size:44px;font-weight:700;letter-spacing:1px;color:${col}`, 'c'), t);
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/tutor-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(el(sc, S('h_a'), 'top:1060px;font-size:56px;color:rgba(255,255,255,.85);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('h_b'), 'top:1150px;font-size:130px;line-height:1.15;font-weight:900;color:#fff;letter-spacing:-2px', 'c'), T.o(.25));
 }},
 promise: { min: 5, tin: 'cut', build(sc, T) {
  const half = (top, img, a, a2, a3, col, t) => {
    const box = el(sc, '', `left:0;top:${top}px;width:${W}px;height:${H/2}px;background:${col}`, 'abs'); tw(box, t, .35, {o:[0,1], y:[top ? 120 : -120, 0]}, 'out');
    const pic = el(sc, `<img src="gal-shorts/img/${img}.png" alt="" style="width:100%;display:block;border-radius:24px">`, `left:70px;top:${top + 150}px;width:340px;opacity:0`, 'abs'); tw(pic, t + .1, .4, {o:[0,1], s:[.9,1]}, 'out');
    POP(el(sc, a, `left:460px;top:${top + 220}px;font-size:110px;font-weight:900;color:${top ? 'var(--navy)' : '#fff'}`, 'abs'), t + .15);
    up(el(sc, a2, `left:460px;top:${top + 370}px;font-size:46px;font-weight:700;color:${top ? 'var(--honey)' : 'var(--honey2)'}`, 'abs'), t + .35);
    if (a3) up(el(sc, a3, `left:460px;top:${top + 440}px;width:580px;font-size:42px;line-height:1.4;font-weight:700;color:rgba(255,255,255,.9);white-space:normal`, 'abs'), t + .6);
  };
  half(0, 'stars', S('p_a'), S('p_a2'), S('p_a3'), 'var(--navy)', T.o(0)); cue(T.o(0), 'pop');
  const tL = T.p('율법은') - .2; half(H / 2, 'tablets', S('p_b'), S('p_b2'), '', 'var(--cream)', tL); cue(tL, 'swipe');
  fade(el(sc, S('p_ref'), 'top:1800px;font-size:34px;color:var(--mute);font-weight:700', 'c'), tL + .6);
 }},
 q321: { min: 2.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('q_a'), 'top:720px;font-size:60px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('q_b'), 'top:820px;font-size:104px;line-height:1.2', 'c h1'), T.o(.15));
  fade(el(sc, S('q_c'), 'top:1100px;font-size:56px;color:var(--mute);font-weight:700', 'c'), T.p('하나님이') - .1);
  cue(T.o(0) + (window.NARR.q321 ? window.NARR.q321.dur : 2) + .3, 'break');   // 답 직전 정적
 }},
 a321: { min: 2.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const v = el(sc, S('a_v'), 'top:760px;font-size:140px;line-height:1.2;font-weight:900;color:#fff', 'c serif');
  tw(v, T.o(0), .5, {o:[0,1], s:[1.4,1]}, 'out'); cue(T.o(0), 'boom');    // 편당 쾅 한 번
  fade(el(sc, S('a_ref'), 'top:1120px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), T.o(.6));
 }},
 sin: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--honey)'); const t2 = T.p(STR[LANG].q.s[0]) - .15;
  fade(el(sc, S('s_a'), 'top:520px;font-size:60px;color:#fff;font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('s_b').replace('<em>','<em style="color:#fff">'), 'top:610px;font-size:112px;font-weight:900;color:var(--navy)', 'c'), T.o(.15));
  const box = el(sc, '', `left:0;top:900px;width:${W}px;height:${H - 900}px;background:var(--navy)`, 'abs'); tw(box, t2, .35, {o:[0,1], y:[200,0]}, 'out'); cue(t2, 'swipe');
  fade(el(sc, S('s_c'), 'top:1000px;font-size:56px;color:rgba(255,255,255,.7);font-weight:700', 'c'), t2 + .1);
  POP(el(sc, S('s_d'), 'top:1090px;font-size:96px;font-weight:900;color:var(--honey2)', 'c'), t2 + .25);
  fade(el(sc, S('s_e'), 'top:1230px;font-size:60px;color:#fff;font-weight:700', 'c'), t2 + .6);
  fade(el(sc, S('s_ref'), 'top:1340px;font-size:40px;color:rgba(255,255,255,.7);font-weight:700', 'c'), t2 + .9);
 }},
 tutor: { min: 3.6, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/tutor-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.35], x:[0,-60], y:[0,-260]}, 'io');
  POP(el(sc, S('t_a'), 'top:1100px;font-size:110px;font-weight:900;color:#fff', 'c'), T.o(.1)); cue(T.o(.1), 'pop');
  up(el(sc, S('t_b'), 'top:1270px;font-size:64px;line-height:1.3;font-weight:700;color:var(--honey2)', 'c'), T.p(STR[LANG].q.t[0]) - .15, .4);
 }},
 meet: { min: 2.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('m_a'), 'top:700px;font-size:62px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('m_b'), 'top:800px;font-size:120px;line-height:1.2', 'c h1'), T.o(.15));
  cue(T.o(0) + (window.NARR.meet ? window.NARR.meet.dur : 2) + .3, 'break');   // 답(그리스도께로) 직전 정적
 }},
 v24a: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const svg = svgLine(sc); const L = line(svg, 60, 560, 1020, 560, 10, 'var(--honey)'); drawLine(L, T.o(0), .9);   // 화면 끝까지
  const v = el(sc, S('v1'), 'top:600px;font-size:92px;line-height:1.3;font-weight:900;color:#fff', 'c serif'); chars(v, T.o(.15), .035);
  const g = v.querySelector('em'); if (g) { tw(g, T.p('그리스도께로'), .5, {s:[1,1.12]}, 'back'); tw(g, T.p('그리스도께로') + .5, .4, {s:[1.12,1]}, 'io'); cue(T.p('그리스도께로'), 'sparkle'); }
  fade(el(sc, S('v_ref'), 'top:1150px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(.4));
 }},
 v24b: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const v = el(sc, S('v2'), 'top:600px;font-size:90px;line-height:1.3;font-weight:900;color:#fff', 'c serif'); chars(v, T.o(.05), .035);
  el(sc, S('v_ref'), 'top:1150px;font-size:42px;color:var(--honey2);font-weight:700', 'c');
 }},
 v25: { min: 3.4, tin: 'wipe', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('v3a'), 'top:620px;font-size:84px;font-weight:900;color:var(--mute)', 'c serif'), T.o(.05), .3);
  const b = el(sc, S('v3b'), 'top:760px;font-size:90px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); chars(b, T.o(.9), .04);
  fade(el(sc, S('v3_ref'), 'top:1060px;font-size:42px;color:var(--honey);font-weight:700', 'c'), T.o(1.6));
 }},
 point: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('pt_a'), 'top:560px;font-size:58px;color:rgba(255,255,255,.6);font-weight:700', 'c'), T.o(0), .25);
  POP(el(sc, S('pt_b').replace('<em>','<em style="color:var(--honey2)">'), 'top:680px;font-size:100px;font-weight:900;color:#fff', 'c serif'), T.p('하나님의') - .1, .45);
  const c = el(sc, S('pt_c').replace('<em>','<em style="color:var(--honey2)">'), 'top:860px;font-size:92px;line-height:1.3;font-weight:900;color:#fff', 'c'); POP(c, T.p('그리스도께') - .5, .45); cue(T.p('그리스도께') - .5, 'sparkle');
 }},
 talk: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:560px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, S('g_q'), 'top:700px;font-size:78px;line-height:1.35', 'c h1'), T.o(.15));
  URL(sc, T.o(.3), 'var(--navy)');
 }},
 end: { min: 3.8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const a = el(sc, S('e_a'), 'top:520px;font-size:136px;font-weight:900;color:#fff;letter-spacing:4px', 'c serif'); POP(a, T.o(0));
  up(el(sc, S('e_b'), 'top:720px;font-size:60px;color:var(--honey2);font-weight:700;letter-spacing:6px', 'c'), T.o(.25));
  up(el(sc, S('e_c'), 'top:850px;font-size:50px;color:#fff;font-weight:700', 'c'), T.o(.5));
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-230}px;top:1010px;width:460px`, 'abs'), T.o(.8), .5);
  URL(sc, T.o(0), 'var(--honey2)');
 }}
};
const ORDER = ['hook','promise','q321','a321','sin','tutor','meet','v24a','v24b','v25','point','end'];
