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
const OUT = (e, t, d = .3) => tw(e, t, d, {o:[1,0]}, 'lin');
const SVG = sc => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('width', W); s.setAttribute('height', H); s.style.cssText = 'position:absolute;left:0;top:0'; sc.append(s); return s; };

const SCENES = {
 hook: { min: 4, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, IMG + 'cover-019.jpg'); f.style.transformOrigin = '540px 1500px';
  tw(f, T.o(0), T.len - .25, {s:[1.14,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  TOPFADE(sc, 700);
  BADGE(sc, S('h_t'), 150, T.o(0), 460);
  up(el(sc, S('h_a'), 'top:260px;font-size:58px;font-weight:900;color:var(--mute)', 'c serif'), T.p('말씀은') - .2);
  POP(el(sc, HY(S('h_b')), 'top:350px;font-size:74px;line-height:1.25;font-weight:900;color:var(--navy)', 'c serif'), T.p('이 결정이') - .3, .45);
  const l = el(sc, S('h_l'), 'left:110px;top:1080px;width:260px;background:rgba(30,58,95,.9);color:#fff;font-size:48px;padding:16px 0', 'pill');
  const r = el(sc, S('h_r'), 'left:700px;top:1000px;width:260px;background:rgba(30,58,95,.9);color:#fff;font-size:48px;padding:16px 0', 'pill');
  POP(l, T.p('이 길일까요') - .2); cue(T.p('이 길일까요') - .2, 'pop');
  POP(r, T.p('저 길일까요') - .2); cue(T.p('저 길일까요') - .2, 'pop');
  cue(T.o(T.len - XF), 'break');
 }},
 sign: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const d = FULL(sc, IMG + 'c3-door.jpg'); d.style.transformOrigin = '540px 1100px';
  tw(d, T.o(0), T.len - .25, {s:[1.0,1.12]}, 'io'); cue(T.o(0), 'whoosh');
  const tb = T.p('그런데 바울은') - .3;
  const f1 = TOPFADE(sc, 640);
  const g = el(sc, HY(S('g_s')), 'top:180px;font-size:70px;font-weight:900;color:var(--navy)', 'c serif'); POP(g, T.o(.05), .45);
  const c1 = el(sc, S('g_1'), 'left:190px;top:330px;width:700px;background:#fff;color:var(--navy);font-size:46px;padding:18px 0;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'pill');
  const c2 = el(sc, S('g_2'), 'left:190px;top:450px;width:700px;background:#fff;color:var(--navy);font-size:46px;padding:18px 0;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'pill');
  up(c1, T.p('길이 열렸으니까') - .2); cue(T.p('길이 열렸으니까') - .2, 'pop');
  up(c2, T.p('마음도') - .2); cue(T.p('마음도') - .2, 'pop');
  [g, c1, c2].forEach(e => OUT(e, tb - .1));
  const t = FULL(sc, IMG + 'c3-troas.jpg'); t.style.transformOrigin = '540px 1200px';
  tw(t, tb, .6, {o:[0,1]}, 'lin'); tw(t, tb, T.len - (tb - T.o(0)) - .25, {s:[1.08,1.0]}, 'out'); cue(tb, 'whoosh');
  const f2 = TOPFADE(sc, 760); fade(f2, tb, .5);
  REF(sc, S('t_ref'), 150, tb + .2, 460);
  const v = el(sc, UL(S('t_v')), 'top:240px;font-size:46px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, tb + .3, .4);
  wipe(v.querySelector('[data-ul]'), T.p('문이 열렸는데도') - .1, .5);
  const n = el(sc, S('t_n'), 'left:190px;top:1640px;width:700px;background:var(--navy);color:#fff;font-size:44px;padding:18px 0', 'pill'); POP(n, T.p('마게도냐로') - .2);
 }},
 answer: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  fade(el(sc, S('a_t'), 'left:340px;top:330px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'), T.o(0), .2);
  const q = (k, top, fs, t) => { const e = el(sc, HON(S(k)), `top:${top}px;font-size:${fs}px;line-height:1.45;font-weight:900;color:#fff`, 'c serif'); tw(e, t, .5, {o:[0,1], s:[1.06,1]}, 'out'); cue(t, 'pop'); return e; };
  q('a_q1', 480, 54, T.p('주권') - .4);
  q('a_q2', 640, 50, T.p('그 자체가') - .3);
  const ln = el(sc, '', 'left:240px;top:1000px;width:600px;height:4px;background:rgba(255,255,255,.25)', 'abs'); fade(ln, T.p('그릇된') - .4);
  q('a_q3', 1080, 66, T.p('그릇된') - .3);
  fade(el(sc, S('a_src'), 'top:1330px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), T.p('그릇된') + .4);
 }},
 steps: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  BADGE(sc, S('p_t'), 230, T.o(0), 600);
  fade(el(sc, S('p_src'), 'top:315px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), T.o(.2));
  const svg = SVG(sc);
  const road = PATH(svg, 'M200 470 L200 1740', 10, '#d8cfc3'); DRAW(road, T.o(.1), 1.0);
  const X = 200;
  const dot = (y, t, col = 'var(--navy)', r = 22) => { const e = el(sc, '', `left:${X - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:${col};box-shadow:0 0 0 8px var(--cream)`, 'abs'); POP(e, t, .35); cue(t, 'pop'); };
  const lab = (k, y, t, fs = 54, col = 'var(--navy)') => up(el(sc, S(k), `left:270px;top:${y - fs * .7}px;width:760px;font-size:${fs}px;font-weight:900;color:${col}`, 'abs serif'), t, .5, 24);
  const s1 = T.p('순종할') - .2, s2 = T.p('성경이') - .2, s3 = T.p('기도하며') - .2, s4 = T.p('믿음으로') - .2;
  dot(540, s1); lab('p_1', 540, s1);
  dot(720, s2); lab('p_2', 720, s2);
  dot(900, s3); lab('p_3', 900, s3);
  const cy = 1100; dot(cy + 80, T.p('지혜로운') - .3, 'var(--honey)', 18);
  const ck = [['p_c1', 270, cy, '지혜로운'], ['p_c2', 650, cy, '섭리'], ['p_c3', 270, cy + 120, '상식'], ['p_c4', 520, cy + 120, '성령님의']];
  ck.forEach(([k, x, y, w]) => { const e = el(sc, S(k), `left:${x}px;top:${y}px;padding:14px 30px;background:#fff;border:3px solid var(--line);border-radius:999px;color:var(--navy);font-size:40px;font-weight:700;white-space:nowrap`, 'abs'); POP(e, T.p(w) - .2, .35); cue(T.p(w) - .2, 'pop'); });
  dot(1540, s4, 'var(--honey)', 30);
  const b = el(sc, HY(S('p_4')), 'left:270px;top:1490px;width:600px;background:var(--navy);color:#fff;font-size:50px;padding:20px 0', 'pill'); POP(b, s4, .45); cue(s4, 'boom');
  const st = PATH(svg, 'M200 1570 L200 1740', 10, 'var(--honey)'); DRAW(st, s4 + .3, .6);
 }},
 wisdom: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  REF(sc, S('w_ref'), 150, T.o(0), 360);
  const v = el(sc, UL2(S('w_v')), 'top:250px;font-size:50px;line-height:1.55;font-weight:900;color:var(--navy)', 'c serif'); fade(v, T.o(.1), .4);
  wipe(v.querySelector('[data-ul]'), T.p('후히') - .1, .5);
  wipe(v.querySelector('[data-ul2]'), T.p('꾸짖지') - .1, .5);
  const tq = T.p('성숙해질수록') - .5;
  const svg = SVG(sc);
  SHOW(PATH(svg, 'M140 1520 L940 1520', 5, '#c8bfb4'), 0);
  const gr = PATH(svg, 'M150 1500 C 330 1480, 380 1420, 500 1400 S 700 1300, 930 1150', 9, 'var(--honey)'); DRAW(gr, tq, 1.2);
  const q = el(sc, HY(S('w_q')), 'top:820px;font-size:56px;line-height:1.45;font-weight:900;color:var(--navy)', 'c serif'); up(q, tq);
  fade(el(sc, S('w_src'), 'top:1010px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), tq + .3);
 }},
 end: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('q_t'), 'left:290px;top:180px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('q_q')), 'top:280px;font-size:66px;line-height:1.3', 'c h1'), T.o(.15));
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
const ORDER = ['hook','sign','answer','steps','wisdom','end'];
