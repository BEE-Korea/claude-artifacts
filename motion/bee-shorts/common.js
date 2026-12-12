/* BEE Korea 홍보 쇼츠 「학교가 찾아간 사람들」 공통 도구 (결혼 쇼츠 cm-shorts/common.js 를 본뜸 · 그림 자리 · 끝 장면만 다름) */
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
const IMG = 'bee-shorts/img/';
/* 한/영 판: 장면 안 움직임을 그 언어 낱말 위치에 맞춘다 — TP(T, '한국어 낱말', 'English word') */
const TP = (T, ko, en, from) => T.p(LANG === 'en' ? en : ko, from);
const TOPFADE = (sc, h = 820) => el(sc, '', `left:0;top:0;width:${W}px;height:${h}px;background:linear-gradient(180deg,rgba(249,247,244,.94) 62%,rgba(249,247,244,0))`, 'abs');
const OUT = (e, t, d = .3) => tw(e, t, d, {o:[1,0]}, 'lin');
const SVG = sc => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('width', W); s.setAttribute('height', H); s.style.cssText = 'position:absolute;left:0;top:0'; sc.append(s); return s; };
/* 그림 첫 장면 — 그림 + 위쪽 흐림 + 배지 */
const PIC = (sc, T, src, s0 = 1.12, s1 = 1.0, org = '540px 1300px') => { BG(sc, 'var(--cream)'); const f = FULL(sc, IMG + src); f.style.transformOrigin = org; tw(f, T.o(0), T.len - .25, {s:[s0,s1]}, s0 > s1 ? 'out' : 'io'); cue(T.o(0), 'whoosh'); return f; };
/* 남색 인용 장면 한 줄 */
const QN = (sc, k, top, fs, t) => { const e = el(sc, HON(S(k)), `top:${top}px;font-size:${fs}px;line-height:1.45;font-weight:900;color:#fff`, 'c serif'); tw(e, t, .5, {o:[0,1], s:[1.06,1]}, 'out'); cue(t, 'pop'); return e; };
const QC = (sc, k, top, fs, t) => { const e = el(sc, HY(S(k)), `top:${top}px;font-size:${fs}px;line-height:1.45;font-weight:900;color:var(--navy)`, 'c serif'); up(e, t); return e; };
