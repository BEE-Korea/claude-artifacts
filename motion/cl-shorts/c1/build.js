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
/* 십자가(학습서 그림의 출발점) — 좌하단 기준점 x,y(바닥) · 높이 h */
const CROSS = (svg, x, y, h, col = 'var(--navy)') => { const w = h * .62, sw = Math.max(6, h * .14);
  return [PATH(svg, `M${x} ${y} L${x} ${y - h}`, sw, col), PATH(svg, `M${x - w / 2} ${y - h * .7} L${x + w / 2} ${y - h * .7}`, sw, col)]; };
/* 그림 1.3~1.6 의 모양(교파 이름 없이) — 판 안 좌표: 바닥 y=0, 위로 음수, 너비 360 */
const SHAPES = [
  'M0 0 C25 -22 45 10 70 -10 S110 2 130 -14 L130 -130 L360 -200',                                   // ① 위기 한 번 → 다른 수준(두 고원)
  'M0 0 C25 -22 50 8 75 -12 S115 0 135 -16 L135 -80 L195 -80 L360 -180',                              // ② 비결 상자 위로
  'M0 0 C30 -110 60 -110 80 -40 C100 20 125 -140 150 -140 C178 -140 190 -20 215 -30 C245 -40 270 -175 298 -160 C325 -145 335 -60 360 -70', // ③ 톱니
  'M0 0 C35 -34 60 16 95 -16 S160 10 195 -20 S265 10 300 -16 S345 4 360 12'                           // ④ 평평
];
/* 판 넷(2×2) — times = 그릴 시각 넷(없으면 처음부터 보임) */
const PANELS = (sc, times) => {
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.style.cssText = 'position:absolute;left:0;top:0';
  const cards = [], X = [50, 550], Y = [430, 960], PW = 480, PH = 420;
  for (let i = 0; i < 4; i++) {
    const x = X[i % 2], y = Y[i >> 1], t = times ? times[i] : null;
    const c = el(sc, '', `left:${x}px;top:${y}px;width:${PW}px;height:${PH}px;border-radius:30px;background:#fff;box-shadow:0 8px 24px rgba(30,58,95,.12)`, 'abs'); cards.push(c);
    const lb = el(sc, S('l_' + (i + 1)), `left:${x}px;top:${y + 268}px;width:${PW}px;font-size:36px;line-height:1.3;font-weight:900;color:var(--navy);text-align:center`, 'abs serif');
    const ox = x + 70, oy = y + 230;
    if (t != null) { POP(c, t - .15, .3); fade(lb, t + .3, .4); } else { tw(c, 0, .01, {o:[1,1]}); }
    cards.push(lb);
  }
  sc.append(svg);
  for (let i = 0; i < 4; i++) {
    const x = X[i % 2], y = Y[i >> 1], t = times ? times[i] : null, ox = x + 60, oy = y + 232;
    const ax = PATH(svg, `M${ox - 20} ${oy + 6} L${ox + 390} ${oy + 6}`, 4, '#c8bfb4');
    const cr = CROSS(svg, ox, oy + 6, 54);
    const g = document.createElementNS(NS, 'g'); g.setAttribute('transform', `translate(${ox},${oy})`); svg.append(g);
    const p = PATH(g, SHAPES[i], 7, 'var(--navy)');
    let key = null;
    if (i === 1) { key = el(sc, S('l_key'), `left:${ox + 135}px;top:${oy - 80}px;width:60px;height:64px;line-height:64px;background:var(--honey);color:#fff;font-size:26px;font-weight:900;text-align:center;border-radius:8px`, 'abs'); }
    if (t != null) { [ax, ...cr].forEach(q => DRAW(q, t - .1, .3)); DRAW(p, t, 1.0); if (key) POP(key, t + .45, .3); cue(t, 'swipe'); }
    else { [ax, ...cr, p].forEach(q => SHOW(q, 0)); if (key) tw(key, 0, .01, {o:[1,1]}); }
  }
  return cards;
};
/* 여행 지도 띠 — 네 단원(학습서 차례 이름) · i 칸 켜짐 */
const MAPX = i => 40 + i * 252;
const MAP = (sc, top, hot = -1, dark = false) => S('m').map(([nm, r], i) => el(sc, `<b style="display:block;font-size:40px">${nm}</b>${r ? `<span style="font-size:28px;opacity:.8">${r}</span>` : ''}`,
  `left:${MAPX(i)}px;top:${top}px;width:240px;height:140px;box-sizing:border-box;padding-top:${r ? 24 : 44}px;border-radius:24px;text-align:center;font-weight:900;white-space:nowrap;background:${i === hot ? 'var(--honey)' : dark ? 'rgba(255,255,255,.1)' : '#fff'};color:${i === hot ? '#fff' : dark ? 'rgba(255,255,255,.85)' : 'var(--navy)'};box-shadow:${dark || i === hot ? 'none' : '0 8px 24px rgba(30,58,95,.12)'}`, 'abs serif'));

