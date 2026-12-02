const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, 'left:-100px;top:0;width:1280px;height:1920px', 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 72%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const BADGE = (sc, txt, top, t) => fade(el(sc, txt, `left:290px;top:${top}px;width:500px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const VERSE = (sc, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .035); return v; };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/scale-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(el(sc, S('h_a'), 'top:960px;font-size:54px;color:rgba(255,255,255,.8);font-weight:700', 'c'), T.o(.1), .3);
  up(el(sc, S('h_a2'), 'top:1050px;font-size:70px;color:#fff;font-weight:900', 'c'), T.p('선한') - .1);
  POP(el(sc, S('h_b'), 'top:1170px;font-size:92px;line-height:1.25;font-weight:900;color:#fff', 'c'), T.p('그렇다면') - .1);
 }},
 v21: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); VERSE(sc, S('v21'), 560, 90, '#fff', T.o(.1));
  fade(el(sc, S('v21_ref'), 'top:1150px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(.5));
 }},
 standard: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('st_a'), 'left:290px;top:420px;width:500px;background:var(--navy);color:#fff;font-size:38px', 'pill'), T.o(0), .2);
  POP(el(sc, S('st_b'), 'top:560px;font-size:100px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  fade(el(sc, S('st_b2'), 'top:700px;font-size:38px;color:var(--honey);font-weight:700', 'c'), T.o(.5));
  POP(el(sc, S('st_c'), 'top:850px;font-size:96px;line-height:1.25;font-weight:900;color:var(--navy)', 'c'), T.p('하나라도') - .1);
  fade(el(sc, S('st_c2'), 'top:1110px;font-size:38px;color:var(--honey);font-weight:700', 'c'), T.p('하나라도') + .5);
 }},
 word: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('w_t'), 400, T.o(0));
  const card = (top, a, b, t, hi) => { const c = el(sc, `<div style="font-size:86px;font-weight:900;color:var(--navy)" class="serif">${a}</div><div style="font-size:${hi ? 52 : 44}px;line-height:1.35;font-weight:700;color:${hi ? 'var(--ink)' : 'var(--mute)'};margin-top:10px">${b}</div>`,
    `left:90px;top:${top}px;width:900px;padding:34px 0;text-align:center`, 'card'); tw(c, t, .45, {o:[0,1], y:[50,0]}, 'out'); cue(t, 'pop'); };
  card(500, S('w_1'), S('w_1b'), T.o(.1), false);
  card(800, S('w_2'), S('w_2b'), T.p('속량') - .2, true);
 }},
 qn: { min: 2.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('qn_a'), 'top:700px;font-size:62px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('qn_b'), 'top:800px;font-size:124px;line-height:1.2', 'c h1'), T.o(.15));
  cue(T.o(0) + (window.NARR.qn ? window.NARR.qn.dur : 2) + .35, 'break');
 }},
 v13: { min: 4, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/cross-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.1]}, 'io'); cue(T.o(0), 'boom');
  VERSE(sc, S('v13'), 940, 74, '#fff', T.o(.3));
  fade(el(sc, S('v13_ref'), 'top:1360px;font-size:40px;color:var(--honey2);font-weight:700', 'c'), T.o(.8));
 }},
 price: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('pr_a'), 'top:560px;font-size:62px;color:rgba(255,255,255,.7);font-weight:700', 'c'), T.o(0), .25);
  POP(el(sc, S('pr_b').replace('<em>','<em style="color:var(--honey2)">'), 'top:670px;font-size:120px;line-height:1.2;font-weight:900;color:#fff', 'c serif'), T.p('그리스도의') - .1, .45);
  fade(el(sc, S('pr_ref'), 'top:980px;font-size:40px;color:var(--honey2);font-weight:700', 'c'), T.p('그리스도의') + .6);
  up(el(sc, S('pr_c'), 'top:1080px;font-size:56px;color:#fff;font-weight:700', 'c'), T.p('우리가') - .1);
 }},
 benefit: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('bn_t'), 'top:480px;font-size:62px;color:var(--navy);font-weight:900', 'c'), T.o(0), .25);
  const box = (x, a, b, t, img) => { const c = el(sc, `<img src="gal-shorts/img/${img}.png" style="width:100%;border-radius:20px;display:block"><div style="font-size:60px;font-weight:900;color:var(--navy);margin-top:24px">${a}</div><div style="font-size:42px;font-weight:700;color:var(--honey);margin-top:6px">${b}</div>`,
    `left:${x}px;top:600px;width:440px;padding:24px;text-align:center`, 'card'); tw(c, t, .45, {o:[0,1], y:[50,0]}, 'out'); cue(t, 'pop'); };
  box(70, S('bn_1'), S('bn_1b'), T.p('아브라함') - .2, 'stars'); box(570, S('bn_2'), S('bn_2b'), T.p('성령의') - .2, 'bible');
  fade(el(sc, S('bn_ref'), 'top:1330px;font-size:38px;color:var(--honey);font-weight:700', 'c'), T.p('성령의') + .5);
 }},
 blank: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const card = el(sc, '', 'left:70px;top:560px;width:940px;height:540px;background:#fff;border-radius:28px;box-shadow:0 20px 50px rgba(30,58,95,.12);border:1px solid var(--line)', 'abs'); tw(card, T.o(0), .4, {o:[0,1], y:[60,0]}, 'out');
  BADGE(sc, S('bl_t'), 510, T.o(.1));
  const BK = (id, w) => `<span style="display:inline-block;position:relative;width:${w}px;height:1.1em;border-bottom:6px solid var(--honey);vertical-align:-0.15em;margin:0 10px"><span data-a="${id}" style="position:absolute;left:0;right:0;bottom:-10px;text-align:center;color:var(--honey);font-weight:900;opacity:0">${S(id)}</span></span>`;
  const txt = `${BK('bl_1', 170)}사랑하사<br>${BK('bl_2', 170)}위하여<br>자기 자신을 버리신<br>하나님의 아들`;
  const v = el(sc, txt, 'top:650px;font-size:64px;line-height:1.5;font-weight:700;color:var(--ink)', 'c serif'); fade(v, T.o(.3));
  const words = v.querySelectorAll('[data-a]'); let i = 0; const idx = T.p('나를');
  const fill = (id, t) => { const a = v.querySelector(`[data-a="${id}"]`); tw(a, t, .45, {o:[0,1], y:[20,0]}, 'out'); cue(t, 'type'); };
  fill('bl_1', idx - .1); fill('bl_2', T.p('나를', '사랑하사') - .1);
  fade(el(sc, S('bl_ref'), 'top:1140px;font-size:36px;color:var(--honey);font-weight:700', 'c'), T.p('버리셨다') - .2);
 }},
 point: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('pt_a'), 'top:540px;font-size:62px;color:rgba(255,255,255,.8);font-weight:700', 'c'), T.o(.05), .3);
  POP(el(sc, S('pt_b').replace('<em>','<em style="color:var(--honey2)">'), 'top:640px;font-size:96px;font-weight:900;color:#fff', 'c serif'), T.p('아들을') - .1, .45);
  up(el(sc, S('pt_c').replace(/<em>/g,'<em style="color:var(--honey2)">'), 'top:830px;font-size:78px;line-height:1.3;font-weight:900;color:#fff', 'c'), T.p('그 아들은') - .1);
  fade(el(sc, S('pt_ref'), 'top:1080px;font-size:38px;color:var(--honey2);font-weight:700', 'c'), T.p('버리셨습니다') - .2);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/desk-scale-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.08,1.0]}, 'out');
  fade(el(sc, S('g_t'), 'left:290px;top:300px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  const q = el(sc, S('g_q'), 'left:60px;top:400px;width:960px;padding:30px 0;background:rgba(249,247,244,.92);border-radius:28px;font-size:80px;line-height:1.3', 'c h1'); POP(q, T.o(.15));
  const t2 = T.p('학습서') - .2;
  const box = el(sc, '', `left:0;top:1060px;width:${W}px;height:${H - 1060}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  up(el(sc, S('e_a'), 'top:1130px;font-size:62px;font-weight:900;color:#fff', 'c serif'), t2 + .15);
  up(el(sc, S('e_c'), 'top:1230px;font-size:46px;color:var(--honey2);font-weight:700', 'c'), t2 + .35);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1310px;width:400px`, 'abs'), t2 + .5, .5);
  fade(el(sc, S('e_url'), 'top:1430px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .6);
 }}
};
const ORDER = ['hook','v21','standard','word','qn','v13','price','blank','point','end'];  // benefit(3:14)은 길이 때문에 설명란으로
