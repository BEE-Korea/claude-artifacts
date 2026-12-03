const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, 'left:-100px;top:0;width:1280px;height:1920px', 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 72%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const BADGE = (sc, txt, top, t) => fade(el(sc, txt, `left:290px;top:${top}px;width:500px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const VERSE = (sc, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .035); return v; };
// 2:20 빈칸 카드 — 처음과 끝에 같은 모양(Codex: 빈칸으로 열고 「나를」로 닫는다)
const CARD220 = (sc, T, fillT1, fillT2) => {
  const card = el(sc, '', 'left:70px;top:520px;width:940px;height:600px;background:#fff;border-radius:28px;box-shadow:0 20px 50px rgba(30,58,95,.12);border:1px solid var(--line)', 'abs'); tw(card, T.o(0), .4, {o:[0,1], y:[40,0]}, 'out');
  BADGE(sc, S('bl_t'), 470, T.o(.05));
  const BK = id => `<span style="display:inline-block;position:relative;width:180px;height:1.1em;border-bottom:6px solid var(--honey);vertical-align:-0.15em;margin:0 10px"><span data-a="${id}" style="position:absolute;left:0;right:0;bottom:-10px;text-align:center;color:var(--honey);font-weight:900;opacity:0">${S(id)}</span></span>`;
  const v = el(sc, `${BK('bl_1')}사랑하사<br>${BK('bl_2')}위하여<br>자기 자신을 버리신<br>하나님의 아들`, 'top:610px;font-size:70px;line-height:1.5;font-weight:700;color:var(--ink)', 'c serif'); fade(v, T.o(.2));
  el(sc, S('bl_ref'), 'top:1150px;font-size:38px;color:var(--honey);font-weight:700', 'c');
  if (fillT1 != null) { const f = (id, t) => { const a = v.querySelector(`[data-a="${id}"]`); tw(a, t, .45, {o:[0,1], y:[20,0]}, 'out'); cue(t, 'type'); }; f('bl_1', fillT1); f('bl_2', fillT2); }
};
const SCENES = {
 hook: { min: 3, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); CARD220(sc, T, null, null);
  POP(el(sc, S('h_q'), 'top:1260px;font-size:80px;line-height:1.25', 'c h1'), T.p('하나님의') - .1); cue(T.p('하나님의') - .1, 'pop');
 }},
 saul: { min: 3.6, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/scroll-hands-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.12]}, 'io');
  up(el(sc, S('s_b'), 'top:1060px;font-size:50px;color:rgba(255,255,255,.85);font-weight:700', 'c'), T.o(.2));
  const v = el(sc, S('s_a').replace('<em>','<em style="color:var(--honey2)">'), 'top:1150px;font-size:92px;line-height:1.3;font-weight:900;color:#fff', 'c serif'); chars(v, T.p('그 열심으로') - .2, .045);
  fade(el(sc, S('s_ref'), 'top:1400px;font-size:40px;color:var(--honey2);font-weight:700', 'c'), T.p('박해했습니다') - .2);
 }},
 none: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  POP(el(sc, S('n_a'), 'top:560px;font-size:90px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  POP(el(sc, S('n_b'), 'top:740px;font-size:84px;line-height:1.3;font-weight:900;color:var(--navy)', 'c'), T.p('한 사람도') - .2);
  fade(el(sc, S('n_ref'), 'top:1000px;font-size:40px;color:var(--honey);font-weight:700', 'c'), T.p('한 사람도') + .4);
 }},
 sent: { min: 3.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('st_a'), 'top:600px;font-size:62px;color:var(--mute);font-weight:700', 'c'), T.o(.05), .3);
  VERSE(sc, S('st_v'), 720, 94, 'var(--navy)', T.p('아들을') - .4);
  fade(el(sc, S('st_ref'), 'top:1000px;font-size:38px;color:var(--honey);font-weight:700', 'c'), T.p('보내셨습니다') - .3);
 }},
 qn: { min: 2.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('q_a'), 'top:720px;font-size:66px;color:rgba(255,255,255,.75);font-weight:700', 'c'), T.o(0), .2);
  POP(el(sc, S('q_b'), 'top:830px;font-size:120px;font-weight:900;color:#fff', 'c'), T.o(.15));
  cue(T.o(0) + (window.NARR.qn ? window.NARR.qn.dur : 2) + .35, 'break');
 }},
 cross: { min: 4, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/cross-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.0,1.1]}, 'io'); cue(T.o(0), 'boom');
  VERSE(sc, S('c_v'), 900, 74, '#fff', T.o(.3));
  fade(el(sc, S('c_ref'), 'top:1300px;font-size:40px;color:var(--honey2);font-weight:700', 'c'), T.o(.9));
  fade(el(sc, S('c_w'), 'left:240px;top:1380px;width:600px;background:rgba(255,255,255,.15);color:#fff;font-size:40px', 'pill'), T.p('속량') - .1);
 }},
 confess: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); CARD220(sc, T, T.p('나를') - .1, T.p('나를', '사랑하사') - .1);
 }},
 point: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('pt_a'), 'top:540px;font-size:62px;color:rgba(255,255,255,.8);font-weight:700', 'c'), T.o(.05), .3);
  POP(el(sc, S('pt_b').replace('<em>','<em style="color:var(--honey2)">'), 'top:640px;font-size:96px;font-weight:900;color:#fff', 'c serif'), T.p('아들을') - .1, .45);
  up(el(sc, S('pt_c').replace(/<em>/g,'<em style="color:var(--honey2)">'), 'top:830px;font-size:80px;line-height:1.3;font-weight:900;color:#fff', 'c'), T.p('그 아들은') - .1);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:380px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, S('g_q'), 'top:500px;font-size:78px;line-height:1.35', 'c h1'), T.o(.15));
  const t2 = T.p('학습서') - .2;
  const box = el(sc, '', `left:0;top:1000px;width:${W}px;height:${H - 1000}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  up(el(sc, S('e_a'), 'top:1080px;font-size:62px;font-weight:900;color:#fff', 'c serif'), t2 + .15);
  up(el(sc, S('e_c'), 'top:1180px;font-size:46px;color:var(--honey2);font-weight:700', 'c'), t2 + .35);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1270px;width:400px`, 'abs'), t2 + .5, .5);
  fade(el(sc, S('e_url'), 'top:1400px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .6);
 }}
};
const ORDER = ['hook','saul','none','sent','qn','cross','confess','point','end'];
