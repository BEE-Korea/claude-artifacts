/* 8편 장면 — 공통 도구는 cm-shorts/common.js · 새 agy 그림 없음(11과 표지 · 학습서 「영적 연합」 그림 왼쪽 · 블록은 화면에서 쌓음 · 끝은 1편 표지) */
const SCENES = {
 hook: { min: 10, tin: 'fade', lead: 1.0, build(sc, T) {
  const pc = PIC(sc, T, 'bee-cm-title11_ko.jpg', 1.1, 1.0, '540px 1500px'); pc.style.top = '600px'; TOPFADE(sc, 900);
  BADGE(sc, S('h_t'), 170, T.o(0), 480);
  const q = el(sc, HY(S('h_q')), 'left:60px;top:280px;width:960px;padding:44px 0;border-radius:30px;background:#fff;font-size:66px;line-height:1.35;font-weight:900;color:var(--navy);text-align:center;box-shadow:0 8px 24px rgba(30,58,95,.15)', 'abs serif');
  POP(q, T.o(.05), .45);
  const s = el(sc, S('h_src'), 'top:700px;font-size:34px;font-weight:700;color:var(--mute)', 'c'); fade(s, T.p('학습서가') - .2);
  const t2 = T.p('그렇다면') - .3; OUT(q, t2, .25); OUT(s, t2, .25);
  up(el(sc, HY(S('h_q2')), 'top:300px;font-size:84px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), t2 + .15); cue(t2 + .15, 'whoosh');
 }},
 choice: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const f = FULL(sc, IMG + 'bee-cm-title11_ko.jpg'); f.style.top = '480px'; f.style.transformOrigin = '640px 1100px'; tw(f, T.o(0), T.len - .25, {s:[1.3,1.18]}, 'io'); cue(T.o(0), 'swipe');
  TOPFADE(sc, 820);
  POP(el(sc, HY(S('c_q')), 'top:280px;font-size:72px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('부부 사랑') - .3, .45);
  fade(el(sc, S('c_src'), 'top:520px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), T.p('의지적') - .2);
 }},
 grace: { min: 9, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const glow = el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:radial-gradient(circle at 50% 62%,rgba(232,163,61,.55),rgba(232,163,61,0) 60%)`, 'abs'); glow.style.opacity = 0;
  const a = el(sc, HY(S('r_a')), 'top:330px;font-size:80px;line-height:1.3;font-weight:900;color:rgba(255,255,255,.85)', 'c serif'); POP(a, T.o(.05), .4);
  const tb = T.p('하나님의 무한한') - .3;
  tw(glow, tb, 1.2, {o:[0,1]}, 'out');
  up(el(sc, HY(S('r_b')), 'top:620px;font-size:76px;font-weight:900;color:#fff', 'c serif'), tb); cue(tb, 'pop');
  const tv = T.p('내 은혜가') - .3;
  fade(el(sc, S('r_ref'), 'left:320px;top:1040px;width:440px;background:var(--honey);color:#fff;font-size:38px', 'pill'), tv - .1);
  QN(sc, 'r_q', 1170, 96, tv);
 }},
 blocks: { min: 12, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); cue(T.o(0), 'swipe');
  BADGE(sc, S('b_t'), 200, T.o(.05), 560);
  fade(el(sc, S('b_src'), 'top:300px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), T.o(.3));
  fade(el(sc, '', 'left:70px;top:1410px;width:940px;height:14px;background:rgba(30,58,95,.18);border-radius:7px', 'abs'), T.o(.2));
  const blk = (k, ks, x, top, w, h, bg, col, t) => {
    const b = el(sc, `<div style="font-size:${h > 220 ? 88 : 74}px;font-weight:900;color:${col}">${S(k)}</div>${ks ? `<div style="font-size:34px;font-weight:700;color:${col};opacity:.75;margin-top:6px">${S(ks)}</div>` : ''}`,
      `left:${x}px;top:${top}px;width:${w}px;height:${h}px;border-radius:22px;background:${bg};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:inset 0 -14px 0 rgba(0,0,0,.12),0 10px 24px rgba(30,58,95,.18)`, 'abs serif');
    tw(b, t, .45, {o:[0,1], y:[-260,0]}, 'out'); cue(t + .35, 'boom'); return b; };
  blk('b_1', '', 70, 1170, 940, 240, 'linear-gradient(180deg,#e8a33d,#c98a2c)', '#fff', T.p('바닥에') - .2);
  blk('b_2', 'b_2s', 190, 950, 700, 220, 'linear-gradient(180deg,#efe3cc,#d9c6a3)', 'var(--navy)', T.p('헌신') - .4);
  blk('b_3', 'b_3s', 300, 730, 480, 220, 'linear-gradient(180deg,#efe3cc,#d9c6a3)', 'var(--navy)', T.p('수용') - .4);
  fade(el(sc, S('b_safe'), 'left:80px;top:1500px;width:920px;font-size:32px;line-height:1.45;font-weight:700;color:#8a5a44;text-align:center', 'abs'), T.p('수용') + .2);
 }},
 gospel: { min: 12, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const pill = (k, x, t) => { POP(el(sc, S(k), `left:${x}px;top:180px;width:360px;background:var(--navy);color:#fff;font-size:48px;font-weight:900`, 'pill'), t); cue(t, 'pop'); };
  pill('g_1', 150, T.p('안전감') - .3); pill('g_2', 570, T.p('중요감') - .3);
  const to = T.p('오직') - .3;
  fade(el(sc, S('g_s'), 'top:300px;font-size:36px;font-weight:800;color:var(--honey)', 'c'), T.p('부부든') - .2);
  POP(el(sc, HY(S('g_q')), 'top:360px;font-size:66px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), to, .45);
  fade(el(sc, S('g_src'), 'top:560px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), to + .5);
  const im = el(sc, `<img src="${IMG}c8-oneness-spirit.jpg" alt="" style="width:100%;display:block">`, 'left:250px;top:640px;width:580px;height:751px;overflow:hidden;border-radius:30px;background:#fff;box-shadow:0 8px 24px rgba(30,58,95,.12)', 'abs');
  tw(im, to + .2, .5, {o:[0,1], y:[40,0]}, 'out');
  const tg = T.p('우리가 얼마나') - .3;
  const band = el(sc, '', `left:0;top:1440px;width:${W}px;height:480px;background:var(--navy)`, 'abs'); tw(band, tg, .45, {o:[0,1], y:[80,0]}, 'out');
  QN(sc, 'g_a', 1510, 58, tg + .2);
  QN(sc, 'g_b', 1640, 50, T.p('대가 없이') - .3);
 }},
 end: ENDSC('bee-cm-title01_ko.jpg', 56, -330)
};
const ORDER = ['hook','choice','grace','blocks','gospel','end'];
