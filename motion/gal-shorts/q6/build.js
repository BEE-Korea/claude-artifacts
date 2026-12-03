const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, 'left:-100px;top:0;width:1280px;height:1920px', 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 72%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const BADGE = (sc, txt, top, t, w = 500) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const VERSE = (sc, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .03); return v; };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/heir-rags-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(el(sc, S('h_a'), 'top:1060px;font-size:62px;color:rgba(255,255,255,.9);font-weight:700', 'c'), T.o(.1), .3);
  POP(el(sc, S('h_b').replace('<em>','<em style="color:var(--honey2)">'), 'top:1160px;font-size:104px;line-height:1.2;font-weight:900;color:#fff', 'c'), T.p('왜') - .1);
 }},
 abba: { min: 3.6, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/abba-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.12]}, 'io');
  const v = VERSE(sc, S('ab_v').replace('<em>','<em style="color:var(--honey2)">'), 1020, 90, '#fff', T.p('아빠') - .4);
  fade(el(sc, S('ab_ref'), 'top:1270px;font-size:40px;color:var(--honey2);font-weight:700', 'c'), T.p('아빠') + .4);
  fade(el(sc, S('ab_w'), 'left:110px;top:1360px;width:860px;background:rgba(255,255,255,.15);color:#fff;font-size:38px', 'pill'), T.p('어린아이가') - .2);
 }},
 heir: { min: 3.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); VERSE(sc, S('hr_v').replace('<em>','<em style="color:var(--honey2)">'), 520, 84, '#fff', T.o(.1));
  fade(el(sc, S('hr_ref'), 'top:1130px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(.6));
 }},
 but: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('bt_a'), 'top:440px;font-size:64px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  const cal = el(sc, '<svg width="300" height="260" viewBox="0 0 300 260"><rect x="20" y="40" width="260" height="200" rx="20" fill="#fff" stroke="#1e3a5f" stroke-width="8"/><rect x="20" y="40" width="260" height="56" rx="20" fill="#1e3a5f"/><circle cx="85" cy="40" r="12" fill="#e8963e"/><circle cx="215" cy="40" r="12" fill="#e8963e"/><g fill="#e8963e"><rect x="55" y="120" width="40" height="34" rx="6"/><rect x="130" y="120" width="40" height="34" rx="6"/><rect x="205" y="120" width="40" height="34" rx="6"/><rect x="55" y="175" width="40" height="34" rx="6"/><rect x="130" y="175" width="40" height="34" rx="6"/></g></svg>', 'left:390px;top:560px;width:300px;height:260px', 'abs');
  tw(cal, T.o(.1), .45, {o:[0,1], s:[.7,1]}, 'back'); cue(T.o(.1), 'pop');
  VERSE(sc, S('bt_v'), 880, 80, 'var(--navy)', T.p('날과') - .3);
  fade(el(sc, S('bt_ref'), 'top:1120px;font-size:40px;color:var(--honey);font-weight:700', 'c'), T.p('날과') + 1.0);
 }},
 qn: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('qn_a'), 'top:600px;font-size:62px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('qn_b'), 'top:700px;font-size:96px;line-height:1.25', 'c h1'), T.o(.2));
  POP(el(sc, S('qn_c'), 'top:960px;font-size:110px;font-weight:900;color:var(--honey)', 'c'), T.p('왜일까요') - .1);
  cue(T.o(0) + (window.NARR.qn ? window.NARR.qn.dur : 2) + .35, 'break');
 }},
 check: { min: 4.5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('ck_t'), 380, T.o(0), 640); cue(T.o(0), 'boom');
  const row = (i, k, t) => { const r = el(sc, `<span style="display:inline-block;width:66px;height:66px;border:6px solid var(--navy);border-radius:12px;vertical-align:-14px;margin-right:24px;position:relative"><span data-ck style="position:absolute;left:4px;top:-18px;font:900 70px/1 'Noto Sans KR';color:var(--honey);opacity:0">✓</span></span>${S(k)}`, `left:120px;top:${500 + i * 130}px;font-size:56px;font-weight:700;color:var(--navy)`, 'abs');
    fade(r, t - .3, .3); const c = r.querySelector('[data-ck]'); tw(c, t, .35, {o:[0,1], s:[1.5,1]}, 'back'); cue(t, 'tick'); };
  row(0, 'ck_1', T.p('인간의') - .1); row(1, 'ck_2', T.p('눈에') - .1); row(2, 'ck_3', T.p('반드시') - .1);
  POP(el(sc, S('ck_c').replace('<em>','<em style="color:var(--honey)">'), 'top:960px;font-size:76px;line-height:1.3;font-weight:900;color:var(--navy)', 'c'), T.p('옛 우상도') - .2);
 }},
 v9: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); VERSE(sc, S('v9').replace(/<em>/g,'<em style="color:var(--honey2)">'), 520, 82, '#fff', T.o(.1));
  fade(el(sc, S('v9_ref'), 'top:1110px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(.6));
  POP(el(sc, S('v9_w'), 'left:110px;top:1200px;width:860px;background:rgba(255,255,255,.15);color:#fff;font-size:42px', 'pill'), T.p('종 노릇') - .2);
 }},
 point: { min: 3.4, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/abba-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out');
  fade(el(sc, S('pt_a'), 'top:1020px;font-size:74px;line-height:1.3;font-weight:900;color:#fff', 'c'), T.o(.1), .4);
  POP(el(sc, S('pt_b').replace(/<em>/g,'<em style="color:var(--honey2)">'), 'top:1220px;font-size:80px;line-height:1.3;font-weight:900;color:#fff', 'c'), T.o(.1) + (window.NARR.point ? window.NARR.point.dur * .45 : 2), .45);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:380px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, S('g_q'), 'top:500px;font-size:80px;line-height:1.35', 'c h1'), T.o(.15));
  const t2 = T.p('학습서') - .2;
  const box = el(sc, '', `left:0;top:1000px;width:${W}px;height:${H - 1000}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  up(el(sc, S('e_a'), 'top:1080px;font-size:62px;font-weight:900;color:#fff', 'c serif'), t2 + .15);
  up(el(sc, S('e_c'), 'top:1180px;font-size:46px;color:var(--honey2);font-weight:700', 'c'), t2 + .35);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1270px;width:400px`, 'abs'), t2 + .5, .5);
  fade(el(sc, S('e_url'), 'top:1400px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .6);
 }}
};
const ORDER = ['hook','abba','heir','but','qn','check','v9','point','end'];
