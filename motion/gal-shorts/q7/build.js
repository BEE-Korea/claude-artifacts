const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src, dx = -100) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, `left:${dx}px;top:0;width:1280px;height:1920px;transform-origin:${540 - dx}px 50%`, 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 72%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const BADGE = (sc, txt, top, t, w = 500) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const VERSE = (sc, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .03); return v; };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/speed-sign-full.jpg', -200); tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(el(sc, S('h_a'), 'top:1060px;font-size:66px;color:rgba(255,255,255,.9);font-weight:700', 'c'), T.o(.1), .3);
  POP(el(sc, S('h_b').replace('<em>','<em style="color:var(--honey2)">'), 'top:1160px;font-size:100px;line-height:1.2;font-weight:900;color:#fff', 'c'), T.p('사람들이') - .1);
 }},
 three: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('th_t'), 400, T.o(0), 520);
  const row = (i, k, t, hot) => { const y = 520 + i * 250;
    const r = el(sc, '', `left:90px;top:${y}px;width:900px;height:210px;border-radius:28px;background:${hot ? 'var(--navy)' : '#fff'};box-shadow:0 6px 24px rgba(30,58,95,.12)`, 'abs');
    const c = hot ? '#fff' : 'var(--navy)';
    el(r, S(k + 'a'), `left:36px;top:30px;font-size:50px;font-weight:900;color:${hot ? 'var(--honey2)' : 'var(--honey)'}`, 'abs');
    el(r, S(k + 'b'), `left:36px;top:100px;font-size:62px;font-weight:900;color:${c}`, 'abs');
    el(r, S(k + 'c'), `left:430px;top:42px;width:440px;text-align:right;font-size:48px;font-weight:700;color:${c}`, 'abs');
    el(r, S(k + 'e'), `left:430px;top:120px;width:440px;text-align:right;font-size:38px;color:${hot ? 'rgba(255,255,255,.75)' : 'var(--mute)'}`, 'abs');
    tw(r, t, .4, {o:[0,1], x:[-60,0]}, 'out'); cue(t, 'pop'); };
  row(0, 'th_1', T.p('자신이') - .2); row(1, 'th_2', T.p('성경의') - .2); row(2, 'th_3', T.p('바뀐') - .2, true);
 }},
 strong: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('st_t'), 380, T.o(0), 360);
  POP(el(sc, S('st_h'), 'top:470px;font-size:96px', 'c h1'), T.p('가장') - .15);
  fade(el(sc, S('st_a'), 'top:680px;font-size:54px;line-height:1.45;font-weight:700;color:var(--mute)', 'c serif'), T.p('율법은') - .2);
  POP(el(sc, S('st_b').replace('<em>','<em style="color:var(--honey)">'), 'top:960px;font-size:62px;line-height:1.45;font-weight:900;color:var(--navy)', 'c serif'), T.p('복음은') - .2);
 }},
 ask: { min: 4, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/speed-sign-full.jpg', -200); tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  fade(el(sc, S('ak_a'), 'top:1000px;font-size:70px;font-weight:900;color:#fff', 'c'), T.o(.1), .3);
  const card = (k, top, t) => POP(el(sc, S(k), `left:120px;top:${top}px;width:840px;background:rgba(255,255,255,.94);color:var(--navy);font-size:54px;line-height:1.3;font-weight:900;padding:30px 0;border-radius:28px`, 'c'), t);
  card('ak_1', 1120, T.p('완벽한') - .2);
  fade(el(sc, S('ak_or'), 'top:1340px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), T.p('하나님의') - .4);
  card('ak_2', 1410, T.p('하나님의') - .2);
  cue(T.o(0) + (window.NARR.ask ? window.NARR.ask.dur : 3) + .35, 'break');
 }},
 ans: { min: 3.4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('an_t'), 520, T.o(0), 460); cue(T.o(0), 'boom');
  POP(el(sc, S('an_a').replace('<em>','<em style="color:var(--honey)">'), 'top:660px;font-size:88px;line-height:1.3;font-weight:900;color:var(--navy)', 'c'), T.o(.05), .45);
 }},
 v15: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); VERSE(sc, S('v15').replace(/<em>/g,'<em style="color:var(--honey2)">'), 520, 84, '#fff', T.o(.1));
  fade(el(sc, S('v15_ref'), 'top:1020px;font-size:42px;color:var(--honey2);font-weight:700', 'c'), T.o(.6));
  POP(el(sc, S('v15_w'), 'left:90px;top:1120px;width:900px;background:rgba(255,255,255,.15);color:#fff;font-size:40px', 'pill'), T.p('새로') - .2);
 }},
 theme: { min: 3.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('tm_t'), 560, T.o(0), 560);
  const v = el(sc, S('tm_v').replace('<u>','<span style="position:relative;color:var(--honey)">').replace('</u>','<i data-ul style="position:absolute;left:0;right:0;bottom:-6px;height:12px;background:var(--honey);border-radius:6px;transform-origin:left;opacity:0"></i></span>'), 'top:705px;font-size:84px;font-weight:900;color:var(--navy)', 'c serif');
  POP(v, T.p('의인은') - .2, .45);
  wipe(v.querySelector('[data-ul]'), T.p('살리라') + .1, .5);
  fade(el(sc, S('tm_ref'), 'top:870px;font-size:44px;color:var(--honey);font-weight:700', 'c'), T.p('의인은') + .6);
 }},
 point: { min: 3.4, tin: 'cut', build(sc, T) {
  const f = FULL(sc, 'gal-shorts/img/fruit-tree-full.jpg'); tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out');
  fade(el(sc, S('pt_a'), 'top:1000px;font-size:72px;line-height:1.3;font-weight:900;color:#fff', 'c'), T.o(.1), .4);
  POP(el(sc, S('pt_b').replace(/<em>/g,'<em style="color:var(--honey2)">'), 'top:1230px;font-size:80px;line-height:1.3;font-weight:900;color:#fff', 'c'), T.p('복음은') - .1, .45);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:340px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, S('g_q').replace('<em>','<em style="color:var(--honey)">'), 'top:450px;font-size:76px;line-height:1.35', 'c h1'), T.o(.15));
  const t2 = T.p('학습서') - .2;
  const box = el(sc, '', `left:0;top:960px;width:${W}px;height:${H - 960}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  const dots = el(sc, [1,2,3,4,5,6,7].map(n => `<span style="display:inline-block;width:84px;height:84px;line-height:84px;margin:0 8px;border-radius:50%;background:${n === 7 ? 'var(--honey)' : 'rgba(255,255,255,.16)'};color:#fff;font-size:40px;font-weight:900">${n}</span>`).join(''), 'top:1020px', 'c');
  up(dots, t2 + .1);
  fade(el(sc, S('e_s'), 'top:1125px;font-size:36px;color:rgba(255,255,255,.75)', 'c'), t2 + .3);
  up(el(sc, S('e_a'), 'top:1210px;font-size:62px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1305px;font-size:46px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1395px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1525px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','three','strong','ask','ans','v15','theme','point','end'];
