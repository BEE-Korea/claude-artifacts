/* 1편 장면(4차) — 공통 도구는 cm-shorts/common.js · 엔진으로 그리는 설계도 한 장이 끝까지 간다 */
const BPX = 90, BPY = 440, BPW = 900, BPH = 800, BLUE = '#24538f', RED = '#e0453a';
const GOSPEL_IMG = 'agy-c1/gospel.jpg';   // agy 그림(12/9 · 설계도 위 창틀 그림자 십자가)
/* 설계도 — 파란 종이 + 모눈 + 흰 집 선 + 오른쪽 아래 표제란(이름 칸). 반환: {box, svg, tb(표제란 글), tbBox} */
const BP = (sc) => {
  const box = el(sc, '', `left:${BPX}px;top:${BPY}px;width:${BPW}px;height:${BPH}px;border-radius:14px;background:${BLUE};background-image:linear-gradient(rgba(255,255,255,.09) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.09) 2px,transparent 2px);background-size:50px 50px;box-shadow:0 14px 34px rgba(30,58,95,.28);transform-origin:${BPW - 170}px ${BPH - 90}px`, 'abs');
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', BPW); svg.setAttribute('height', BPH); svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible'; box.append(svg);
  const W8 = 'rgba(255,255,255,.85)';
  [PATH(svg, 'M150 600 L750 600', 5, W8), PATH(svg, 'M220 600 L220 380 L680 380 L680 600', 5, W8), PATH(svg, 'M195 392 L450 215 L705 392', 5, W8),
   PATH(svg, 'M410 600 L410 490 L490 490 L490 600', 4, W8), PATH(svg, 'M265 430 L345 430 L345 500 L265 500 Z', 4, W8), PATH(svg, 'M555 430 L635 430 L635 500 L555 500 Z', 4, W8),
   PATH(svg, 'M150 640 L150 660 M750 640 L750 660 M150 650 L750 650', 3, 'rgba(255,255,255,.5)')].forEach(p => SHOW(p, 0));
  const tbBox = el(box, `<span style="display:block;font-size:22px;letter-spacing:4px;color:rgba(255,255,255,.7);border-bottom:2px solid rgba(255,255,255,.7);padding-bottom:4px;margin-bottom:6px">${S('tb_k')}</span>`,
    `left:${BPW - 330}px;top:${BPH - 150}px;width:290px;height:120px;border:3px solid rgba(255,255,255,.8);box-sizing:border-box;padding:8px 10px;text-align:center;color:#fff;font-weight:900`, 'abs');
  const tb = el(tbBox, S('tb_q'), 'font-size:52px;line-height:1.05;position:relative', 'serif');
  return { box, svg, tb, tbBox };
};
/* 빨간 펜 낙서 — 설계도 좌표 */
const SCRIBBLE = svg => [PATH(svg, 'M180 330 C300 250 400 470 560 320 S720 430 780 280', 8, RED), PATH(svg, 'M690 600 L790 390', 8, RED),
  PATH(svg, 'M450 215 L800 300', 8, RED), PATH(svg, 'M240 560 C320 520 300 620 380 560', 7, RED)];
/* 꿀색 세 선 = 창 2:24 — 터(떠나) · 벽이 하나로 이어짐(합하여) · 한 지붕(한 몸) */
const GOLD = svg => [PATH(svg, 'M150 600 L750 600', 12, 'var(--honey)'), PATH(svg, 'M220 600 L220 380 L680 380 L680 600', 12, 'var(--honey)'), PATH(svg, 'M195 392 L450 215 L705 392', 12, 'var(--honey)')];
const HOUSE1 = (sc, x, y, col) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('width', 400); s.setAttribute('height', 420);
  s.style.cssText = `position:absolute;left:${x}px;top:${y}px;overflow:visible;transform-origin:200px 400px`; sc.append(s);
  return [s, [PATH(s, 'M60 400 L60 190 L200 60 L340 190 L340 400 Z', 9, col), PATH(s, 'M170 400 L170 300 L230 300 L230 400', 7, col), PATH(s, 'M95 230 L145 230 L145 280 L95 280 Z', 6, col), PATH(s, 'M255 230 L305 230 L305 280 L255 280 Z', 6, col)]]; };
