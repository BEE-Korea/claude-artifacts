/* 2편 장면 — 공통 도구는 cm-shorts/common.js */
/* 장막 하나(선으로 그림) — 바닥 가운데 x · 바닥 y · 너비 w */
const TENT = (svg, x, y, w, col) => { const h = w * .72;
  return [PATH(svg, `M${x - w / 2} ${y} L${x} ${y - h} L${x + w / 2} ${y}`, 9, col), PATH(svg, `M${x - w * .12} ${y} L${x} ${y - h * .45} L${x + w * .12} ${y}`, 7, col),
    PATH(svg, `M${x} ${y - h} L${x} ${y - h - 40}`, 6, col)]; };
/* 작은 집 아이콘 */
const HUT = (svg, x, y, s, col) => [PATH(svg, `M${x - 60 * s} ${y} L${x - 60 * s} ${y - 70 * s} L${x} ${y - 120 * s} L${x + 60 * s} ${y - 70 * s} L${x + 60 * s} ${y} Z`, 7, col), PATH(svg, `M${x - 14 * s} ${y} L${x - 14 * s} ${y - 40 * s} L${x + 14 * s} ${y - 40 * s} L${x + 14 * s} ${y}`, 5, col)];
const SCENES = {
 hook: { min: 13.3, tin: 'fade', lead: 1.0, build(sc, T) {
  PIC(sc, T, 'bee-cm-title02_ko.jpg', 1.1, 1.0, '540px 1500px').style.top = '430px'; TOPFADE(sc, 820);  // 12/9 관리자 「잘리는 부분이 머리라서」
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  REF(sc, S('h_ref'), 270, T.o(.3), 360);
  const q = el(sc, HY(S('h_q')), 'top:360px;font-size:88px;font-weight:900;color:var(--navy)', 'c serif'); POP(q, T.p('부모를') - .3, .45);
  const t1 = T.p('결혼한 아들') - .3;
  const cov = el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:var(--cream)`, 'abs'); tw(cov, t1, .3, {o:[0,1]}, 'lin'); OUT(q, t1, .2);
  up(el(sc, S('h_a'), 'top:180px;font-size:54px;font-weight:900;color:var(--mute)', 'c serif'), t1 + .1);
  const svg = SVG(sc); tw(svg, t1, .01, {o:[0,1]});
  SHOW(PATH(svg, 'M60 1150 L1020 1150', 6, '#c8bfb4'), 0);
  TENT(svg, 330, 1150, 420, 'var(--navy)').forEach((p, i) => DRAW(p, t1 + .2 + i * .1, .6));
  const tb = T.p('바로 곁') - .5; TENT(svg, 760, 1150, 280, 'var(--honey)').forEach((p, i) => DRAW(p, tb + i * .1, .5));
  const lb = (k, x, t, col) => { const e = el(sc, S(k), `left:${x - 200}px;top:1180px;width:400px;font-size:44px;font-weight:900;color:${col};text-align:center`, 'abs serif'); POP(e, t); };
  lb('h_dad', 330, t1 + .6, 'var(--navy)'); lb('h_son', 760, tb + .3, 'var(--honey)');
  const ar = PATH(svg, 'M560 860 L640 860', 6, 'var(--honey)'); DRAW(ar, T.p('바로 곁') - .1, .3);
  POP(el(sc, S('h_near'), 'left:480px;top:780px;width:240px;font-size:36px;font-weight:900;color:var(--honey);text-align:center', 'abs'), T.p('바로 곁') - .1); cue(T.p('바로 곁') - .1, 'pop');
  const b = el(sc, HY(S('h_b')), 'top:270px;font-size:68px;font-weight:900;color:var(--navy)', 'c serif'); up(b, T.p('바로 곁') - .3);
  const c = el(sc, S('h_c'), 'top:370px;font-size:60px;font-weight:900;color:var(--navy)', 'c serif'); up(c, T.p('장막을') - .3);
  const td = T.p('그런데 왜') - .25; [b, c].forEach(e => OUT(e, td, .2));
  POP(el(sc, HY(S('h_d')), 'top:1330px;font-size:84px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), td, .45);
  // 12/9 관리자 「배경이 사라졌다가 다시 나타나니 끊어지는 것처럼」 → 답 직전 정적(break) 뺌
 }},
 meaning: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const im = el(sc, `<img src="${IMG}bee-cm-leaving_ko_v2.png" alt="" style="width:100%;display:block">`, 'left:40px;top:470px;width:1000px;border-radius:24px;overflow:hidden;box-shadow:0 8px 24px rgba(30,58,95,.12)', 'abs');
  tw(im, T.o(0), .5, {o:[0,1], s:[1.04,1]}, 'out');
  POP(el(sc, HY(S('m_a')), 'top:200px;font-size:72px;font-weight:900;color:var(--navy)', 'c serif'), T.p('이사만') - .3, .4);
  fade(el(sc, S('m_src'), 'top:310px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), T.p('이사만') + .2);
  const b = el(sc, HY(S('m_b')), 'left:60px;top:1330px;width:960px;padding:30px 0;border-radius:30px;background:#fff;font-size:58px;line-height:1.4;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'abs serif');
  POP(b, T.p('사랑과 충성') - .3, .4); cue(T.p('사랑과 충성') - .3, 'pop');
 }},
 story: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const svg = SVG(sc);
  const card = (x, t) => { const c = el(sc, '', `left:${x}px;top:330px;width:470px;height:820px;border-radius:30px;background:#fff;box-shadow:0 8px 24px rgba(30,58,95,.12)`, 'abs'); POP(c, t - .15, .3); sc.append(svg); };
  const t1 = T.p('따로') - .2, t2 = T.p('함께') - .2;
  card(40, t1); card(570, t2);
  const lab = (k, x, top, t, fs, col) => POP(el(sc, S(k), `left:${x}px;top:${top}px;width:470px;font-size:${fs}px;font-weight:900;color:${col};text-align:center`, 'abs serif'), t);
  lab('s_1', 40, 380, t1, 56, 'var(--navy)'); lab('s_2', 570, 380, t2, 56, 'var(--navy)');
  // 따로 살아도 — 떨어진 두 집을 잇는 줄(마음이 묶임)
  HUT(svg, 160, 880, 1.3, 'var(--navy)').forEach(p => DRAW(p, t1 + .1, .5)); HUT(svg, 410, 880, 1.05, 'var(--honey)').forEach(p => DRAW(p, t1 + .2, .5));
  const rope = PATH(svg, 'M180 700 C250 560 350 560 410 735', 7, '#c0392b'); DRAW(rope, T.p('못 떠날') - .2, .5);
  lab('s_1b', 40, 960, T.p('못 떠날') - .1, 46, '#c0392b');
  // 함께 살아도 — 한 지붕 아래 두 방, 첫 자리는 배우자
  HUT(svg, 805, 880, 2.3, 'var(--navy)').forEach(p => DRAW(p, t2 + .1, .5));
  const ok = PATH(svg, 'M765 755 L800 790 L855 720', 10, 'var(--honey)'); DRAW(ok, T.p('떠날 수 있습니다') - .2, .4);
  lab('s_2b', 570, 960, T.p('떠날 수 있습니다') - .1, 46, 'var(--honey)');
  fade(el(sc, S('s_n'), 'top:1230px;font-size:36px;font-weight:700;color:var(--mute)', 'c'), T.p('학습서의') - .2);
 }},
 honor: { min: 6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const q = el(sc, HY(S('o_q')), 'top:340px;font-size:70px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'); POP(q, T.o(.1), .4);
  REF(sc, S('o_ref'), 690, T.p('성경은') - .2, 400);
  const v = el(sc, HY(S('o_v')), 'top:790px;font-size:110px;font-weight:900;color:var(--navy)', 'c serif'); POP(v, T.p('네 부모를') - .2, .45); cue(T.p('네 부모를') - .2, 'boom');
  const chipx = (k, x, t) => { const e = el(sc, S(k), `left:${x}px;top:1060px;width:420px;background:var(--navy);color:#fff;font-size:46px;padding:22px 0`, 'pill'); POP(e, t); cue(t, 'pop'); };
  chipx('o_1', 100, T.p('공경도') - .2); chipx('o_2', 560, T.p('돌봄도') - .2);
  fade(el(sc, S('o_n'), 'top:1240px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), T.p('끝내지') - .1);
 }},
 gospel: { min: 8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const tug = el(sc, `<img src="${IMG}bee-cm-tug_ko.png" alt="" style="width:100%;display:block">`, 'left:0;top:420px;width:1080px', 'abs'); tw(tug, T.o(0), .4, {o:[0,1]});
  tw(tug.firstChild, T.o(0), 2.5, {x:[-12, 12]}, 'io');
  POP(el(sc, HY(S('p_a')), 'top:230px;font-size:66px;font-weight:900;color:var(--navy)', 'c serif'), T.p('다칠까') - .3, .4);
  const tg = T.p('그러나') - .2;
  const band = el(sc, '', `left:0;top:1100px;width:${W}px;height:820px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  fade(el(sc, S('p_c'), 'left:290px;top:1160px;width:500px;background:var(--honey);color:#fff;font-size:36px', 'pill'), tg + .1, .3);
  QN(sc, 'p_q', 1270, 64, T.p('얻어 낼') - .3);
  fade(el(sc, S('p_t'), 'top:1500px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), T.p('얻어 낼') + .3);
  // 그 사랑 안에서 → 축복 속의 작별(agy 그림)
  const th = T.p('그 사랑 안에서') - .3;
  const f = FULL(sc, IMG + 'agy-c2/honor.jpg'); tw(f, th, .6, {o:[0,1]}, 'lin'); tw(f, th, T.len - (th - T.o(0)) - .3, {s:[1.08,1]}, 'out'); cue(th, 'whoosh');
  const tf = TOPFADE(sc, 640); tw(tf, th, .6, {o:[0,1]}, 'lin');
  up(el(sc, HY(S('p_end')), 'top:190px;font-size:76px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), th + .3);
 }},
 end: ENDSC('bee-cm-title02_ko.jpg', 46, -230)
};
const ORDER = ['hook','meaning','story','honor','gospel','end'];
