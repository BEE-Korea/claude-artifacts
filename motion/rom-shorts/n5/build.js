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
const UL2 = s => UL(s).replace('<u2>', '<span style="position:relative;color:var(--honey2)">').replace('</u2>', '<i data-ul2 style="position:absolute;left:0;right:0;bottom:-4px;height:10px;background:var(--honey2);border-radius:5px;transform-origin:left;opacity:0"></i></span>');
const REF = (sc, txt, top, t, w = 420) => fade(el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:var(--honey);color:#fff;font-size:38px`, 'pill'), t);
/* 「그럴 수 없느니라」 도장 — 비스듬한 꿀색 테두리 */
const STAMP = (sc, txt, css, t, size = 40) => { const e = el(sc, txt, `${css};border:5px solid var(--honey);color:var(--honey);border-radius:16px;padding:8px 0;text-align:center;font-size:${size}px;font-weight:900;background:rgba(255,255,255,.92)`, 'abs serif');
  tw(e, t, .3, {o:[0,1], s:[1.7,1], r:[-8,-8]}, 'out'); cue(t, 'pop'); return e; };
const DIM = (sc, a, t, d = .4) => fade(el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:rgba(30,58,95,${a})`, 'abs'), t, d);
/* 속마음 말풍선 — 흰 둥근 상자 + 아래 꼬리 */
const BUB2 = (sc, txt, x, top, w) => el(sc, `${txt}<i style="position:absolute;left:50%;bottom:-22px;margin-left:-16px;border:16px solid transparent;border-top:22px solid #fff;border-bottom:0"></i>`,
  `left:${x}px;top:${top}px;width:${w}px;padding:26px 0;border-radius:36px;background:#fff;text-align:center;font-size:44px;line-height:1.3;font-weight:900;color:var(--navy);box-shadow:0 10px 28px rgba(30,58,95,.18)`, 'abs serif');
const SCENES = {
 hook: { min: 2.6, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/pew2-full.jpg'); f.style.transformOrigin = '640px 1300px';
  tw(f, T.o(0), T.len - .25, {s:[1.12,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  BADGE(sc, S('h_t'), 170, T.o(0), 560);
  POP(el(sc, S('h_a'), 'top:290px;font-size:84px;font-weight:900;color:var(--navy)', 'c serif'), T.p('교회에') - .3, .45);
  POP(el(sc, HY(S('h_b')), 'top:400px;font-size:84px;font-weight:900;color:var(--navy)', 'c serif'), T.p('나랑') - .3, .45);
  POP(el(sc, S('h_c'), 'top:520px;font-size:84px;font-weight:900;color:var(--navy)', 'c serif'), T.p('있나요') - .3, .45);
 }},
 door: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/pew2-full.jpg'); f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.08]}, 'io');
  fade(el(sc, S('d_t'), 'left:340px;top:200px;width:400px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0));
  const tl = T.p('예배에') - .3, tr = T.p('아직도') - .3;
  POP(BUB2(sc, S('d_l'), 300, 330, 660), tl, .4); cue(tl, 'pop');
  POP(BUB2(sc, S('d_r'), 40, 530, 700), tr, .4); cue(tr, 'pop');
 }},
 rome: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, 'rom-shorts/img/scroll-full.jpg'); f.style.transformOrigin = '640px 1300px'; tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  up(el(sc, S('r_t'), 'top:200px;font-size:66px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  fade(el(sc, S('r_ref'), 'top:300px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), T.o(.3));
  const P = (k, x, y, t) => { const e = el(sc, S(k), `left:${x}px;top:${y}px;width:420px;background:#fff;color:var(--navy);font-size:44px;padding:24px 0;box-shadow:0 8px 24px rgba(30,58,95,.12)`, 'pill'); POP(e, t, .35); cue(t, 'pop'); };
  P('r_a', 90, 400, T.p('고기') - .2); P('r_b', 570, 400, T.p('채소') - .2);
  P('r_c', 90, 540, T.p('날을') - .2); P('r_d', 570, 540, T.p('안 지키') - .2);
 }},
 line: { min: 4, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  POP(el(sc, S('l_a'), 'top:330px;font-size:110px;font-weight:900;color:var(--honey2)', 'c serif'), T.o(.02), .4);
  up(el(sc, HON(S('l_b')), 'top:500px;font-size:66px;line-height:1.35;font-weight:900;color:#fff', 'c serif'), T.p('성경이') - .2);
  const n = el(sc, S('l_n'), 'left:90px;top:760px;width:900px;padding:34px 0;border-radius:30px;background:rgba(255,255,255,.1);text-align:center;font-size:36px;line-height:1.5;font-weight:700;color:rgba(255,255,255,.9)', 'abs');
  tw(n, T.p('바울이') - .2, .4, {o:[0,1], y:[30,0]}, 'out');
 }},
 both: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  up(el(sc, HY(S('b_a')), 'top:180px;font-size:64px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.05));
  REF(sc, S('b_ref'), 300, T.p('먹는 자는') - .3, 320);
  const v = el(sc, UL2(S('b_v')), 'top:410px;font-size:72px;line-height:1.38;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('먹는 자는') - .1, .03);
  const t1 = T.p('업신여기지') + .1, t2 = T.p('비판하지') + .1;
  wipe(v.querySelector('[data-ul]'), t1, .5); wipe(v.querySelector('[data-ul2]'), t2, .5);
  const tg = T.p('이는') - .2;
  up(el(sc, S('b_g'), 'top:880px;font-size:52px;font-weight:900;color:var(--honey)', 'c serif'), tg);
  const px = (x, k, t) => { POP(el(sc, S(k), `left:${x}px;top:1060px;width:360px;background:#d9d3cb;color:var(--navy);font-size:56px;padding:20px 0`, 'pill'), t, .35); cue(t, 'pop'); };
  px(150, 'b_x1', tg + .5); px(570, 'b_x2', tg + .8);
 }},
 q: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  REF(sc, S('q_ref'), 190, T.o(0), 340);
  const v = el(sc, ULN(S('q_v')), 'top:300px;font-size:80px;line-height:1.35;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.o(.1), .035);
  wipe(v.querySelector('[data-ul]'), T.p('형제') + .1, .5);
  fade(el(sc, S('q_j'), 'top:760px;font-size:44px;font-weight:700;color:var(--navy)', 'c'), T.p('우리가') - .2);
  const ts = T.p('안 맞는') - .2;
  POP(el(sc, HY(S('q_s')), 'top:900px;font-size:92px;line-height:1.3;font-weight:900;color:var(--navy)', 'c serif'), ts, .45); cue(ts, 'pop');
  fade(el(sc, S('q_n'), 'top:1180px;font-size:32px;font-weight:700;color:var(--mute)', 'c'), ts + .6);
  cue(T.o(T.len - XF), 'break');
 }},
 accept: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  fade(el(sc, S('a_a'), 'top:200px;font-size:40px;font-weight:700;color:rgba(255,255,255,.85)', 'c'), T.o(.05));
  MAP(sc, 290, true).forEach(c => fade(c, T.o(0), .2));
  for (let i = 0; i < 4; i++) { const t = T.o(.3) + i * .35; tw(HOT(sc, 290, i), t, .3, {o:[0,1], s:[1.15,1]}, 'back'); cue(t, 'tick'); }
  const tso = T.p('그러므로') - .25;
  const g = FULL(sc, 'rom-shorts/img/together-full.jpg'); g.style.transformOrigin = '640px 1300px'; tw(g, tso, .4, {o:[0,1]}, 'out'); tw(g, tso, T.o(T.len) - tso - .3, {s:[1.08,1.0]}, 'out'); cue(tso, 'boom');
  MAP(sc, 200).forEach(c => fade(c, tso, .2)); [0,1,2,3].forEach(i => fade(HOT(sc, 200, i), tso, .2));
  tw(HOT(sc, 200, 4), tso + .3, .4, {o:[0,1], s:[1.3,1]}, 'back');
  POP(el(sc, S('a_so'), 'top:370px;font-size:90px;font-weight:900;color:var(--honey)', 'c serif'), tso + .1, .45);
  REF(sc, S('a_ref'), 495, tso + .3, 340);
  const v = el(sc, ULN(S('a_v')), 'top:585px;font-size:64px;line-height:1.36;font-weight:900;color:var(--navy)', 'c serif'); chars(v, T.p('그리스도께서') - .1, .03);
  wipe(v.querySelector('[data-ul]'), T.p('서로') + .1, .5);
 }},
 end: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  fade(el(sc, S('g_t'), 'left:290px;top:200px;width:500px;background:var(--navy);color:#fff;font-size:40px', 'pill'), T.o(0), .2);
  POP(el(sc, HY(S('g_q')), 'top:300px;font-size:62px;line-height:1.35', 'c h1'), T.o(.15));
  fade(el(sc, S('g_g'), 'top:600px;font-size:27px;line-height:1.45;font-weight:700;color:var(--mute)', 'c'), T.o(.6));
  const t2 = T.p('복음의') - .4;
  const box = el(sc, '', `left:0;top:780px;width:${W}px;height:${H - 780}px;background:var(--navy)`, 'abs'); tw(box, t2, .4, {o:[0,1], y:[120,0]}, 'out');
  fade(el(sc, S('e_s'), 'top:840px;font-size:34px;color:rgba(255,255,255,.7)', 'c'), t2 + .1);
  [0,1,2,3,4].forEach(i => up(HOT(sc, 910, i), t2 + .15 + i * .12));
  up(el(sc, S('e_a'), 'top:1200px;font-size:66px;font-weight:900;color:#fff', 'c serif'), t2 + .35);
  up(el(sc, S('e_c'), 'top:1300px;font-size:44px;color:var(--honey2);font-weight:700', 'c'), t2 + .5);
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%;filter:brightness(0) invert(1)">', `left:${W/2-200}px;top:1420px;width:400px`, 'abs'), t2 + .6, .5);
  fade(el(sc, S('e_url'), 'top:1580px;font-size:46px;color:var(--honey2);font-weight:700;letter-spacing:1px', 'c'), t2 + .7);
 }}
};
const ORDER = ['hook','door','rome','line','both','q','accept','end'];
