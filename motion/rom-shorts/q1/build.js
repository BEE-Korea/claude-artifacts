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
/* 첫 장면 그림 — 두루마리 가운데(그림 안 좌표)에 책 이름을 얹는다. Codex 그림이 오면 HOOK 만 바꾼다 */
const HOOK = { src: 'rom-shorts/img/soldier-scroll-full.jpg', dx: -250, cx: 790, cy: 230 };
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  const f = FULL(sc, HOOK.src, HOOK.dx); f.style.transformOrigin = `${HOOK.cx}px ${HOOK.cy}px`; tw(f, T.o(0), T.len - .25, {s:[1.5,1.15]}, 'out'); cue(T.o(0), 'whoosh');
  const ti = el(f, S('h_t'), `left:${HOOK.cx - 200}px;top:${HOOK.cy - 80}px;width:400px;text-align:center;font-size:108px;font-weight:900;color:var(--navy);letter-spacing:6px`, 'abs serif');
  tw(ti, T.o(0), .6, {o:[0,1], bl:[10,0]}, 'out');
  POP(el(sc, HON(S('h_a')), 'top:990px;font-size:96px;font-weight:900;color:#fff', 'c serif'), T.p('누구였고') - .35, .45);
  POP(el(sc, HON(S('h_b')), 'top:1120px;font-size:96px;font-weight:900;color:#fff', 'c serif'), T.p('지금은') - .15, .45);
  up(el(sc, S('h_c'), 'top:1310px;font-size:56px;font-weight:700;color:rgba(255,255,255,.85)', 'c'), T.p('내 신앙') - .2);
 }},
 guide: { min: 3.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('gd_t'), 330, T.o(0), 520);
  ['gd_1','gd_2','gd_3'].forEach((k, i) => { const r = el(sc, S(k).replace('<em>', '<em style="color:var(--honey)">'),
    `left:140px;top:${470 + i * 200}px;width:800px;height:160px;line-height:160px;border-radius:28px;background:#fff;box-shadow:0 6px 24px rgba(30,58,95,.12);text-align:center;font-size:68px;font-weight:900;color:var(--navy)`, 'abs');
    tw(r, T.o(.15 + i * .45), .4, {o:[0,1], x:[-60,0]}, 'out'); cue(T.o(.15 + i * .45), 'pop'); });
  POP(el(sc, S('gd_q'), 'top:1110px;font-size:58px;font-weight:900;color:var(--navy)', 'c serif'), T.p('분명히') - .15, .4);
 }},
 hard: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const big = (top, k, to, t) => { const c = el(sc, `<span>0</span><small style="font-size:80px;margin-left:16px;color:rgba(255,255,255,.75)">${S(k)}</small>`, `top:${top}px;font-size:210px;font-weight:900;color:#fff`, 'c serif');
    const n = c.querySelector('span'); tw(n, t, .9, {num:[0, to]}, 'out'); fade(c, t, .2); cue(t, 'tick'); };
  big(420, 'hd_a', 16, T.p('열여섯') - .2); big(700, 'hd_b', 433, T.p('사백') - .2);
  POP(el(sc, S('hd_q'), 'top:1120px;font-size:110px;font-weight:900;color:var(--honey2)', 'c serif'), T.p('어디서부터') - .15, .45);
 }},
 key: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('ky_t'), 330, T.o(0), 320);
  POP(el(sc, S('ky_a').replace('<em>', '<em style="color:var(--honey)">'), 'top:450px;font-size:120px;font-weight:900;color:var(--navy)', 'c serif'), T.p('두 절') - .2, .45);
  fade(el(sc, S('ky_m'), 'top:640px;font-size:44px;font-weight:700;color:var(--mute)', 'c'), T.p('외우게') - .2);
  POP(el(sc, S('ky_q'), 'top:790px;font-size:76px;font-weight:900;color:var(--navy)', 'c serif'), T.p('전체의') - .2, .4);
  POP(el(sc, S('ky_ref'), 'left:240px;top:960px;width:600px;background:var(--honey);color:#fff;font-size:56px;padding:20px 0', 'pill'), T.p('1장') - .2, .4);
 }},
 v116: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)'); const v = VERSE(sc, UL(S('v116')), 480, 76, '#fff', T.o(.1));
  wipe(v.querySelector('[data-ul]'), T.p('모든') + .1, .5);
  fade(el(sc, S('v116_ref'), 'top:1060px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), T.o(.6));
 }},
 map: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('mp_t'), 250, T.o(0), 400);
  const L = S('e_l').map(s => s.replace('<br>', ' '));
  const box = (top, hk, k, from, to, t, dark) => {
    const b = el(sc, '', `left:90px;top:${top}px;width:900px;height:300px;border-radius:28px;background:#fff;overflow:hidden;box-shadow:0 10px 30px rgba(30,58,95,.14)`, 'abs');
    el(b, `${S(hk)}`, `left:0;top:0;width:900px;height:96px;line-height:96px;text-align:center;background:${dark ? 'var(--navy)' : '#3d5f8a'};color:#fff;font-size:52px;font-weight:900`, 'abs');
    el(b, S(k).replace('<em>', '<em style="color:var(--honey)">'), 'left:0;top:112px;width:900px;text-align:center;font-size:64px;font-weight:900;color:var(--navy)', 'abs');
    const row = el(b, '', 'left:0;top:206px;width:900px;text-align:center;white-space:nowrap', 'abs');
    for (let i = from; i <= to; i++) { const c = el(row, `${i + 1}과`, 'position:relative;display:inline-block;margin:0 6px;padding:10px 18px;border-radius:999px;background:var(--cream2);color:var(--navy);font-size:30px;font-weight:700'); fade(c, t + .4 + (i - from) * .12, .25); }
    tw(b, t, .45, {o:[0,1], y:[50,0]}, 'out'); cue(t, 'pop'); };
  box(380, 'mp_1h', 'mp_1', 0, 4, T.p('1장부터') - .2, true);
  const so = el(sc, `↓ ${S('mp_so')}`, 'left:340px;top:730px;width:400px;background:var(--honey);color:#fff;font-size:52px;padding:18px 0', 'pill'); POP(so, T.p('그러므로') - .15, .4);
  box(880, 'mp_2h', 'mp_2', 5, 7, T.p('9장부터') - .2, false);
  fade(el(sc, S('mp_src'), 'top:1220px;font-size:36px;color:var(--mute)', 'c'), T.p('9장부터') + .4);
 }},
 ask: { min: 6.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); fade(el(sc, S('ak_h'), 'top:200px;font-size:46px;font-weight:700;color:var(--mute)', 'c'), T.o(.05));
  const rows = QCARD(sc, T, 0);
  rows.forEach((r, i) => { const t = T.p('복음의') + i * .35; tw(r, t, .35, {o:[0,1], x:[-50,0]}, 'out'); cue(t, 'pop'); });
  cue(T.o(0) + (window.NARR.ask ? window.NARR.ask.dur : 3) + .35, 'break');
 }},
 ans: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); el(sc, S('ak_h'), 'top:200px;font-size:46px;font-weight:700;color:var(--mute)', 'c');
  const rows = QCARD(sc, T, 2); cue(T.o(0), 'boom');
  tw(rows[1], T.o(.02), .45, {s:[1.12,1]}, 'back');
 }},
 way: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('wy_t'), 300, T.o(0), 480);
  const ws = [['wy_1', T.p('한 과씩')], ['wy_2', T.p('순서대로') + .5], ['wy_3', T.p('소그룹')]];
  ws.forEach(([k, t], i) => { const r = el(sc, `<span class="num" style="margin-right:28px">${i + 1}</span>${S(k).replace('<em>', '<em style="color:var(--honey)">')}`,
    `left:140px;top:${440 + i * 190}px;width:800px;height:150px;box-sizing:border-box;padding:0 40px;display:flex;align-items:center;border-radius:28px;background:#fff;box-shadow:0 6px 24px rgba(30,58,95,.12);font-size:62px;font-weight:900;color:var(--navy)`, 'abs');
    tw(r, t - .2, .4, {o:[0,1], x:[-60,0]}, 'out'); cue(t - .2, 'pop'); });
  fade(el(sc, ICON_PEOPLE, `left:${W/2 - 150}px;top:1040px`, 'abs'), T.p('소그룹') - .1);
  up(el(sc, S('wy_q'), 'top:1220px;font-size:60px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('머릿속') - .2);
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
const ORDER = ['hook','guide','hard','key','v116','map','ask','ans','way','end'];
