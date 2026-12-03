const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, 'left:-100px;top:0;width:1280px;height:1920px', 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 72%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const BADGE = (sc, txt, top, t) => fade(el(sc, txt, `left:290px;top:${top}px;width:500px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const VERSE = (sc, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .03); return v; };
const PERSON = (sc, T, img, a, b, v, ref, tv) => {
  const f = FULL(sc, `gal-shorts/img/${img}.jpg`); tw(f, T.o(0), T.len - .25, {s:[1.0,1.1]}, 'io');
  POP(el(sc, S(a), 'top:960px;font-size:104px;font-weight:900;color:#fff', 'c serif'), T.o(.1));
  fade(el(sc, S(b), 'top:1100px;font-size:48px;color:var(--honey2);font-weight:700', 'c'), T.o(.4));
  const q = el(sc, S(v), 'top:1200px;font-size:52px;line-height:1.4;font-weight:700;color:#fff', 'c serif'); chars(q, tv, .025);
  fade(el(sc, S(ref), 'top:1360px;font-size:38px;color:var(--honey2);font-weight:700', 'c'), tv + 1.0);
};
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/door-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(el(sc, S('h_a'), 'top:1060px;font-size:62px;color:#fff;font-weight:900', 'c'), T.o(.1), .3);
  POP(el(sc, S('h_b'), 'top:1170px;font-size:104px;line-height:1.2;font-weight:900;color:#fff', 'c'), T.p('바울은') - .1);
 }},
 word: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('w_t'), 560, T.o(0));
  POP(el(sc, S('w_a'), 'top:680px;font-size:130px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  up(el(sc, S('w_b'), 'top:880px;font-size:66px;line-height:1.35;font-weight:900;color:var(--navy)', 'c'), T.p('하나님이') - .1);
 }},
 timothy: { min: 3.6, tin: 'cut', build(sc, T) { PERSON(sc, T, 'timothy-full', 't_a', 't_b', 't_v', 't_ref', T.p('그 지역') - .3); }},
 titus: { min: 3.6, tin: 'cut', build(sc, T) { PERSON(sc, T, 'titus-full', 'ti_a', 'ti_b', 'ti_v', 'ti_ref', T.p('끝까지') - .3); }},
 ox: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('ox_t'), 420, T.o(0));
  POP(el(sc, S('ox_q'), 'top:540px;font-size:86px;line-height:1.3', 'c h1'), T.o(.1));
  const O = el(sc, 'O', 'left:270px;top:820px;width:200px;height:200px;border-radius:50%;border:8px solid var(--line);font:900 120px/184px "Noto Sans KR";text-align:center;color:var(--mute)', 'abs');
  const X = el(sc, '✕', 'left:610px;top:820px;width:200px;height:200px;border-radius:50%;border:8px solid var(--line);font:900 120px/184px "Noto Sans KR";text-align:center;color:var(--mute)', 'abs');
  fade(O, T.o(.3)); fade(X, T.o(.3));
  const tA = T.p('아닙니다') - .15;
  cue(tA - .05, 'break');
  const ring = el(sc, '', 'left:590px;top:800px;width:240px;height:240px;border-radius:50%;border:12px solid var(--honey);box-sizing:border-box', 'abs'); tw(ring, tA, .4, {o:[0,1], s:[1.3,1]}, 'back'); cue(tA, 'pop');
  tw(X, tA, .3, {o:[1,1]}); X.style.color = 'var(--navy)';
  up(el(sc, S('ox_a'), 'top:1100px;font-size:60px;font-weight:900;color:var(--navy)', 'c'), tA + .3);
 }},
 contrast: { min: 3.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  const d = el(sc, '<img src="gal-shorts/img/door-full.jpg" style="width:100%;opacity:.12">', 'left:-100px;top:0;width:1280px', 'abs');
  const row = (top, a, b, t) => { up(el(sc, `<span style="color:var(--honey2)">${a}</span>&nbsp;&nbsp;${b.replace(/<em>/g,'<em style="color:var(--honey2)">')}`, `top:${top}px;font-size:70px;font-weight:900;color:#fff`, 'c'), t); };
  row(620, S('c_1'), S('c_1b'), T.o(.1)); row(780, S('c_2'), S('c_2b'), T.p('디도는') - .1);
  fade(el(sc, S('c_3'), 'top:980px;font-size:56px;color:rgba(255,255,255,.8);font-weight:700', 'c'), T.p('기준은') - .3);
 }},
 v5: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); const v = VERSE(sc, S('v5'), 560, 80, '#fff', T.o(.1));
  const u = v.querySelector('em'); if (u) { u.style.borderBottom = '10px solid var(--honey)'; tw(u, T.p('너희') - .1, .5, {s:[1,1.15]}, 'back'); tw(u, T.p('너희') + .4, .4, {s:[1.15,1]}, 'io'); }
  fade(el(sc, S('v5_ref'), 'top:1180px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(.6));
 }},
 point: { min: 3.4, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/door-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.08]}, 'io');
  const a = el(sc, S('pt_a'), 'top:1000px;font-size:72px;line-height:1.3;font-weight:900;color:#fff', 'c'); fade(a, T.o(.1), .4);
  POP(el(sc, S('pt_b').replace(/<em>/g,'<em style="color:var(--honey2)">'), 'top:1200px;font-size:80px;line-height:1.3;font-weight:900;color:#fff', 'c'), T.o(.1) + (window.NARR.point ? window.NARR.point.dur * .45 : 2), .45);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:380px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, S('g_q'), 'top:500px;font-size:86px;line-height:1.3', 'c h1'), T.o(.15));
  const t2 = T.p('학습서') - .2;
  const box = el(sc, '', `left:0;top:1000px;width:${W}px;height:${H - 1000}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  up(el(sc, S('e_a'), 'top:1080px;font-size:62px;font-weight:900;color:#fff', 'c serif'), t2 + .15);
  up(el(sc, S('e_c'), 'top:1180px;font-size:46px;color:var(--honey2);font-weight:700', 'c'), t2 + .35);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1270px;width:400px`, 'abs'), t2 + .5, .5);
  fade(el(sc, S('e_url'), 'top:1400px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .6);
 }}
};
const ORDER = ['hook','word','timothy','titus','ox','contrast','v5','point','end'];
