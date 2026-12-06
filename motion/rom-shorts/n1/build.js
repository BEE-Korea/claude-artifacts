const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .35) => tw(e, t, d, {o:[0,1], s:[1.25,1]}, 'out');
const FULL = (sc, src, dx = -100) => el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, `left:${dx}px;top:0;width:1280px;height:1920px;transform-origin:${540 - dx}px 30%`, 'abs');
const BADGE = (sc, txt, top, t, w = 500) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--navy);color:#fff;font-size:36px`, 'pill'), t);
const HON = s => s.replace(/<em>/g, '<em style="color:var(--honey2)">');
const HY = s => s.replace(/<em>/g, '<em style="color:var(--honey)">');
const UL = s => s.replace('<u>', '<span style="position:relative;color:var(--honey2)">').replace('</u>', '<i data-ul style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey2);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const ULN = s => UL(s).replace('color:var(--honey2)">', 'color:var(--honey)">').replace('background:var(--honey2)', 'background:var(--honey)');
/* 답 적는 손(옛 1편 그림) — 문제 장면 위쪽 띠 */
const DESK = (sc, T) => { const b = el(sc, '<img src="rom-shorts/img/workbook-full.jpg" alt="" style="width:1080px;display:block;margin-top:-400px">', `left:0;top:0;width:${W}px;height:600px;overflow:hidden`, 'abs');
  tw(b.firstChild, T.o(0), T.len - .25, {s:[1.0,1.05]}, 'io');
  el(sc, '', `left:0;top:440px;width:${W}px;height:170px;background:linear-gradient(180deg,rgba(249,247,244,0),var(--cream))`, 'abs');
  return b; };
/* 로마서 지도 띠 — 다섯 칸(정죄·칭의·성화·신실하심·교회). 편마다 한 칸씩 켜진다. dark = 남색 바탕 위 */
const MAPX = i => 60 + i * 194;
const MAP = (sc, top, dark = false) => S('m').map(([nm, r], i) => el(sc, `<b style="display:block;font-size:44px">${nm}</b><span style="font-size:28px;opacity:.75">${r}</span>`,
  `left:${MAPX(i)}px;top:${top}px;width:184px;height:150px;box-sizing:border-box;padding-top:26px;border-radius:24px;text-align:center;font-weight:900;white-space:nowrap;background:${dark ? 'rgba(255,255,255,.1)' : '#fff'};color:${dark ? 'rgba(255,255,255,.85)' : 'var(--navy)'};box-shadow:${dark ? 'none' : '0 8px 24px rgba(30,58,95,.12)'}`, 'abs serif'));
const HOT = (sc, top, i) => { const [nm, r] = S('m')[i];
  return el(sc, `<b style="display:block;font-size:44px">${nm}</b><span style="font-size:28px;opacity:.9">${r}</span>`,
    `left:${MAPX(i)}px;top:${top}px;width:184px;height:150px;box-sizing:border-box;padding-top:26px;border-radius:24px;text-align:center;font-weight:900;white-space:nowrap;background:var(--honey);color:#fff`, 'abs serif'); };
const FINGER = { src: 'rom-shorts/img/finger-full.jpg', dx: -150, fx: 530, fy: 1050 };
const BUB = (sc, lab, txt, top) => el(sc, `<div style="font-size:38px;font-weight:700;color:var(--mute)">${lab}</div><div style="font-size:76px;font-weight:900;color:var(--navy);margin-top:8px" class="serif">${txt}</div>`,
  `left:90px;top:${top}px;width:900px;padding:34px 0;border-radius:36px;background:rgba(255,255,255,.94);text-align:center;box-shadow:0 10px 30px rgba(30,58,95,.16)`, 'abs');
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/windshield-full.jpg'); f.style.transformOrigin = '640px 1100px';
  tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  BADGE(sc, S('h_t'), 170, T.o(0), 560);
  POP(el(sc, S('h_a'), 'top:300px;font-size:96px;font-weight:900;color:var(--navy)', 'c serif'), T.p('나 정도면') - .3, .45);
  POP(el(sc, HY(S('h_b')), 'top:440px;font-size:96px;font-weight:900;color:var(--navy)', 'c serif'), T.p('나은') - .15, .45);
 }},
 door: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/windshield-full.jpg'); f.style.transformOrigin = '640px 1100px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  const t2 = T.p('십 분') - .2;  // 10분 뒤 — 앞유리(남) → 백미러(나) 한 번에
  const m = FULL(sc, 'rom-shorts/img/mirror-full.jpg'); m.style.transformOrigin = '640px 1230px'; tw(m, t2, .35, {o:[0,1]}, 'out'); tw(m, t2, T.len - .25 - (t2 - T.o(0)), {s:[1.08,1.0]}, 'out'); cue(t2, 'whoosh');
  const b1 = BUB(sc, S('d_1'), S('d_1b'), 260); tw(b1, T.p('저러면') - .3, .4, {o:[0,1], y:[40,0]}, 'out'); cue(T.p('저러면') - .3, 'pop'); tw(b1, t2, .25, {o:[1,0]}, 'lin');
  POP(el(sc, S('d_t'), 'left:390px;top:300px;width:300px;background:var(--honey);color:#fff;font-size:52px', 'pill'), t2, .4);
  const b2 = BUB(sc, S('d_2'), HY(S('d_2b')), 440); tw(b2, T.p('내가 끼어들') - .2, .4, {o:[0,1], y:[40,0]}, 'out'); cue(T.p('사정이') - .2, 'pop');
 }},
 q: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/scroll-full.jpg'); f.style.transformOrigin = '540px 700px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  up(el(sc, S('q_a'), 'top:330px;font-size:64px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  up(el(sc, S('q_b'), 'top:430px;font-size:58px;font-weight:900;color:var(--honey)', 'c serif'), T.p('이천') - .2);
  BADGE(sc, S('q_ref'), 620, T.p('로마서') - .2, 360);
  const v = el(sc, ULN(S('q_v')), 'top:740px;font-size:84px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('그러면') - .1, .04);
  wipe(v.querySelector('[data-ul]'), T.p('우리는') + .3, .5);
 }},
 book: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  up(el(sc, S('b_a'), 'top:200px;font-size:60px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  up(el(sc, HY(S('b_b')), 'top:290px;font-size:72px;font-weight:900;color:var(--navy)', 'c serif'), T.p('질문이') - .2);
  up(el(sc, S('b_c'), 'top:410px;font-size:44px;font-weight:700;color:var(--mute)', 'c'), T.p('바울은') - .2);
  const ts = T.p('그럴') - .2;
  POP(el(sc, `“${S('b_s')}”`, 'top:520px;font-size:78px;font-weight:900;color:var(--honey)', 'c serif'), ts, .45); cue(ts, 'pop');
  const MT = 1360; MAP(sc, MT).forEach((c, i) => up(c, T.p('바울은') + i * .08, .45));
  const stack = [0, 0, 0, 0, 0];  // 칸마다 쌓인 수 — 「그럴 수 없느니라」가 책 전체에 흩어져 있다
  S('b_d').forEach((ref, k) => { const i = S('b_dc')[k], n = stack[i]++;
    const d = el(sc, ref, `left:${MAPX(i) + 12}px;top:${MT - 120 - n * 110}px;width:160px;height:92px;line-height:92px;border-radius:46px;text-align:center;font-size:40px;font-weight:900;background:var(--honey);color:#fff`, 'abs');
    const t = ts + .45 + k * .17; tw(d, t, .3, {o:[0,1], s:[1.5,1]}, 'back'); cue(t, 'tick'); });
  POP(el(sc, HY(S('b_n')), 'top:1580px;font-size:76px;font-weight:900;color:var(--navy)', 'c serif'), T.p('아홉') - .2, .4); cue(T.p('아홉') - .2, 'pop');
 }},
 first: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); MAP(sc, 190).forEach(c => fade(c, T.o(0), .2));
  const hot = HOT(sc, 190, 0); tw(hot, T.o(.1), .4, {o:[0,1], s:[1.1,1]}, 'back'); cue(T.o(.1), 'pop');
  const a = el(sc, `<div style="font-size:36px;font-weight:700;color:var(--mute)">${S('f_r1')}</div><div style="font-size:78px;line-height:1.35;font-weight:900;color:var(--navy);margin-top:16px" class="serif">${ULN(S('f_v1'))}</div>`, 'left:0;top:440px;width:100%;text-align:center', 'abs');
  up(a, T.p('복음에는') - .3); wipe(a.querySelector('[data-ul]'), T.p('하나님의 의') + .2, .5);
  const tb = T.p('불의한') - .3; tw(a, T.p('그런데'), .4, {o:[1,.3]}, 'out');
  const b = el(sc, `<div style="font-size:36px;font-weight:700;color:var(--mute)">${S('f_r2')}</div><div style="font-size:78px;line-height:1.35;font-weight:900;color:var(--navy);margin-top:16px" class="serif">${S('f_v2')}</div>`, 'left:0;top:800px;width:100%;text-align:center', 'abs');
  up(b, tb); cue(tb, 'swipe');
  const nod = el(sc, HY(S('f_n')), 'left:90px;top:1200px;width:900px;padding:40px 0;border-radius:36px;background:#fff;text-align:center;font-size:62px;font-weight:900;color:var(--navy);box-shadow:0 10px 30px rgba(30,58,95,.14)', 'abs serif');
  tw(nod, T.p('듣는') - .1, .4, {o:[0,1], y:[40,0]}, 'out'); cue(T.p('끄덕') - .2, 'pop');
 }},
 turn: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, FINGER.src, FINGER.dx); f.style.transformOrigin = `${FINGER.fx - FINGER.dx}px ${FINGER.fy}px`;
  BADGE(sc, S('t_t'), 170, T.o(0), 400);
  up(el(sc, S('t_a'), 'top:280px;font-size:76px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  const v = el(sc, ULN(S('t_v')), 'top:1330px;font-size:72px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('남을') - .1, .03);
  const t = T.p('네가') - .15;  // 가리키던 손 → 제 쪽으로 접힌 세 손가락
  tw(f, t, .9, {s:[1.0,1.22]}, 'io'); cue(t, 'whoosh');
  const ring = el(sc, '', `left:${FINGER.fx - 150}px;top:${FINGER.fy - 150}px;width:300px;height:300px;border-radius:50%;border:10px solid var(--honey);box-shadow:0 0 50px rgba(232,150,62,.6)`, 'abs');
  POP(ring, t + .7, .4); cue(t + .7, 'pop');
  wipe(v.querySelector('[data-ul]'), t + .5, .5);
 }},
 ask: { min: 2.6, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  up(el(sc, S('a_a'), 'top:600px;font-size:64px;font-weight:900;color:rgba(255,255,255,.75)', 'c serif'), T.o(0), .4);
  POP(el(sc, HON(S('a_b')), 'top:720px;font-size:110px;font-weight:900;color:#fff', 'c serif'), T.p('우리는') - .2, .4);
  fade(el(sc, `${S('a_c')} <span style="color:var(--honey2)">?</span>`, 'top:960px;font-size:60px;font-weight:700;color:#fff', 'c'), T.p('바울의') - .1, .3);
  cue(T.o(T.len - XF), 'break');
 }},
 ans: { min: 3, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/row-full.jpg'); f.style.transformOrigin = '640px 1700px'; tw(f, T.o(0), T.len - .25, {s:[1.08,1.0]}, 'out'); cue(T.o(0), 'boom');
  const n = el(sc, S('n_a'), 'top:330px;font-size:140px;font-weight:900;color:var(--honey)', 'c serif'); tw(n, T.o(.02), .45, {o:[0,1], s:[1.3,1]}, 'back');
  up(el(sc, HY(S('n_b')), 'top:600px;font-size:70px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'), T.p('유대인') - .2);
  fade(el(sc, S('n_ref'), 'top:840px;font-size:38px;font-weight:700;color:var(--mute)', 'c'), T.p('유대인') + .4);
 }},
 tease: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/door-full.jpg'); f.style.top = '240px'; f.style.transformOrigin = '640px 1150px';  // 글 아래로 문을 내린다
  tw(f, T.o(0), T.len - .25, {s:[1.0,1.15]}, 'in');
  up(el(sc, S('te_a'), 'top:200px;font-size:54px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  BADGE(sc, S('te_t'), 310, T.p('이제는') - .4, 360);
  POP(el(sc, S('te_b'), 'top:400px;font-size:140px;font-weight:900;color:var(--honey)', 'c serif'), T.p('이제는') - .2, .45); cue(T.p('이제는') - .2, 'pop');
  fade(el(sc, S('te_n'), 'left:340px;top:1720px;width:400px;background:var(--navy);color:#fff;font-size:42px', 'pill'), T.p('이제는') + .3);
 }},
 wb: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); DESK(sc, T);
  POP(el(sc, S('w_h'), 'top:540px;font-size:60px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  BADGE(sc, S('w_t'), 660, T.o(.1), 440);
  up(el(sc, HY(S('w_q')), 'left:60px;top:780px;width:960px;padding:46px 0;border-radius:36px;background:#fff;text-align:center;font-size:46px;line-height:1.5;font-weight:700;color:var(--navy);box-shadow:0 10px 30px rgba(30,58,95,.12)', 'abs'), T.p('누가') - .3);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:250px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:360px;font-size:64px;line-height:1.35', 'c h1'), T.o(.15));
  const t2 = T.p('복음의') - .4;
  const box = el(sc, '', `left:0;top:780px;width:${W}px;height:${H - 780}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  fade(el(sc, S('e_s'), 'top:840px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  MAP(sc, 910, true).forEach(c => up(c, t2 + .15));
  const hot = HOT(sc, 910, 0); up(hot, t2 + .15);
  POP(el(sc, S('e_now'), `left:${MAPX(0) + 42}px;top:1080px;width:100px;background:var(--honey2);color:var(--navy);font-size:32px`, 'pill'), t2 + .4, .35);
  up(el(sc, S('e_a'), 'top:1200px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1300px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1420px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1580px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','door','q','book','first','turn','ask','ans','tease','wb','end'];
