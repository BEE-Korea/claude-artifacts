const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src, dx = -100, g = '35%,62%') => { const f = el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, `left:${dx}px;top:0;width:1280px;height:1920px;transform-origin:${540 - dx}px 30%`, 'abs');
  if (g) { const [a, b] = g.split(','); el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(15,30,50,0) ${a},rgba(15,30,50,.82) ${b},rgba(15,30,50,.92) 100%)`, 'abs'); } return f; };
const BADGE = (sc, txt, top, t, w = 500) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const VERSE = (sc, txt, top, size, col, t0) => { const v = el(sc, txt, `top:${top}px;font-size:${size}px;line-height:1.35;font-weight:900;color:${col}`, 'c serif'); chars(v, t0, .03); return v; };
const HON = s => s.replace(/<em>/g, '<em style="color:var(--honey2)">');
const HY = s => s.replace(/<em>/g, '<em style="color:var(--honey)">');
const UL = s => s.replace('<u>', '<span style="position:relative;color:var(--honey2)">').replace('</u>', '<i data-ul style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey2);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const ULN = s => UL(s).replace('color:var(--honey2)">', 'color:var(--honey)">').replace('background:var(--honey2)', 'background:var(--honey)');
/* 답 적는 손(1편 Codex 그림) — 문제 장면 위쪽 띠. 1편과 같은 모양이라 시리즈가 이어져 보인다 */
const DESK = (sc, T) => { const b = el(sc, '<img src="rom-shorts/img/workbook-full.jpg" alt="" style="width:1080px;display:block;margin-top:-400px">', `left:0;top:0;width:${W}px;height:600px;overflow:hidden`, 'abs');
  tw(b.firstChild, T.o(0), T.len - .25, {s:[1.0,1.05]}, 'io');
  el(sc, '', `left:0;top:440px;width:${W}px;height:170px;background:linear-gradient(180deg,rgba(249,247,244,0),var(--cream))`, 'abs');
  return b; };
const UL2 = s => UL(s).replace('<u2>', '<span style="position:relative;color:var(--honey2)">').replace('</u2>', '<i data-ul2 style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey2);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
/* 질문 21·22 — 두 낱말 칩(속량 · 화목제물). hot = 켜진 칩 */
const CHIPS = (sc, hot, top = 1130) => [1, 2].map(i => { const on = hot === i;
  const c = el(sc, S('ak_' + i), `left:${i === 1 ? 90 : 560}px;top:${top}px;width:430px;height:220px;line-height:220px;border-radius:32px;text-align:center;font-size:86px;font-weight:900;background:${on ? 'var(--navy)' : '#fff'};color:${on ? '#fff' : 'var(--navy)'};box-shadow:0 8px 28px rgba(30,58,95,.14)`, 'abs serif');
  if (hot && !on) c.style.opacity = .35; return c; });
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/gavel-full.jpg', -100, null); f.style.transformOrigin = '640px 1400px';
  tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  BADGE(sc, S('h_t'), 170, T.o(0), 600);
  POP(el(sc, HY(S('h_a')), 'top:300px;font-size:78px;font-weight:900;color:var(--navy)', 'c serif'), T.p('죄가') - .3, .45);
  POP(el(sc, HY(S('h_b')), 'top:420px;font-size:78px;font-weight:900;color:var(--navy)', 'c serif'), T.p('무죄를') - .15, .45);
  up(el(sc, S('h_c'), 'top:580px;font-size:58px;font-weight:700;color:var(--mute)', 'c'), T.p('그는') - .2);
 }},
 court: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/chained-full.jpg', -100, null); tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  BADGE(sc, S('ct_t'), 170, T.o(0), 300);
  up(el(sc, S('ct_a'), 'top:270px;font-size:64px;font-weight:900;color:var(--navy)', 'c serif'), T.p('법정') - .3);
  up(el(sc, HY(S('ct_b')), 'top:390px;font-size:60px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('우리의') - .2);  // 그림의 묶인 손이 아래쪽이라 글은 위에
 }},
 dilemma: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  const col = (x, k, t) => { const c = el(sc, `<b style="display:block;font-size:130px;color:var(--honey2)">${S(k)}</b><span style="font-size:52px;color:#fff">${S(k + 'b')}</span>`, `left:${x}px;top:300px;width:460px;text-align:center;font-weight:900`, 'abs serif');
    tw(c, t, .45, {o:[0,1], y:[40,0]}, 'out'); cue(t, 'pop'); };
  col(60, 'dl_1', T.p('공의') - .2); col(560, 'dl_2', T.p('사랑') - .2);
  fade(el(sc, '⇄', 'top:340px;font-size:110px;color:rgba(255,255,255,.5)', 'c'), T.p('사랑') + .2);
  const t = T.p('딜레마') - .3;
  const card = el(sc, `<div style="font-size:36px;color:var(--mute);font-weight:700">${S('dl_s')}</div><div style="font-size:130px;font-weight:900;color:var(--navy);margin:10px 0" class="serif">${S('dl_w')}</div><div style="font-size:50px;font-weight:900;color:var(--honey)">${S('dl_d')}</div>`,
    `left:90px;top:820px;width:900px;padding:50px 0;border-radius:36px;background:var(--cream);text-align:center`, 'abs');
  tw(card, t, .5, {o:[0,1], s:[1.15,1]}, 'back'); cue(t, 'whoosh');
 }},
 ask: { min: 6.2, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); DESK(sc, T);
  POP(el(sc, S('ak_h'), 'top:540px;font-size:54px;font-weight:900;color:var(--navy)', 'c serif'), T.p('두 단어') - .2);
  BADGE(sc, S('ak_t'), 660, T.o(.05), 480);
  POP(el(sc, S('ak_q'), 'top:770px;font-size:70px;line-height:1.3', 'c h1'), T.p('죄인을') - .2);
  CHIPS(sc, 0).forEach((c, i) => { const t = T.p('무엇이라고') - .3 + i * .4; tw(c, t, .35, {o:[0,1], y:[40,0]}, 'out'); cue(t, 'pop'); });
  cue(T.o(T.len - XF), 'break');
 }},
 ans: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/freed-full.jpg', -100, null); tw(f, T.o(0), T.len - .25, {s:[1.08,1.0]}, 'out'); cue(T.o(0), 'boom');  // 묶인 손 → 풀린 손
  const c = el(sc, S('ak_1'), 'left:290px;top:190px;width:500px;height:220px;line-height:220px;border-radius:36px;text-align:center;font-size:120px;font-weight:900;background:var(--navy);color:#fff', 'abs serif');
  tw(c, T.o(.02), .45, {s:[1.15,1]}, 'back');
  up(el(sc, HY(S('an_d')), 'top:460px;font-size:60px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('노예시장') - .2);  // 아래 풀린 족쇄를 가리지 않게
  fade(el(sc, S('an_ref'), 'top:650px;font-size:34px;font-weight:700;color:var(--mute)', 'c'), T.p('노예시장') + .4);
 }},
 prop: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/cross-full.jpg', -100, null); f.style.transformOrigin = '640px 1200px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.08]}, 'in');
  POP(el(sc, S('pr_w'), 'top:230px;font-size:120px;font-weight:900;color:var(--navy)', 'c serif'), T.p('화목제물') - .2, .45);
  up(el(sc, HY(S('pr_d')), 'top:420px;font-size:52px;line-height:1.4;font-weight:900;color:var(--navy)', 'c serif'), T.p('하나님') - .2);
  fade(el(sc, S('pr_ref'), 'top:1720px;font-size:36px;font-weight:700;color:var(--navy)', 'c'), T.p('공의') );
 }},
 v326: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('v326_ref'), 'left:340px;top:330px;width:400px;background:var(--honey);color:#fff;font-size:44px', 'pill'), T.o(0));
  const v = VERSE(sc, UL2(S('v326')), 500, 84, '#fff', T.o(.1));
  const ta = T.p('의로우시며') + .2, tb = T.p('의롭다') + .2;
  wipe(v.querySelector('[data-ul]'), ta, .5); wipe(v.querySelector('[data-ul2]'), tb, .5);
  const pill = (x, k, t) => { POP(el(sc, `${S(k)} ✓`, `left:${x}px;top:1150px;width:360px;background:var(--honey);color:#fff;font-size:64px;padding:22px 0`, 'pill'), t, .4); cue(t, 'pop'); };
  pill(150, 'v_a', ta + .2); pill(570, 'v_b', tb + .2);
 }},
 map: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); BADGE(sc, S('mp_t'), 230, T.o(0), 640);
  const now = T.p('두 번째') - .2;
  const card = (i, on) => el(sc, `<b style="font-size:110px">${S('mp_' + i)}</b><span style="font-size:42px;margin-left:36px;opacity:.8">${S('mp_' + i + 'r')}</span>`,
    `left:140px;top:${360 + (i - 1) * 240}px;width:800px;height:200px;box-sizing:border-box;border-radius:32px;display:flex;align-items:center;justify-content:center;font-weight:900;background:${on ? 'var(--honey)' : '#fff'};color:${on ? '#fff' : 'var(--navy)'};box-shadow:0 10px 30px rgba(30,58,95,.14)`, 'abs serif');
  [1,2,3].forEach(i => { const t = T.p(S('mp_' + i)) - .2, b = card(i, false);
    tw(b, t, .4, {o:[0,1], y:[50,0]}, 'out'); cue(t, 'pop'); if (i !== 2) tw(b, now, .4, {o:[1,.35]}, 'out'); });
  const hot = card(2, true); tw(hot, now, .4, {o:[0,1], s:[1.08,1]}, 'back'); cue(now, 'pop');  // 「오늘은 두 번째 단어, 칭의」
  POP(el(sc, S('mp_now'), 'left:820px;top:570px;width:160px;background:var(--navy);color:#fff;font-size:40px', 'pill'), now + .2, .35);
  up(el(sc, HY(S('mp_q')), 'top:1150px;font-size:70px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('그렇다면') - .2);
  fade(el(sc, S('mp_n'), 'left:340px;top:1440px;width:400px;background:var(--navy);color:#fff;font-size:42px', 'pill'), T.p('어떻게') + .3);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:250px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:360px;font-size:66px;line-height:1.35', 'c h1'), T.o(.15));
  const t2 = T.p('로마서') - .2;
  const box = el(sc, '', `left:0;top:780px;width:${W}px;height:${H - 780}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  fade(el(sc, S('e_s'), 'top:830px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  const strip = el(sc, '', `left:60px;top:890px;width:${W - 120}px;height:360px`, 'abs');
  S('e_l').forEach((nm, i) => { const on = i === 2, x = (i % 4) * 245, y = Math.floor(i / 4) * 180;
    el(strip, `<b style="display:block;font-size:34px;color:${on ? '#fff' : 'var(--honey2)'}">${i + 1}과</b>${nm}`,
      `left:${x}px;top:${y}px;width:225px;height:160px;box-sizing:border-box;padding-top:14px;border-radius:20px;text-align:center;font-size:27px;line-height:1.2;font-weight:700;white-space:nowrap;background:${on ? 'var(--honey)' : 'rgba(255,255,255,.1)'};color:${on ? '#fff' : 'rgba(255,255,255,.8)'}`, 'abs'); });
  up(strip, t2 + .15);
  up(el(sc, S('e_a'), 'top:1300px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1400px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1500px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1640px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','court','dilemma','ask','ans','prop','v326','map','end'];
