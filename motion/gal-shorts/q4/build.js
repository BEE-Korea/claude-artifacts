const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, 'left:-100px;top:0;width:1280px;height:1920px', 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 72%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const BADGE = (sc, txt, top, t) => fade(el(sc, txt, `left:290px;top:${top}px;width:500px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/table-empty-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(el(sc, S('h_a'), 'top:1080px;font-size:56px;color:rgba(255,255,255,.85);font-weight:700', 'c'), T.o(.1), .3);
  POP(el(sc, S('h_b'), 'top:1180px;font-size:100px;line-height:1.2;font-weight:900;color:#fff', 'c'), T.p('바울은') - .1);
 }},
 before: { min: 3.6, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/bread-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.12]}, 'io');
  fade(el(sc, S('b_a'), 'left:290px;top:980px;width:500px;background:rgba(255,255,255,.15);color:#fff;font-size:40px', 'pill'), T.o(0), .25);
  up(el(sc, S('b_b'), 'top:1080px;font-size:56px;color:#fff;font-weight:700', 'c'), T.o(.3));
  POP(el(sc, S('b_c'), 'top:1190px;font-size:82px;line-height:1.25;font-weight:900;color:#fff', 'c'), T.p('하나님 나라') - .2);
  fade(el(sc, S('b_ref'), 'top:1420px;font-size:38px;color:var(--honey2);font-weight:700', 'c'), T.p('하나님 나라') + .5);
 }},
 retreat: { min: 3.6, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/table-empty-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.15,1.05], x:[0,-60]}, 'io');
  const v = el(sc, S('r_v'), 'top:1060px;font-size:76px;line-height:1.35;font-weight:900;color:#fff', 'c serif'); chars(v, T.p('할례자들을') - .3, .04);
  fade(el(sc, S('r_ref'), 'top:1290px;font-size:40px;color:var(--honey2);font-weight:700', 'c'), T.p('할례자들을') + .6);
  up(el(sc, `${S('r_c')} <span style="font-size:36px;color:rgba(255,255,255,.7)">${S('r_ref2')}</span>`, 'top:1370px;font-size:60px;font-weight:900;color:#fff', 'c'), T.p('바나바') - .1);
 }},
 word: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('w_t'), 430, T.o(0));
  const mask = el(sc, `<svg width="300" height="200" viewBox="0 0 300 200"><path d="M20 40 Q150 0 280 40 Q290 130 210 170 Q150 150 150 150 Q150 150 90 170 Q10 130 20 40Z" fill="#fff" stroke="#1e3a5f" stroke-width="8"/><ellipse cx="95" cy="80" rx="34" ry="20" fill="#1e3a5f"/><ellipse cx="205" cy="80" rx="34" ry="20" fill="#1e3a5f"/><path d="M110 125 Q150 150 190 125" fill="none" stroke="#e8963e" stroke-width="8" stroke-linecap="round"/></svg>`, 'left:390px;top:540px;width:300px;height:200px', 'abs');
  tw(mask, T.o(.1), .5, {o:[0,1], s:[.7,1], r:[-8,0]}, 'back'); cue(T.o(.1), 'pop');
  POP(el(sc, S('w_a'), 'top:790px;font-size:110px;font-weight:900;color:var(--navy)', 'c serif'), T.p('외식') - .1);
  up(el(sc, S('w_b'), 'top:950px;font-size:74px;font-weight:900;color:var(--navy)', 'c'), T.p('가장') - .2);
  fade(el(sc, S('w_c'), 'top:1080px;font-size:44px;color:var(--mute);font-weight:700', 'c'), T.p('가장') + .5);
 }},
 blank: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const card = el(sc, '', 'left:70px;top:560px;width:940px;height:520px;background:#fff;border-radius:28px;box-shadow:0 20px 50px rgba(30,58,95,.12);border:1px solid var(--line)', 'abs'); tw(card, T.o(0), .4, {o:[0,1], y:[60,0]}, 'out');
  BADGE(sc, S('bl_t'), 510, T.o(.1));
  const BK = (id, w) => `<span style="display:inline-block;position:relative;width:${w}px;height:1.1em;border-bottom:6px solid var(--honey);vertical-align:-0.15em;margin:0 10px"><span data-a="${id}" style="position:absolute;left:0;right:0;bottom:-10px;text-align:center;color:var(--honey);font-weight:900;opacity:0">${S(id)}</span></span>`;
  const txt = `${S('bl_a')}<br>${BK('bl_1', 250)}${S('bl_b')}<br><span style="display:inline-block;height:24px"></span><br>${S('bl_c')}<br>${BK('bl_2', 200)}${S('bl_d')}`;
  const v = el(sc, txt, 'top:640px;font-size:60px;line-height:1.45;font-weight:700;color:var(--ink)', 'c serif'); fade(v, T.o(.3));
  const fill = (id, t) => { const a = v.querySelector(`[data-a="${id}"]`); tw(a, t, .45, {o:[0,1], y:[20,0]}, 'out'); cue(t, 'type'); };
  fill('bl_1', T.p('하나님을') - .1); fill('bl_2', T.p('사람을') - .1);
  fade(el(sc, S('bl_ref'), 'top:1120px;font-size:36px;color:var(--honey);font-weight:700', 'c'), T.p('사람을') + .3);
 }},
 qn: { min: 2.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('qn_a'), 'top:700px;font-size:62px;color:var(--mute);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('qn_b'), 'top:800px;font-size:116px;line-height:1.2', 'c h1'), T.o(.15));
  cue(T.o(0) + (window.NARR.qn ? window.NARR.qn.dur : 2) + .35, 'break');
 }},
 reason: { min: 3.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  fade(el(sc, S('rs_a'), 'top:560px;font-size:60px;color:rgba(255,255,255,.7);font-weight:700', 'c'), T.o(0), .25);
  const b = el(sc, S('rs_b').replace('<em>','<em style="color:var(--honey2)">'), 'top:680px;font-size:110px;line-height:1.25;font-weight:900;color:#fff', 'c serif'); tw(b, T.p('이방인은') - .2, .5, {o:[0,1], s:[1.3,1]}, 'out');
  fade(el(sc, S('rs_c'), 'top:1020px;font-size:40px;color:rgba(255,255,255,.85);font-weight:700', 'c serif'), T.p('부족하다') - .2);
  fade(el(sc, S('rs_ref'), 'top:1090px;font-size:38px;color:var(--honey2);font-weight:700', 'c'), T.p('부족하다') + .1);
 }},
 v16a: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const v = el(sc, S('v1'), 'top:640px;font-size:90px;line-height:1.35;font-weight:900;color:#fff', 'c serif'); chars(v, T.o(.1), .035);
  fade(el(sc, S('v_ref'), 'top:1140px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(.4));
 }},
 v16b: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); BADGE(sc, S('v_t'), 420, T.o(0));
  const v = el(sc, S('v2'), 'top:560px;font-size:84px;line-height:1.35;font-weight:900;color:#fff', 'c serif'); chars(v, T.o(.05), .03);
  const u = v.querySelector('em'); if (u) { u.style.borderBottom = '10px solid var(--honey)'; tw(u, T.p('우리도') - .1, .5, {s:[1,1.15]}, 'back'); tw(u, T.p('우리도') + .4, .4, {s:[1.15,1]}, 'io'); cue(T.p('우리도') - .1, 'sparkle'); }
  el(sc, S('v_ref'), 'top:1140px;font-size:42px;color:var(--honey2);font-weight:700', 'c');
 }},
 together: { min: 2.8, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('tg_a'), 'top:720px;font-size:84px;font-weight:900;color:var(--navy)', 'c'), T.o(0), .25);
  POP(el(sc, S('tg_b'), 'top:860px;font-size:120px;font-weight:900;color:var(--honey)', 'c serif'), T.p('바울과') - .1, .45);
 }},
 point: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('pt_a'), 'top:600px;font-size:60px;color:rgba(255,255,255,.7);font-weight:700', 'c'), T.o(.05), .3);
  POP(el(sc, S('pt_b'), 'top:720px;font-size:130px;font-weight:900;color:var(--honey2)', 'c serif'), T.p('믿음은') - .1, .45);
  const c = el(sc, S('pt_c').replace('<em>','<em style="color:var(--honey2)">'), 'top:900px;font-size:92px;line-height:1.3;font-weight:900;color:#fff', 'c'); POP(c, T.p('그 자리에') - .2, .45); cue(T.p('그 자리에') - .2, 'sparkle');
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/church-seat-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.08,1.0]}, 'out');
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
const ORDER = ['hook','before','retreat','word','blank','qn','reason','v16a','v16b','together','point','end'];
