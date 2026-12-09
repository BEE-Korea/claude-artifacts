/* 그리스도인의 결혼 쇼츠 공통 도구 (그삶 cl-shorts/common.js 를 본떠 · 그림 자리와 시리즈 이름만 다름) */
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
const IMG = 'cm-shorts/img/';
const TOPFADE = (sc, h = 820) => el(sc, '', `left:0;top:0;width:${W}px;height:${h}px;background:linear-gradient(180deg,rgba(249,247,244,.94) 62%,rgba(249,247,244,0))`, 'abs');
const OUT = (e, t, d = .3) => tw(e, t, d, {o:[1,0]}, 'lin');
const SVG = sc => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('width', W); s.setAttribute('height', H); s.style.cssText = 'position:absolute;left:0;top:0'; sc.append(s); return s; };
/* 끝 장면 — 소그룹 질문 + 시리즈 카드. STR 에 q_t·q_q·e_s·e_a·e_b·e_c·e_url, 표지 그림 cover 파일 이름 */
const ENDSC = (cover = 'bee-cm-title01_ko.jpg', qfs = 66, off = -260) => ({ min: 6, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('q_t'), 'left:290px;top:180px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('q_q')), `top:280px;font-size:${qfs}px;line-height:1.3`, 'c h1'), T.o(.15));
  const t2 = T.p('그리스도인의 결혼') - .4, tb = Math.min(t2, T.o(1.4));  // 그림은 질문 바로 뒤(빈 아래쪽이 길게 남지 않게 · 12/9)
  const box = el(sc, '', `left:0;top:720px;width:${W}px;height:${H - 720}px;background:var(--navy)`, 'abs'); tw(box, tb, .5, {o:[0,1], y:[120,0]}, 'out');
  const ph = el(sc, `<img src="${IMG}${cover}" alt="" style="width:100%;display:block;margin-top:${off}px">`, `left:0;top:720px;width:${W}px;height:640px;overflow:hidden;opacity:0`, 'abs');
  tw(ph, tb, .6, {o:[0,.75]}, 'out'); tw(ph.firstChild, tb, T.len - (tb - T.o(0)) - .3, {s:[1.06,1]}, 'out');
  fade(el(sc, S('e_s'), 'top:1400px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  up(el(sc, S('e_a'), 'top:1480px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .3);
  up(el(sc, S('e_b'), 'top:1575px;font-size:46px;font-weight:900;color:var(--honey2)', 'c serif'), t2 + .4);
  up(el(sc, S('e_c'), 'top:1680px;font-size:38px;color:#fff;font-weight:700', 'c'), T.p('학습서로') - .2);
  fade(el(sc, S('e_url'), 'top:1770px;font-size:40px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), T.p('학습서로') + .2);
}});
/* 그림 첫 장면 — 그림 + 위쪽 흐림 + 배지 */
const PIC = (sc, T, src, s0 = 1.12, s1 = 1.0, org = '540px 1300px') => { BG(sc, 'var(--cream)'); const f = FULL(sc, IMG + src); f.style.transformOrigin = org; tw(f, T.o(0), T.len - .25, {s:[s0,s1]}, s0 > s1 ? 'out' : 'io'); cue(T.o(0), 'whoosh'); return f; };
/* 남색 인용 장면 한 줄 */
const QN = (sc, k, top, fs, t) => { const e = el(sc, HON(S(k)), `top:${top}px;font-size:${fs}px;line-height:1.45;font-weight:900;color:#fff`, 'c serif'); tw(e, t, .5, {o:[0,1], s:[1.06,1]}, 'out'); cue(t, 'pop'); return e; };
const QC = (sc, k, top, fs, t) => { const e = el(sc, HY(S(k)), `top:${top}px;font-size:${fs}px;line-height:1.45;font-weight:900;color:var(--navy)`, 'c serif'); up(e, t); return e; };
