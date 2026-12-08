const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src, dx = -100) => el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, `left:${dx}px;top:0;width:1280px;height:1920px;transform-origin:${540 - dx}px 30%`, 'abs');
const BADGE = (sc, txt, top, t, w = 500) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const HY = s => s.replace(/<em>/g, '<em style="color:var(--honey)">');
const HON = s => s.replace(/<em>/g, '<em style="color:var(--honey2)">');
const UL = s => s.replace('<u>', '<span style="position:relative;color:var(--honey)">').replace('</u>', '<i data-ul style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const UL2 = s => UL(s).replace('<u2>', '<span style="position:relative;color:var(--honey)">').replace('</u2>', '<i data-ul2 style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const REF = (sc, txt, top, t, w = 420) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--honey);color:#fff;font-size:38px`, 'pill'), t);
const NS = 'http://www.w3.org/2000/svg';
/* SVG 선 — pathLength 1 · dash 로 그려진다(엔진 tw 의 dash) */
const PATH = (svg, d, sw = 7, col = 'var(--navy)', fill = 'none') => { const p = document.createElementNS(NS, 'path');
  Object.entries({d, fill, stroke:col, 'stroke-width':sw, 'stroke-linecap':'round', 'stroke-linejoin':'round', pathLength:1, 'stroke-dasharray':1, 'stroke-dashoffset':1}).forEach(([k, v]) => p.setAttribute(k, v));
  svg.append(p); return p; };
const DRAW = (p, s, d = .9) => tw(p, s, d, {dash:[1,0]}, 'io');
const SHOW = (p, s) => tw(p, s, .01, {dash:[1,0]}, 'lin');
const IMG = 'cl-shorts/img/';
const TOPFADE = (sc, h = 820) => el(sc, '', `left:0;top:0;width:${W}px;height:${h}px;background:linear-gradient(180deg,rgba(249,247,244,.94) 62%,rgba(249,247,244,0))`, 'abs');

