/* 3편 장면 — 공통 도구는 cm-shorts/common.js */
/* 사람 아이콘(학습서 그림 5.1 모양) — 머리 가운데 x · 바닥 y · 크기 s */
const PERSON = (svg, x, y, s, col) => { const c = document.createElementNS(NS, 'circle');
  c.setAttribute('cx', x); c.setAttribute('cy', y - 150 * s); c.setAttribute('r', 46 * s); c.setAttribute('fill', col); c.style.opacity = 0; svg.append(c);
  const b = PATH(svg, `M${x - 80 * s} ${y} L${x - 80 * s} ${y - 50 * s} Q${x - 80 * s} ${y - 90 * s} ${x - 40 * s} ${y - 90 * s} L${x + 40 * s} ${y - 90 * s} Q${x + 80 * s} ${y - 90 * s} ${x + 80 * s} ${y - 50 * s} L${x + 80 * s} ${y} Z`, 1, col, col);
  b.style.opacity = 0; return [c, b]; };
/* 채움이 있는 선 — 그려지기 전에는 안 보이게 */
const DRAWF = (p, t, d) => { p.style.opacity = 0; tw(p, t, .15, {o:[0,1]}, 'lin'); DRAW(p, t, d); };
const SHOWP = (ps, t) => ps.forEach(p => tw(p, t, .3, {o:[0,1]}, 'out'));
/* 백열전구 · 형광등 — 가운데 x, y · 크기 s */
const BULB = (svg, x, y, s) => [PATH(svg, `M${x - 22 * s} ${y + 30 * s} C${x - 60 * s} ${y} ${x - 50 * s} ${y - 60 * s} ${x} ${y - 60 * s} C${x + 50 * s} ${y - 60 * s} ${x + 60 * s} ${y} ${x + 22 * s} ${y + 30 * s} Z`, 6, '#d4a017', '#fbe7a1'),
  PATH(svg, `M${x - 20 * s} ${y + 42 * s} L${x + 20 * s} ${y + 42 * s} M${x - 18 * s} ${y + 54 * s} L${x + 18 * s} ${y + 54 * s} M${x - 14 * s} ${y + 66 * s} L${x + 14 * s} ${y + 66 * s}`, 6, 'var(--navy)'),
  PATH(svg, `M${x - 12 * s} ${y - 10 * s} q6 -10 12 0 q6 10 12 0`, 4, '#d4a017')];
const TUBE = (svg, x, y, w) => [PATH(svg, `M${x - w / 2 + 22} ${y - 22} L${x + w / 2 - 22} ${y - 22} Q${x + w / 2} ${y - 22} ${x + w / 2} ${y} Q${x + w / 2} ${y + 22} ${x + w / 2 - 22} ${y + 22} L${x - w / 2 + 22} ${y + 22} Q${x - w / 2} ${y + 22} ${x - w / 2} ${y} Q${x - w / 2} ${y - 22} ${x - w / 2 + 22} ${y - 22} Z`, 6, '#6b7a8f', '#fff'),
  PATH(svg, `M${x - w / 2 + 40} ${y} L${x + w / 2 - 40} ${y}`, 7, '#6b7a8f')];