const SCENES = {
 hook: { min: 14.6, tin: 'fade', lead: 1.0, build(sc, T) {
  PIC(sc, T, 'bee-cm-title01_ko.jpg', 1.1, 1.0, '640px 1500px').style.top = '380px';
  el(sc, '', `left:0;top:0;width:${W}px;height:560px;background:linear-gradient(180deg,var(--cream) 68%,rgba(249,247,244,0))`, 'abs'); TOPFADE(sc, 860);  // 그림 윗선이 흐림 속에 비치지 않게  // 12/9 관리자 「잘리는 부분이 머리라서」
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  const a = el(sc, HY(S('h_a')), 'top:290px;font-size:96px;line-height:1.25;font-weight:900;color:var(--navy)', 'c serif'); POP(a, T.p('결혼에도') - .3, .45);
  const t1 = T.p('설계도 없이') - .3, t2 = T.p('무너집니다') - .1, t3 = T.p('그런데') - .3;
  const cov = el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:var(--cream)`, 'abs'); tw(cov, t1, .3, {o:[0,1]}, 'lin');
  OUT(a, t1, .2);
  const b = el(sc, S('h_b'), 'top:300px;font-size:70px;font-weight:900;color:var(--navy)', 'c serif'); up(b, t1 + .1, .4);
  const [hs, hp] = HOUSE1(sc, 340, 700, 'var(--navy)'); hp.forEach((p, i) => DRAW(p, t1 + .1 + i * .08, .5));
  tw(hs, t2, .6, {r:[0, -28], y:[0, 160]}, 'in'); tw(hs, t2 + .35, .35, {o:[1, 0]}, 'lin'); cue(t2, 'whoosh');
  const c = el(sc, HY(S('h_c')), 'top:400px;font-size:96px;font-weight:900;color:var(--navy)', 'c serif'); POP(c, t2, .4);
  [b, c].forEach(e => OUT(e, t3, .25));
  const d = el(sc, S('h_d'), 'top:150px;font-size:54px;font-weight:900;color:var(--mute)', 'c serif'); tw(d, t3 + .1, .4, {o:[0,1], y:[40,0]});
  const bp = BP(sc); tw(bp.box, t3, .45, {o:[0,1], y:[60,0]}, 'out'); cue(t3, 'whoosh');
  const e = el(sc, HY(S('h_e')), 'top:1290px;font-size:66px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); POP(e, T.p('부부 말고') - .2, .4);
  const tq = T.p('다른 이름') - .1; tw(bp.tb, tq, .5, {s:[1, 1.6]}, 'back'); cue(tq, 'pop');
  [0, 1, 2].forEach(i => { tw(bp.tb, tq + .6 + i * .5, .25, {o:[1, .25]}, 'lin'); tw(bp.tb, tq + .85 + i * .5, .25, {o:[.25, 1]}, 'lin'); });
  OUT(e, T.p('누구') - .25, .2);
  const f = el(sc, HY('<em>' + S('h_f') + '</em>'), 'top:1360px;font-size:96px;font-weight:900', 'c serif'); POP(f, T.p('누구') - .2, .45);
  // 12/9 관리자 「배경이 사라졌다가 다시 나타나니 끊어지는 것처럼」 → 답 직전 정적(break) 뺌
 }},
 red: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const bp = BP(sc); bp.tb.style.transform = 'scale(1.6)';
  QC(sc, 'r_q', 120, 56, T.o(.05)); fade(el(sc, S('r_src'), 'top:300px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), T.o(.4));
  const tr = T.p('빨간 펜') - .4;
  SCRIBBLE(bp.svg).forEach((p, i) => DRAW(p, tr + i * .22, .5)); cue(tr, 'swipe');
  tw(bp.box, tr + .9, .5, {r:[0, -2.5]}, 'back');
  const b = el(sc, HY(S('r_b')), 'left:60px;top:1300px;width:960px;padding:30px 0;border-radius:30px;background:#fff;font-size:56px;line-height:1.4;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'abs serif');
  POP(b, T.p('몰라') - .3, .4); cue(T.p('몰라') - .3, 'pop');
 }},
 lines: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const bp = BP(sc); bp.tb.style.transform = 'scale(1.6)'; tw(bp.box, T.o(0), .01, {r:[-2.5, -2.5]}); tw(bp.box, T.o(.1), .5, {r:[-2.5, 0]}, 'out');
  SCRIBBLE(bp.svg).forEach(p => { SHOW(p, T.o(0)); tw(p, T.o(.15), .5, {o:[1, 0]}, 'lin'); }); cue(T.o(.15), 'swipe');
  REF(sc, S('l_ref'), 120, T.o(.1), 360);
  fade(el(sc, HY(S('l_v')), 'top:205px;font-size:42px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'), T.o(.2));
  const ts = [T.p('떠나'), T.p('합하여'), T.p('한 몸')];
  GOLD(bp.svg).forEach((p, i) => DRAW(p, ts[i] - .25, .6));
  S('l_r').forEach(([a, b], i) => { const e = el(sc, `<b style="display:inline-block;width:190px;color:var(--honey)">${a}</b>${b}`, `left:110px;top:${1270 + i * 92}px;width:880px;font-size:50px;font-weight:900;color:var(--navy)`, 'abs serif');
    chip(e, ts[i] - .25); cue(ts[i] - .25, 'pop'); });
  fade(el(sc, S('l_n'), 'top:1580px;font-size:31px;line-height:1.45;font-weight:700;color:var(--mute)', 'c'), T.p('물론') - .2);
 }},
 name: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const bp = BP(sc); bp.tb.style.transform = 'scale(1.6)'; GOLD(bp.svg).forEach(p => SHOW(p, 0));
  tw(bp.box, T.o(.1), 1.2, {s:[1, 1.15], x:[0, 40], y:[0, -20]}, 'io');
  REF(sc, S('n_ref'), 1340, T.p('이 비밀') - .3, 380);
  up(el(sc, HY(S('n_v')), 'top:1430px;font-size:56px;line-height:1.45;font-weight:900;color:var(--navy)', 'c serif'), T.p('이 비밀') - .2);
  const tn = T.p('그리스도와') - .25;
  tw(bp.tb, tn - .2, .2, {o:[1, 0]}, 'lin');
  const nm = el(bp.tbBox, S('n_tb'), 'left:0;top:36px;width:100%;font-size:36px;line-height:1.15;color:var(--honey2)', 'abs serif');
  tw(nm, tn, .45, {o:[0,1], s:[1.5,1]}, 'out'); cue(tn, 'boom');
  const glow = el(bp.box, '', `left:${BPW - 340}px;top:${BPH - 160}px;width:310px;height:140px;border-radius:10px;box-shadow:0 0 0 6px var(--honey),0 0 40px 10px rgba(232,150,62,.55)`, 'abs'); tw(glow, tn, .4, {o:[0,1]}, 'out');
 }},
 gospel: { min: 8, tin: 'dip', build(sc, T) {
  PIC(sc, T, GOSPEL_IMG, 1.0, 1.1, '540px 1100px'); TOPFADE(sc, 760);
  REF(sc, S('g_ref'), 140, T.o(.1), 380);
  up(el(sc, HY(S('g_a')), 'top:230px;font-size:64px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('자신을') - .3);
  const tg = T.p('그리고') - .2;
  const band = el(sc, '', `left:0;top:1320px;width:${W}px;height:600px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,.95], y:[60,0]}, 'out');
  fade(el(sc, S('g_t'), 'left:370px;top:1365px;width:340px;background:var(--honey);color:#fff;font-size:34px', 'pill'), tg + .1, .3);
  QN(sc, 'g_q', 1450, 56, tg + .25);
 }},
 end: ENDSC('bee-cm-title01_ko.jpg', 54, -330)
};
const ORDER = ['hook','red','lines','name','gospel','end'];
