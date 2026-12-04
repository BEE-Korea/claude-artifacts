const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src, dx = -100) => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, `left:${dx}px;top:0;width:1280px;height:1920px;transform-origin:${540 - dx}px 30%`, 'abs');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) 35%,rgba(15,30,50,.82) 62%,rgba(15,30,50,.92) 100%)`, 'abs'); return f; };
const BADGE = (sc, txt, top, t, w = 500) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const VERSE = (sc, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .03); return v; };
const HON = s => s.replace(/<em>/g, '<em style="color:var(--honey2)">');
const UL = s => s.replace('<u>', '<span style="position:relative;color:var(--honey2)">').replace('</u>', '<i data-ul style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey2);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const IMG = 'rom-shorts/img/soldier-scroll-full.jpg';
/* 문제 45 카드 — 묻는 장면과 답 장면이 같은 모양(hot = 켜진 보기) */
const QCARD = (sc, T, hot) => {
  BADGE(sc, S('ak_t'), 300, T.o(0), 480);
  const q = el(sc, S('ak_q'), 'top:410px;font-size:84px;line-height:1.25', 'c h1'); if (!hot) POP(q, T.o(.1));
  const rows = [];
  [1,2,3,4].forEach(i => { const on = hot === i, y = 700 + (i - 1) * 170;
    const r = el(sc, `<span class="num" style="margin-right:28px;background:${on ? 'var(--honey)' : 'var(--navy)'}">${i}</span>${S('ak_' + i)}`,
      `left:150px;top:${y}px;width:780px;height:140px;box-sizing:border-box;padding:0 36px;display:flex;align-items:center;border-radius:28px;font-size:56px;font-weight:900;background:${on ? 'var(--navy)' : '#fff'};color:${on ? '#fff' : 'var(--navy)'};box-shadow:0 6px 24px rgba(30,58,95,.12)`, 'abs');
    if (hot && !on) r.style.opacity = .35;
    rows.push(r); });
  return rows; };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, IMG, -100); tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(el(sc, S('h_a'), 'top:1010px;font-size:60px;color:rgba(255,255,255,.88);font-weight:700', 'c'), T.p('친구가') - .1, .4);
  POP(el(sc, HON(S('h_b')), 'top:1110px;font-size:120px;line-height:1.15;font-weight:900;color:#fff', 'c serif'), T.p('기독교가') - .15, .45);
  up(el(sc, S('h_c'), 'top:1440px;font-size:62px;font-weight:900;color:var(--honey2)', 'c'), T.p('한 문장') - .2);
 }},
 soldier: { min: 4, tin: 'cut', build(sc, T) {
  const f = FULL(sc, IMG, -100); tw(f, T.o(0), T.len - .25, {s:[1.0,1.08]}, 'io');
  fade(el(sc, S('so_tag'), 'left:250px;top:150px;width:580px;background:var(--navy);color:#fff;font-size:38px', 'pill'), T.o(0));
  const a = el(sc, HON(S('so_a')), 'top:1060px;font-size:82px;line-height:1.25;font-weight:900;color:#fff', 'c'); up(a, T.p('고린도에서') - .2);
  tw(a, T.p('로마로') - .2, .35, {o:[1,0]}, 'lin');
  POP(el(sc, S('so_b'), 'top:1040px;font-size:72px;line-height:1.35;font-weight:900;color:#fff', 'c serif'), T.p('철학자') - .1, .45);
 }},
 map: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('mp_t'), 380, T.o(0), 460); cue(T.o(0), 'pop');
  const m = el(sc, '<img src="rom-shorts/img/rome_plan_ko.png" alt="" style="width:100%;display:block;border-radius:18px">', `left:0;top:520px;width:${W}px;transform-origin:30% 50%`, 'abs');
  fade(m, T.o(.05), .4); tw(m, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  const ring = (x, y, t) => { const r = el(sc, '', `left:${x - 34}px;top:${y - 34}px;width:68px;height:68px;border-radius:50%;border:7px solid var(--honey);box-sizing:border-box`, 'abs'); POP(r, t, .4); cue(t, 'pop'); };
  const lab = (txt, x, y, t) => fade(el(sc, txt, `left:${x}px;top:${y}px;background:#fff;color:var(--navy);font-size:40px;font-weight:900;padding:8px 22px;border:3px solid var(--navy)`, 'pill'), t, .3);
  ring(744, 832, T.p('고린도의') - .1); lab('고린도', 700, 880, T.p('고린도의') - .05);
  ring(508, 717, T.p('로마에') - .1); lab('로마', 450, 600, T.p('로마에') - .05);
  lab('서바나', 40, 770, T.p('서바나로') - .1);
  POP(el(sc, S('mp_plan'), 'left:200px;top:640px;background:var(--honey);color:#fff;font-size:40px', 'pill'), T.p('계획') - .2, .4);
  up(el(sc, S('mp_a').replace('<em>', '<em style="color:var(--honey)">'), 'top:1150px;font-size:60px;line-height:1.4;font-weight:900;color:var(--navy)', 'c'), T.p('서바나로') - .2);
  POP(el(sc, S('mp_b').replace('<em>', '<em style="color:var(--honey)">'), 'top:1400px;font-size:72px;font-weight:900;color:var(--navy)', 'c serif'), T.p('그래서') - .1, .4);
 }},
 what: { min: 3.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('wt_t'), 560, T.o(0), 320);
  fade(el(sc, S('wt_a'), 'top:690px;font-size:60px;font-weight:700;color:var(--mute)', 'c'), T.o(.1));
  POP(el(sc, S('wt_b').replace('<em>', '<em style="color:var(--honey)">'), 'top:800px;font-size:70px;line-height:1.4;font-weight:900;color:var(--navy)', 'c serif'), T.p('기독교란') - .2, .45);
 }},
 ask: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const rows = QCARD(sc, T, 0);
  rows.forEach((r, i) => { const t = T.p(S('ak_' + (i + 1)), '무엇입니까') - .15; tw(r, t, .35, {o:[0,1], x:[-50,0]}, 'out'); cue(t, 'pop'); });
  cue(T.o(0) + (window.NARR.ask ? window.NARR.ask.dur : 3) + .35, 'break');
 }},
 ans: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const rows = QCARD(sc, T, 2); cue(T.o(0), 'boom');
  tw(rows[1], T.o(.02), .45, {s:[1.12,1]}, 'back');
 }},
 person: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('ps_t'), 420, T.o(0), 320);
  const a = el(sc, S('ps_a'), 'top:560px;font-size:64px;font-weight:700;color:var(--navy)', 'c'); fade(a, T.p('좋은 소식이란') - .2);
  const b = el(sc, S('ps_b'), 'top:680px;font-size:64px;font-weight:700;color:var(--navy)', 'c'); fade(b, T.p('어떤') - .2);
  POP(el(sc, S('ps_c').replace('<em>', '<em style="color:var(--honey)">'), 'top:800px;font-size:118px;font-weight:900;color:var(--navy)', 'c serif'), T.p('한 사람') - .15, .45);
  const t2 = T.p('주 예수') - .2; [a, b].forEach(e => tw(e, t2, .4, {o:[1,.3]}, 'lin'));
  up(el(sc, S('ps_d'), 'left:190px;top:1040px;width:700px;background:var(--navy);color:#fff;font-size:56px;padding:22px 0', 'pill'), t2);
 }},
 v116: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); const v = VERSE(sc, UL(S('v116')), 480, 76, '#fff', T.o(.1));
  wipe(v.querySelector('[data-ul]'), T.p('모든') + .1, .5);
  fade(el(sc, S('v116_ref'), 'top:1060px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), T.o(.6));
 }},
 concl: { min: 3.4, tin: 'cut', build(sc, T) {
  const f = FULL(sc, IMG, -100); tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out');
  fade(el(sc, S('cc_a'), 'top:1060px;font-size:64px;font-weight:700;color:rgba(255,255,255,.9)', 'c'), T.o(.1), .4);
  POP(el(sc, HON(S('cc_b')), 'top:1170px;font-size:88px;line-height:1.25;font-weight:900;color:#fff', 'c serif'), T.p('바울이') - .1, .45);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:250px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, S('g_q').replace('<em>', '<em style="color:var(--honey)">'), 'top:360px;font-size:74px;line-height:1.35', 'c h1'), T.o(.15));
  const t2 = T.p('학습서로') - .2;
  const box = el(sc, '', `left:0;top:780px;width:${W}px;height:${H - 780}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  fade(el(sc, S('e_s'), 'top:830px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  const strip = el(sc, '', `left:60px;top:890px;width:${W - 120}px;height:360px`, 'abs');
  S('e_l').forEach((nm, i) => { const on = i === 0, x = (i % 4) * 245, y = Math.floor(i / 4) * 180;
    el(strip, `<b style="display:block;font-size:34px;color:${on ? '#fff' : 'var(--honey2)'}">${i + 1}과</b>${nm}`,
      `left:${x}px;top:${y}px;width:225px;height:160px;box-sizing:border-box;padding-top:14px;border-radius:20px;text-align:center;font-size:27px;line-height:1.2;font-weight:700;white-space:nowrap;background:${on ? 'var(--honey)' : 'rgba(255,255,255,.1)'};color:${on ? '#fff' : 'rgba(255,255,255,.8)'}`, 'abs'); });
  up(strip, t2 + .15);
  up(el(sc, S('e_a'), 'top:1300px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1400px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1500px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1640px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','soldier','map','what','ask','ans','person','v116','concl','end'];