const SCENES = {
 hook: { min: 12, tin: 'fade', lead: 1.0, build(sc, T) {
  const pc = PIC(sc, T, 'bee-cm-title05_ko.jpg', 1.1, 1.0, '540px 1500px'); pc.style.top = '570px'; TOPFADE(sc, 760);  // 12/9 관리자 「잘리는 부분이 머리라서」 → 그림을 내려 머리가 글자 아래로
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  const q = el(sc, HY(S('h_q')), 'top:290px;font-size:90px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); POP(q, T.o(.05), .45);
  // 진오의 부탁대로 → 형광등을 들고 온 보람 · 머리를 긁는 진오 (agy 그림)
  const t1 = T.p('진오의') - .3;
  const f = FULL(sc, IMG + 'agy-c3/tube.jpg'); f.style.opacity = 0; f.style.transformOrigin = '540px 1300px';
  tw(f, t1, .5, {o:[0,1]}, 'lin'); tw(f, t1, T.len - (t1 - T.o(0)) - .3, {s:[1.12,1]}, 'out'); cue(t1, 'whoosh'); OUT(q, t1, .2);
  const tf = TOPFADE(sc, 700); tf.style.opacity = 0; tw(tf, t1, .5, {o:[0,1]}, 'lin');
  const b = el(sc, HY(S('h_b')), 'top:220px;font-size:68px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); up(b, t1 + .2);
  const td = T.p('만족스럽지') - .5; OUT(b, td, .2);
  POP(el(sc, HY(S('h_d')), 'top:220px;font-size:74px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), td + .1, .4); cue(td + .1, 'pop');
 }},
 words: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  // 같은 낱말 「전등」 — 둘의 머릿속 그림은 달랐다(5과 33 · 그림 5.1)
  POP(el(sc, S('w_word'), 'left:340px;top:1440px;width:400px;background:#fff;border-radius:60px;padding:18px 0;font-size:60px;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 6px 18px rgba(30,58,95,.12)', 'abs serif'), T.o(.1)); cue(T.o(.1), 'pop');
  const bub = (x, src, who, t) => {
    const c = el(sc, `<img src="${IMG}agy-c3/${src}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">`, `left:${x - 245}px;top:640px;width:490px;height:490px;border-radius:50%;overflow:hidden;background:#fff;border:8px solid #fff;box-shadow:0 10px 28px rgba(30,58,95,.16)`, 'abs');
    tw(c, t, .4, {o:[0,1], s:[.7,1]}, 'back'); cue(t, 'pop');
    fade(el(sc, S(who), `left:${x - 245}px;top:570px;width:490px;font-size:40px;font-weight:900;color:var(--mute);text-align:center`, 'abs serif'), t);
    // 생각 방울 두 개 — 아래 「전등」 쪽으로
    [[x + (x < 540 ? 90 : -90), 1260, 34], [x + (x < 540 ? 150 : -150), 1350, 22]].forEach(([cx, cy, r]) => fade(el(sc, '', `left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:#fff;box-shadow:0 4px 12px rgba(30,58,95,.12)`, 'abs'), t + .1, .3)); };
  const ta = T.p('백열전구') - .4, tb = T.p('형광등') - .4;
  bub(285, 'bulb.jpg', 'w_ja', ta); bub(795, 'tubeonly.jpg', 'w_ba', tb);
  const lb = (k, x, t) => POP(el(sc, S(k), `left:${x - 200}px;top:1150px;width:400px;font-size:54px;font-weight:900;color:var(--navy);text-align:center`, 'abs serif'), t);
  lb('w_a', 285, ta + .3); lb('w_b', 795, tb + .3);
  const tw1 = T.p('말은 같았지만') - .3;
  POP(el(sc, HY(S('w_t')), 'top:200px;font-size:80px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), tw1, .45); cue(tw1, 'whoosh');
  fade(el(sc, S('w_src'), 'top:1600px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), tw1 + .4);
 }},
 define: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  BADGE(sc, S('d_t'), 170, T.o(.1), 560);
  const card = el(sc, HY(S('d_q')), 'left:60px;top:270px;width:960px;padding:40px 0;border-radius:30px;background:#fff;font-size:60px;line-height:1.45;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'abs serif');
  POP(card, T.p('듣는 사람이') - .3, .4); cue(T.p('듣는 사람이') - .3, 'pop');
  const t4 = T.p('그래서') - .2;
  POP(el(sc, S('d_n'), 'left:290px;top:760px;width:500px;background:var(--honey);color:#fff;font-size:40px', 'pill'), t4);
  // 4. 확인 「형광등이요?」 — 형광등 그림 옆에
  const ty = T.p('형광등이요') - .3;
  const tu = el(sc, `<img src="${IMG}agy-c3/tubeonly.jpg" alt="" style="width:100%;display:block">`, 'left:90px;top:840px;width:240px;height:240px;border-radius:50%;overflow:hidden;border:6px solid #fff;box-shadow:0 6px 18px rgba(30,58,95,.14)', 'abs');
  tw(tu, ty, .35, {o:[0,1], s:[.7,1]}, 'back');
  POP(el(sc, S('d_4'), 'left:350px;top:905px;width:640px;font-size:74px;font-weight:900;color:#c0392b;text-align:left', 'abs serif'), ty + .1); cue(ty + .1, 'pop');
  // 5. 자각 · 6. 다시 말함 — 백열전구(agy 그림) · 웃는 두 사람 그림(clear.jpg)은 그림 한도가 풀리면(12/10 새벽) 다시
  const tx = T.p('아,') - .2;
  const bu = el(sc, `<img src="${IMG}agy-c3/bulb.jpg" alt="" style="width:100%;height:100%;object-fit:cover;display:block">`, 'left:290px;top:1130px;width:500px;height:500px;border-radius:50%;overflow:hidden;border:10px solid #fff;box-shadow:0 10px 28px rgba(30,58,95,.16)', 'abs');
  tw(bu, tx, .45, {o:[0,1], s:[.6,1]}, 'back'); cue(tx, 'whoosh');
  POP(el(sc, S('d_5'), 'left:150px;top:1180px;width:140px;font-size:170px;font-weight:900;color:#c0392b;text-align:center', 'abs serif'), tx + .15, .4);
  const tz = T.p('백열전구요') - .2;
  POP(el(sc, S('d_6'), 'left:290px;top:1680px;width:500px;background:var(--navy);color:#fff;font-size:56px;padding:20px 0', 'pill'), tz); cue(tz, 'pop');
  fade(el(sc, S('d_src'), 'top:1830px;font-size:28px;font-weight:700;color:var(--mute)', 'c'), tz + .4);
 }},
 heart: { min: 7, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  // 전등도 엇갈린 그 장면(형광등을 든 보람 · 머리 긁는 진오)에서 묻는다
  const f0 = FULL(sc, IMG + 'agy-c3/tube.jpg'); tw(f0, T.o(0), 2.5, {s:[1.0,1.06]}, 'io'); TOPFADE(sc, 700);
  const a = el(sc, HY(S('r_a')), 'top:220px;font-size:80px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); POP(a, T.o(.05), .45);
  const th = T.p('고개를') - .3; OUT(a, th, .2);
  const f = FULL(sc, IMG + 'agy-c3/listen.jpg'); f.style.opacity = 0; tw(f, th, .6, {o:[0,1]}, 'lin'); tw(f, th, T.len - (th - T.o(0)) - .3, {s:[1.1,1]}, 'out'); cue(th, 'whoosh');
  const tf = TOPFADE(sc, 640); tf.style.opacity = 0; tw(tf, th, .6, {o:[0,1]}, 'lin');
  POP(el(sc, S('r_q'), 'top:170px;font-size:100px;font-weight:900;color:var(--navy)', 'c serif'), T.p('응,') - .2, .45); cue(T.p('응,') - .2, 'pop');
  up(el(sc, HY(S('r_b')), 'top:340px;font-size:60px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('말만') - .3);
  fade(el(sc, S('r_src'), 'top:510px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), T.p('말만') + .3);
 }},
 gospel: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const svg = SVG(sc);
  const circ = (cx, cy, r, fill, stroke) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', r); c.setAttribute('fill', fill); c.setAttribute('stroke', stroke); c.setAttribute('stroke-width', 6); c.style.transformOrigin = `${cx}px ${cy}px`; c.style.opacity = 0; svg.append(c); return c; };
  const me = circ(540, 720, 300, 'rgba(232,163,61,.25)', 'var(--honey)'); tw(me, T.o(.1), .5, {o:[0,1], s:[.4,1]}, 'out');
  const lm = el(sc, S('g_me'), 'top:690px;font-size:56px;font-weight:900;color:var(--honey)', 'c serif'); fade(lm, T.o(.3));
  POP(el(sc, HY(S('g_a')), 'top:180px;font-size:66px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('나의 세계') - .3, .4);
  const tg = T.p('그러나') - .2;
  const band = el(sc, '', `left:0;top:1080px;width:${W}px;height:840px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  const rf = el(sc, S('g_ref'), `left:340px;top:1140px;width:400px;background:var(--honey);color:#fff;font-size:38px`, 'pill'); fade(rf, tg + .1);
  const q1 = QN(sc, 'g_q', 1250, 62, tg + .4);
  const n1 = el(sc, S('g_n'), 'top:1530px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'); fade(n1, T.p('부인하고') - .1);
  const tc = T.p('그 조건 없는') - .3;
  [rf, q1, n1].forEach(e => OUT(e, tc, .25));
  fade(el(sc, S('g_c'), 'left:290px;top:1140px;width:500px;background:var(--honey);color:#fff;font-size:36px', 'pill'), tc + .2, .3);
  QN(sc, 'g_q2', 1250, 62, tc + .3);
  fade(el(sc, S('g_t'), 'top:1530px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), tc + .7);
  // 귀 기울여 들음 → 나의 세계가 줄고 상대방의 세계가 자리를 얻는다
  const tl = T.p('귀 기울여') - .3;
  tw(me, tl, .7, {s:[1,.62], x:[0,-170]}, 'io'); tw(lm, tl, .7, {x:[0,-170], s:[1,.8]}, 'io');
  const you = circ(540, 720, 300, 'rgba(30,58,95,.12)', 'var(--navy)'); tw(you, tl + .2, .6, {o:[0,1], s:[.3,.62], x:[0,170]}, 'out');
  fade(el(sc, S('g_you'), 'left:510px;top:695px;width:400px;font-size:46px;font-weight:900;color:var(--navy);text-align:center', 'abs serif'), tl + .5);
 }},
 end: (() => { const e = ENDSC('bee-cm-title05_ko.jpg', 62, -120); const b0 = e.build;
   e.build = (sc, T) => { b0(sc, T); fade(el(sc, S('q_s'), 'top:560px;font-size:32px;line-height:1.4;font-weight:700;color:var(--mute)', 'c'), T.o(1.0)); }; return e; })()
};
const ORDER = ['hook','words','define','heart','gospel','end'];
