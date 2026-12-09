const SCENES = {
 hook: { min: 4, tin: 'fade', lead: 1.0, build(sc, T) {
  PIC(sc, T, 'c4-night.jpg'); TOPFADE(sc, 760);
  BADGE(sc, S('h_t'), 150, T.o(0), 460);
  up(el(sc, S('h_a'), 'top:250px;font-size:58px;font-weight:900;color:var(--mute)', 'c serif'), T.p('몇 달') - .2);
  POP(el(sc, S('h_b'), 'top:340px;font-size:70px;font-weight:900;color:var(--navy)', 'c serif'), T.p('응답이') - .3, .45);
  POP(el(sc, HY(S('h_c')), 'top:450px;font-size:84px;line-height:1.2;font-weight:900;color:var(--navy)', 'c serif'), T.p('하나님이') - .3, .45);
  cue(T.o(T.len - XF), 'break');
 }},
 daniel: { min: 7, tin: 'dip', build(sc, T) {
  PIC(sc, T, 'c4-daniel.jpg', 1.0, 1.1, '540px 1200px'); TOPFADE(sc, 800);
  const c = el(sc, S('d_c'), 'left:190px;top:170px;width:700px;background:#fff;color:var(--navy);font-size:42px;padding:16px 0;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'pill'); up(c, T.p('삼 주') - .3);
  const tv = T.p('이런 말을') - .2;
  OUT(c, tv - .1);
  REF(sc, S('d_ref'), 150, tv, 380);
  const v = el(sc, UL(S('d_v')), 'top:240px;font-size:48px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, tv + .1, .4);
  wipe(v.querySelector('[data-ul]'), T.p('첫날부터') - .1, .5);
 }},
 answer: { min: 8, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  fade(el(sc, S('a_t'), 'left:340px;top:300px;width:400px;background:var(--honey);color:#fff;font-size:38px', 'pill'), T.o(0), .2);
  QN(sc, 'a_q1', 440, 60, T.p('기도의 모든') - .3);
  fade(el(sc, '', 'left:240px;top:780px;width:600px;height:4px;background:rgba(255,255,255,.25)', 'abs'), T.p('욥은') - .4);
  QN(sc, 'a_q2', 860, 54, T.p('욥은') - .3);
  fade(el(sc, S('a_src'), 'top:1160px;font-size:32px;font-weight:700;color:rgba(255,255,255,.7)', 'c'), T.p('욥은') + .5);
 }},
 spirit: { min: 9, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  const svg = SVG(sc);
  const ring = PATH(svg, 'M540 210 A 110 110 0 1 1 539.9 210', 9, 'var(--honey)'); DRAW(ring, T.o(.1), 1.2);
  const hand = PATH(svg, 'M540 320 L540 250 M540 320 L600 350', 9, 'var(--navy)'); DRAW(hand, T.o(.3), .5);
  const tq = T.p('성령님이 우리의') - .4;
  QC(sc, 's_q', 500, 50, tq);
  fade(el(sc, S('s_src'), 'top:760px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), tq + .4);
  const tr = T.p('무엇을') - .4;
  REF(sc, S('s_ref'), 940, tr, 340);
  const v = el(sc, UL(S('s_v')), 'top:1040px;font-size:50px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, tr + .1, .4);
  wipe(v.querySelector('[data-ul]'), T.p('친히') - .3, .6);
 }},
 keep: { min: 7, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  REF(sc, S('k_ref'), 170, T.o(0), 380);
  const v = el(sc, UL(S('k_v')), 'top:270px;font-size:64px;line-height:1.4;font-weight:900;color:var(--navy)', 'c serif'); fade(v, T.o(.1), .4);
  wipe(v.querySelector('[data-ul]'), T.p('낙심하지') - .1, .5);
  /* 세 이레(21일) 달력 — 하루씩 채워지고 마지막 칸 = 응답 */
  const t0 = T.p('다니엘도') - .5, t1 = T.p('응답이 보일') + .2, x0 = 150, y0 = 620, cw = 112, gap = 14;
  for (let i = 0; i < 21; i++) {
    const r = Math.floor(i / 7), c = i % 7, t = t0 + (t1 - t0) * i / 20;
    const last = i === 20;
    const e = el(sc, i === 0 ? S('k_day') : last ? S('k_ok') : '', `left:${x0 + c * (cw + gap)}px;top:${y0 + r * (cw + gap)}px;width:${cw}px;height:${cw}px;line-height:${cw}px;border-radius:16px;background:${last ? 'var(--honey)' : i === 0 ? 'var(--navy)' : '#e3ddd4'};color:#fff;font-size:30px;font-weight:900;text-align:center`, 'abs');
    if (last) { POP(e, t, .45); cue(t, 'boom'); } else fade(e, t, .15);
  }
  fade(el(sc, S('k_n'), 'top:1060px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), t1 + .2);
 }},
 end: ENDSC('cover-015.jpg', 64, -880)
};
const ORDER = ['hook','daniel','answer','spirit','keep','end'];