const SCENES = {
 hook: { min: 4, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, IMG + 'c2-worship.jpg'); f.style.transformOrigin = '540px 1300px';
  tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  TOPFADE(sc, 760);
  BADGE(sc, S('h_t'), 150, T.o(0), 460);
  up(el(sc, S('h_a'), 'top:250px;font-size:58px;font-weight:900;color:var(--mute)', 'c serif'), T.p('옆 사람') - .2);
  POP(el(sc, S('h_b'), 'top:340px;font-size:70px;font-weight:900;color:var(--navy)', 'c serif'), T.p('아무') - .3, .45);
  POP(el(sc, HY(S('h_c')), 'top:450px;font-size:84px;line-height:1.2;font-weight:900;color:var(--navy)', 'c serif'), T.p('제 믿음') - .3, .45);
  cue(T.o(T.len - XF), 'break');
 }},
 answer: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  fade(el(sc, S('a_t'), 'left:340px;top:250px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'), T.o(0), .2);
  const q = el(sc, HON(S('a_q')), 'top:380px;font-size:58px;line-height:1.45;font-weight:900;color:#fff', 'c serif');
  tw(q, T.o(.05), .5, {o:[0,1], s:[1.08,1]}, 'out');
  fade(el(sc, S('a_src'), 'top:740px;font-size:30px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), T.o(.4));
  const ch = (k, top, t, bg) => { const e = el(sc, S(k), `left:150px;top:${top}px;width:780px;background:${bg};color:#fff;font-size:46px;padding:22px 0`, 'pill'); POP(e, t, .35); cue(t, 'pop'); };
  ch('a_1', 900, T.p('눈물이') - .2, 'rgba(255,255,255,.14)');
  ch('a_2', 1040, T.p('없는 것이') - .2, 'var(--honey)');
 }},
 doctor: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, IMG + 'c2-doctor.jpg'); f.style.transformOrigin = '540px 1300px';
  tw(f, T.o(0), T.len - .25, {s:[1.0,1.1]}, 'io'); cue(T.o(0), 'whoosh');
  TOPFADE(sc, 720);
  POP(el(sc, HY(S('d_q')), 'top:170px;font-size:84px;line-height:1.2;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05), .45);
  up(el(sc, S('d_a'), 'left:170px;top:420px;width:740px;background:#fff;color:var(--navy);font-size:42px;padding:18px 0;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'pill'), T.p('억지로') - .2);
  const b = el(sc, HY(S('d_b')), 'left:170px;top:530px;width:740px;background:var(--navy);color:#fff;font-size:46px;padding:20px 0', 'pill'); POP(b, T.p('의사를 보는') - .2); cue(T.p('의사를 보는') - .2, 'pop');
 }},
 key: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  BADGE(sc, S('k_t'), 170, T.o(0), 300);
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.style.cssText = 'position:absolute;left:0;top:0'; sc.append(svg);
  const me = el(sc, S('k_me'), 'left:120px;top:330px;width:200px;height:200px;line-height:200px;border-radius:50%;background:#fff;color:var(--mute);font-size:56px;font-weight:900;text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.12)', 'abs serif');
  const ob = el(sc, S('k_obj'), 'left:660px;top:280px;width:300px;height:300px;line-height:300px;border-radius:50%;background:var(--navy);color:#fff;font-size:76px;font-weight:900;text-align:center', 'abs serif');
  const ar = PATH(svg, 'M340 430 L620 430 M585 400 L625 430 L585 460', 9, 'var(--honey)');
  const t1 = T.p('믿음은') - .3;
  fade(me, T.o(.1), .3); DRAW(ar, t1, .5); POP(ob, t1 + .35, .4); cue(t1 + .35, 'pop');
  const q1 = el(sc, HY(S('k_1')), 'top:680px;font-size:58px;line-height:1.4;font-weight:900;color:var(--navy)', 'c serif'); up(q1, t1);
  const q2 = el(sc, HY(S('k_2')), 'top:950px;font-size:48px;line-height:1.45;font-weight:900;color:var(--navy)', 'c serif'); up(q2, T.p('문제를') - .2);
  fade(el(sc, S('k_n'), 'top:1190px;font-size:36px;font-weight:700;color:var(--mute)', 'c serif'), T.p('내 믿음') + .1);
 }},
 seed: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  REF(sc, S('s_ref'), 150, T.o(0), 460);
  const v = el(sc, UL(S('s_v')), 'top:240px;font-size:52px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, T.o(.1), .4);
  wipe(v.querySelector('[data-ul]'), T.p('겨자씨') + .1, .5);
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.style.cssText = 'position:absolute;left:0;top:0'; sc.append(svg);
  SHOW(PATH(svg, 'M60 1330 L1020 1330', 6, '#c8bfb4'), 0);
  const mt = PATH(svg, 'M440 1330 L640 980 L720 1090 L820 900 L1000 1330', 9, 'var(--navy)'); DRAW(mt, T.p('산을') - .3, .8);
  const seed = el(sc, '', 'left:190px;top:1300px;width:26px;height:22px;border-radius:50%;background:var(--honey)', 'abs'); POP(seed, T.p('겨자씨') - .1, .4); cue(T.p('겨자씨') - .1, 'pop');
  const ring = el(sc, '', 'left:153px;top:1261px;width:100px;height:100px;border-radius:50%;border:5px solid var(--honey);box-sizing:border-box', 'abs'); tw(ring, T.p('겨자씨'), .8, {o:[1,0], s:[.4,1.6]}, 'out');
  up(el(sc, S('s_a'), 'top:1420px;font-size:56px;font-weight:900;color:var(--mute)', 'c serif'), T.p('크기가') - .2);
  POP(el(sc, HY(S('s_b')), 'top:1510px;font-size:88px;font-weight:900;color:var(--navy)', 'c serif'), T.p('누구를') - .3, .45);
 }},
 deed: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  REF(sc, S('e_ref'), 150, T.o(0), 340);
  const v = el(sc, UL(S('e_v')), 'top:240px;font-size:54px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, T.o(.1), .4);
  wipe(v.querySelector('[data-ul]'), T.p('실상') - .1, .5);
  fade(el(sc, S('e_w'), 'top:470px;font-size:36px;font-weight:700;color:var(--mute)', 'c'), T.p('권리증서') - .6);
  const td = T.p('권리증서') - .3;
  const doc = el(sc, `<div style="font-size:64px;font-weight:900;color:var(--navy);letter-spacing:8px">${S('e_doc')}</div>
    <div style="margin:26px auto 0;width:420px;height:10px;background:#e3ddd4;border-radius:5px"></div><div style="margin:20px auto 0;width:420px;height:10px;background:#e3ddd4;border-radius:5px"></div><div style="margin:20px auto 0;width:300px;height:10px;background:#e3ddd4;border-radius:5px"></div>
    <div style="font-size:30px;color:var(--mute);margin-top:30px">${S('e_doc2')}</div>`,
    'left:230px;top:560px;width:620px;height:500px;box-sizing:border-box;padding-top:70px;background:#fff;border:4px solid var(--navy);border-radius:18px;text-align:center;box-shadow:0 14px 34px rgba(30,58,95,.18)', 'abs serif');
  tw(doc, td, .5, {o:[0,1], y:[60,0], r:[-4,0]}, 'out'); cue(td, 'swipe');
  const seal = el(sc, '', 'left:720px;top:950px;width:150px;height:150px;border-radius:50%;background:var(--honey);box-shadow:inset 0 0 0 10px rgba(255,255,255,.35)', 'abs');
  POP(seal, T.p('약속을') - .2, .35); cue(T.p('약속을') - .2, 'boom');
  const x = el(sc, S('e_x'), 'left:170px;top:1150px;width:280px;background:#fff;color:var(--mute);font-size:44px;padding:18px 0;text-decoration:line-through', 'pill'); up(x, T.p('느낌이') - .2);
  const o = el(sc, HON(S('e_o')), 'left:150px;top:1270px;width:780px;background:var(--navy);color:#fff;font-size:46px;padding:22px 0', 'pill'); POP(o, T.p('약속을') - .1, .4);
  fade(el(sc, S('e_n'), 'top:1410px;font-size:28px;font-weight:700;color:var(--mute)', 'c'), T.p('증서입니다') - .2);
 }},
 end: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:180px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:280px;font-size:72px;line-height:1.3', 'c h1'), T.o(.15));
  const t2 = T.p('그리스도인의 삶') - .4;
  const box = el(sc, '', `left:0;top:720px;width:${W}px;height:${H - 720}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  const ph = el(sc, `<img src="${IMG}cover-016.jpg" alt="" style="width:100%;display:block;margin-top:-260px">`, `left:0;top:720px;width:${W}px;height:640px;overflow:hidden;opacity:0`, 'abs');
  tw(ph, t2, .5, {o:[0,.6]}, 'out');
  fade(el(sc, S('e_s'), 'top:1400px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  up(el(sc, S('e_a'), 'top:1480px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .3);
  up(el(sc, S('e_b'), 'top:1575px;font-size:46px;font-weight:900;color:var(--honey2)', 'c serif'), t2 + .4);
  up(el(sc, S('e_c'), 'top:1680px;font-size:38px;color:#fff;font-weight:700', 'c'), T.p('학습서로') - .2);
  fade(el(sc, S('e_url'), 'top:1770px;font-size:40px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), T.p('학습서로') + .2);
 }}
};
const ORDER = ['hook','answer','doctor','key','seed','deed','end'];