const SCENES = {
 hook: { min: 3, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'cl-shorts/img/cover-001.jpg'); f.style.transformOrigin = '640px 1500px';
  tw(f, T.o(0), T.len - .25, {s:[1.14,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  el(sc, '', `left:0;top:0;width:${W}px;height:820px;background:linear-gradient(180deg,rgba(249,247,244,.92) 60%,rgba(249,247,244,0))`, 'abs');
  BADGE(sc, S('h_t'), 170, T.o(0), 460);
  POP(el(sc, S('h_a'), 'top:290px;font-size:92px;font-weight:900;color:var(--navy)', 'c serif'), T.p('내 신앙') - .3, .45);
  POP(el(sc, S('h_b'), 'top:410px;font-size:84px;font-weight:900;color:var(--navy)', 'c serif'), T.p('그래프') - .3, .45);
  POP(el(sc, HY(S('h_c')), 'top:530px;font-size:84px;font-weight:900;color:var(--navy)', 'c serif'), T.p('어떤') - .3, .45);
 }},
 lines: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('h_a') + ' ' + S('h_b'), 'top:220px;font-size:52px;font-weight:900;color:var(--mute)', 'c serif'), T.o(0), .3);
  PANELS(sc, [T.p('한 번'), T.p('비결'), T.p('뜨거웠다'), T.p('그냥')]);
 }},
 ask: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  PANELS(sc, null);
  fade(el(sc, S('k_t'), 'left:190px;top:120px;width:700px;background:var(--navy);color:#fff;font-size:36px', 'pill'), T.o(0), .3);
  POP(el(sc, HY(S('k_q')), 'top:200px;font-size:76px;line-height:1.25;font-weight:900;color:var(--navy)', 'c serif'), T.p('어느 것') - .3, .45);
  const n = el(sc, S('k_n'), 'top:1420px;font-size:30px;line-height:1.45;font-weight:700;color:var(--mute)', 'c');
  fade(n, T.p('그려 놓고') - .1, .4);
  // 번호 강조 하나씩
  [0, 1, 2, 3].forEach(i => { const x = [50, 550][i % 2], y = [430, 960][i >> 1];
    const r = el(sc, '', `left:${x - 6}px;top:${y - 6}px;width:492px;height:432px;border-radius:34px;border:6px solid var(--honey);box-sizing:border-box`, 'abs');
    const t = T.p('어느 것') + i * .28; tw(r, t, .2, {o:[0,1]}); tw(r, t + .3, .2, {o:[1,0]}); cue(t, 'tick'); });
  cue(T.o(T.len - XF), 'break');
 }},
 answer: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  fade(el(sc, S('a_t'), 'left:340px;top:230px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'), T.o(0), .2);
  const q = el(sc, HON(S('a_q')), 'top:360px;font-size:62px;line-height:1.42;font-weight:900;color:#fff', 'c serif');
  tw(q, T.o(.05), .5, {o:[0,1], s:[1.08,1]}, 'out');
  fade(el(sc, S('a_src'), 'top:640px;font-size:36px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), T.o(.4));
  const ch = (k, top, t, bg, col) => { const e = el(sc, S(k), `left:240px;top:${top}px;width:600px;background:${bg};color:${col};font-size:46px;padding:22px 0`, 'pill'); POP(e, t, .35); cue(t, 'pop'); };
  ch('a_1', 820, T.p('큰 체험') - .1, 'rgba(255,255,255,.14)', '#fff');
  ch('a_2', 960, T.p('다시 드리는') - .1, 'rgba(255,255,255,.14)', '#fff');
  ch('a_3', 1100, T.p('비결은') - .2, 'var(--honey)', '#fff');
 }},
 cross: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.style.cssText = 'position:absolute;left:0;top:0'; sc.append(svg);
  const g = document.createElementNS(NS, 'g'); svg.append(g); g.style.transformOrigin = '540px 1100px';
  const ax = PATH(g, 'M240 1100 L840 1100', 6, '#c8bfb4'); SHOW(ax, 0);
  CROSS(g, 540, 1100, 300).forEach(p => DRAW(p, T.o(.2), .7));
  tw(g, T.o(0), T.len - .25, {s:[1.0,1.12]}, 'io');
  up(el(sc, S('c_a'), 'top:250px;font-size:56px;font-weight:900;color:var(--mute)', 'c serif'), T.o(.05));
  POP(el(sc, HY(S('c_b')), 'top:350px;font-size:130px;font-weight:900;color:var(--navy)', 'c serif'), T.p('십자가') - .3, .45);
  up(el(sc, S('c_c'), 'top:540px;font-size:56px;font-weight:900;color:var(--navy)', 'c serif'), T.p('은혜로') - .2);
  fade(el(sc, S('c_n'), 'top:1320px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), T.p('은혜로') + .4);
 }},
 path: { min: 12, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.style.cssText = 'position:absolute;left:0;top:0'; sc.append(svg);
  SHOW(PATH(svg, 'M90 1500 L1010 1500', 6, '#c8bfb4'), 0); CROSS(svg, 150, 1500, 150).forEach(p => SHOW(p, 0));
  REF(sc, S('p_ref'), 150, T.o(0), 420);
  const v1 = el(sc, UL(S('p_v1')), 'top:240px;font-size:54px;font-weight:900;color:var(--navy)', 'c serif');
  const v2 = el(sc, UL2(S('p_v2')), 'top:330px;font-size:54px;font-weight:900;color:var(--navy)', 'c serif');
  const t1 = T.p('너희 몸을') - .1, t2 = T.p('마음을') - .1;
  fade(v1, t1, .4); fade(v2, t2, .4);
  wipe(v1.querySelector('[data-ul]'), T.p('드리라') + .1, .5); wipe(v2.querySelector('[data-ul2]'), T.p('변화를') + .1, .5);
  const g1 = el(sc, S('p_g1'), 'left:50px;top:460px;width:430px;background:#fff;color:var(--navy);font-size:38px;padding:20px 0;box-shadow:0 8px 24px rgba(30,58,95,.12)', 'pill');
  const g2 = el(sc, S('p_g2'), 'left:500px;top:460px;width:530px;background:#fff;color:var(--navy);font-size:38px;padding:20px 0;box-shadow:0 8px 24px rgba(30,58,95,.12)', 'pill');
  POP(g1, T.p('한 순간') - .2); cue(T.p('한 순간') - .2, 'pop'); POP(g2, T.p('날마다') - .2); cue(T.p('날마다') - .2, 'pop');
  fade(el(sc, S('p_gn'), 'top:580px;font-size:28px;font-weight:700;color:var(--mute)', 'c'), T.p('날마다') + .2);
  // 그림 1.7 — 십자가에서 꾸준히 오르고 중간중간 작은 도약
  const td = T.p('한 순간') - .3;
  const step = PATH(svg, 'M150 1500 C200 1500 230 1480 260 1440 L262 1400', 9, 'var(--honey)'); DRAW(step, td, .6);
  const grow = PATH(svg, 'M262 1400 C340 1340 420 1290 500 1230 L506 1185 C600 1120 680 1060 760 990 L766 945 C840 880 900 830 950 790', 9, 'var(--honey)');
  DRAW(grow, T.p('날마다') - .2, T.p('목표') - T.p('날마다') + .4);
  const lord = el(sc, S('p_lord'), 'left:330px;top:1420px;width:600px;font-size:32px;font-weight:700;color:var(--mute);text-align:center', 'abs'); fade(lord, T.p('날마다') + .3, .5);
  const tg = T.p('목표') - .3;
  const goal = el(sc, `<span style="display:block;font-size:34px;color:var(--honey2)">${S('p_goal_a')}</span>${S('p_goal_b')}`, 'left:560px;top:630px;width:460px;padding:26px 0;border-radius:28px;background:var(--navy);color:#fff;font-size:44px;line-height:1.3;font-weight:900;text-align:center', 'abs serif');
  POP(goal, tg, .45); cue(tg, 'pop');
 }},
 journey: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const covers = ['016','019','028','038'];
  covers.forEach((c, i) => { const im = el(sc, `<img src="cl-shorts/img/cover-${c}.jpg" alt="" style="width:100%;display:block">`, `left:${30 + i * 260}px;top:560px;width:240px;height:360px;overflow:hidden;border-radius:22px;box-shadow:0 8px 24px rgba(30,58,95,.15)`, 'abs');
    tw(im, T.o(.1) + i * .2, .5, {o:[0,1], y:[40,0]}, 'out'); });
  up(el(sc, S('j_t'), 'top:230px;font-size:80px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  up(el(sc, S('j_a'), 'top:360px;font-size:48px;font-weight:900;color:var(--honey)', 'c serif'), T.p('하나님과') - .2);
  const ms = MAP(sc, 1000, -1); ms.forEach((m, i) => up(m, T.p('하나님과') + i * .25 - .3, .4));
  const hot = MAP(sc, 1000, 0); hot.slice(1).forEach(e => e.remove()); fade(hot[0], T.p('사람들과') - .4, .3);
  S('j_k').forEach((k, i) => { const e = el(sc, k, `left:${130 + i * 290}px;top:1240px;width:240px;background:var(--navy);color:#fff;font-size:44px;padding:20px 0`, 'pill'); POP(e, T.p('사람들과') - .2 + i * .15, .3); });
  fade(el(sc, S('j_kn'), 'top:1360px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), T.p('사람들과') + .3);
 }},
 end: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:180px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:280px;font-size:70px;line-height:1.32', 'c h1'), T.o(.15));
  fade(el(sc, S('g_g'), 'top:600px;font-size:28px;line-height:1.45;font-weight:700;color:var(--mute)', 'c'), T.o(.6));
  const t2 = T.p('그리스도인의 삶') - .4;
  const box = el(sc, '', `left:0;top:720px;width:${W}px;height:${H - 720}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  const ph = el(sc, '<img src="cl-shorts/img/cover-031.jpg" alt="" style="width:100%;display:block;margin-top:-220px">', `left:0;top:720px;width:${W}px;height:560px;overflow:hidden;opacity:0`, 'abs');
  tw(ph, t2, .5, {o:[0,.55]}, 'out');
  fade(el(sc, S('e_s'), 'top:1300px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  MAP(sc, 1360, 0, true).forEach((m, i) => up(m, t2 + .15 + i * .1));
  up(el(sc, S('e_a'), 'top:1530px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_b'), 'top:1620px;font-size:46px;font-weight:900;color:var(--honey2)', 'c serif'), t2 + .45);
  up(el(sc, S('e_c'), 'top:1710px;font-size:38px;color:#fff;font-weight:700', 'c'), T.p('학습서로') - .2);
  fade(el(sc, S('e_url'), 'top:1790px;font-size:40px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), T.p('학습서로') + .2);
 }}
};
const ORDER = ['hook','lines','ask','answer','cross','path','journey','end'];
