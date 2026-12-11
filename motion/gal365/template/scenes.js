/* ═════════ 복음과 365일 — 매일 같은 틀 (2026-12-08) ═════════
   여섯 장면: hook(여는 물음) → verse(오늘의 말씀) → book(학습서 한 줄) → reflect(학습서가 묻습니다) → step(오늘 한 걸음) → end
   글은 STR(그날 days/NNN.json 에서 build.py 가 넣는다)만 바뀌고, 이 파일은 365일 같다.
   틀을 고치면 모든 날이 같이 바뀐다 — 고친 뒤 이미 만든 날을 다시 렌더할지 먼저 정한다. */
const IMG = f => 'gal365/img/' + (S('imgdir') || '') + f;   /* imgdir = 그림 묶음 폴더(예: 'agy/') — build.py --img */
const BG = (sc, col) => el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:${col}`, 'abs');
const POP = (e, t, d = .4) => tw(e, t, d, {o:[0,1], s:[1.15,1]}, 'out');
const FULL = (sc, src, dx = -100) => el(sc, `<img src="${src}" alt="" style="width:1280px;height:1920px;display:block">`, `left:${dx}px;top:0;width:1280px;height:1920px;transform-origin:640px 1300px`, 'abs');
const HY = s => s.replace(/<em>/g, '<em style="color:var(--honey)">');
const HON = s => s.replace(/<em>/g, '<em style="color:var(--honey2)">');
const PILL = (sc, txt, top, w, bg = 'var(--navy)', fs = 36) => el(sc, txt, `left:${(W - w) / 2}px;top:${top}px;width:${w}px;background:${bg};color:#fff;font-size:${fs}px`, 'pill');
const LINES = s => s.split('<br>').length;
/* 출처 두 줄 = 위에 어디서(학습서·성경 자리) · 아래에 무슨 말(“인용”·(풀이)). 데이터는 한 줄 그대로, 나누기는 여기서(12/9 관리자) */
const SRC = s => {
  const i = s.search(/[“(]/);
  if (i <= 0) return `<span style="display:block">${s}</span>`;
  const head = s.slice(0, i).replace(/\s*·\s*$/, '').trim();
  return `<span style="display:block;font-size:24px">${head}</span><span style="display:block;margin-top:6px;color:var(--navy)">${s.slice(i)}</span>`;
};
/* 쇼츠는 위 ~200px(검색)·아래 ~450px(제목·버튼)을 가린다 → 글 묶음은 그 사이(SAFE_T~SAFE_B)의 가운데에 둔다.
   12/11 관리자 「위 아래 균형이 안 맞는다」 — 말씀·물음·학습서가 위 15~35%에 몰리고 아래 60%가 비어 있었다(1~10편 전부) */
const SAFE_T = 230, SAFE_B = 1470;
const MID = h => Math.max(SAFE_T, Math.round((SAFE_T + SAFE_B - h) / 2));
/* 학습서 띠: 글 묶음 키에 맞춰 띠 높이를 정하고(560~840), 그림은 사람·물건이 있는 높이(그림 62% 자리)를 띠 가운데에 둔다.
   옛 판은 그림 아래쪽(60~95%)만 보여 서 있는 사람 머리가 잘렸다(1·2·8·10편) — STYLE.md 「위 40% 비움 · 물건은 아래 절반」과 짝 */
/* 말씀 글자 크기: 줄 수에 맞춘다(가로 잘림은 tools/check-clip.cjs 로 확인) */
const VSIZE = n => n <= 3 ? 76 : n <= 4 ? 70 : n <= 5 ? 64 : n <= 6 ? 60 : 54;
const SCENES = {
 hook: { min: 3, tin: 'fade', lead: 1.0, build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, IMG('sky-full.jpg'));
  tw(f, T.o(0), T.len - .25, {s:[1.1,1.0]}, 'out'); cue(T.o(0), 'whoosh');
  fade(PILL(sc, S('chip'), 170, 520), T.o(0));
  const n = LINES(S('title')), fs = n <= 2 ? 92 : 80;
  POP(el(sc, HY(S('title')), `top:300px;font-size:${fs}px;line-height:1.3;font-weight:900;color:var(--navy)`, 'c serif'), T.o(.25), .5); cue(T.o(.25), 'pop');
  fade(el(sc, S('ref'), `top:${300 + n * fs * 1.3 + 40}px;font-size:40px;font-weight:700;color:var(--mute)`, 'c'), T.o(.6));
 }},
 verse: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  const n = LINES(S('verse')), fs = VSIZE(n), y0 = MID(120 + n * fs * 1.42 + 50 + 34);
  fade(PILL(sc, S('ref'), y0, 420, 'var(--honey)', 38), T.o(0));
  const v = el(sc, S('verse'), `top:${y0 + 120}px;font-size:${fs}px;line-height:1.42;font-weight:900;color:var(--navy)`, 'c serif');
  chars(v, T.o(.15), Math.min(.035, (T.len - 1.6) / Math.max(1, S('verse').replace(/<br>/g, '').length)));
  fade(el(sc, '성경전서 개역개정판 ⓒ 대한성서공회', `top:${y0 + 120 + n * fs * 1.42 + 50}px;font-size:26px;font-weight:500;color:var(--mute)`, 'c'), T.o(.4));
 }},
 book: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--cream)');
  /* 글 묶음 키를 먼저 잰다: 핵심 문장 + 상자들 + 출처 */
  const kl = LINES(S('key')), pts = S('points');
  let body = kl * 96 + 74;
  pts.forEach((p, i) => { if (i) body += 62; body += LINES(p.text) * 60 + 44 + 18; });
  body += 30 + 40;
  const band = Math.max(560, Math.min(840, SAFE_B - body - 30));
  const off = Math.round(1620 * 0.62 - band / 2);
  const b = el(sc, `<img src="${IMG(S('img'))}" alt="" style="width:1080px;display:block;margin-top:-${off}px">`, `left:0;top:0;width:${W}px;height:${band}px;overflow:hidden`, 'abs');
  tw(b.firstChild, T.o(0), T.len - .25, {s:[1.0,1.05]}, 'io');
  el(sc, '', `left:0;top:${band - 160}px;width:${W}px;height:170px;background:linear-gradient(180deg,rgba(249,247,244,0),var(--cream))`, 'abs');
  fade(PILL(sc, '학습서 한 줄', 120, 300, 'var(--navy)', 32), T.o(0));
  const k0 = band + 30;
  POP(el(sc, HY(S('key')), `top:${k0}px;font-size:74px;font-weight:900;color:var(--navy)`, 'c serif'), T.o(.1), .45); cue(T.o(.1), 'pop');
  let top = k0 + 170 + (kl - 1) * 96;   // 핵심 문장이 두 줄이면 상자를 내린다
  pts.forEach((p, i) => {
   const t = Math.max(T.o(.6), T.p(p.at) - .2);
   if (i) { const a = el(sc, S('sep') || '↓', `top:${top - 6}px;font-size:46px;font-weight:900;color:var(--honey)`, 'c'); fade(a, t - .1, .3); top += 62; }
   const n = LINES(p.text);
   const e = el(sc, HY(p.text), `left:120px;top:${top}px;width:840px;padding:22px 0;background:#fff;color:var(--navy);font-size:46px;line-height:1.3;white-space:nowrap`, 'pill serif');
   e.style.borderRadius = '32px'; e.style.boxShadow = '0 8px 24px rgba(30,58,95,.12)';
   tw(e, t, .4, {o:[0,1], y:[24,0]}, 'out'); cue(t, 'tick');
   top += n * 60 + 44 + 18;
  });
  fade(el(sc, S('book_src'), `top:${top + 30}px;font-size:28px;font-weight:700;color:var(--mute)`, 'c'), T.o(.8));
 }},
 reflect: { min: 5, tin: 'cut', build(sc, T) {
  BG(sc, 'var(--navy)');
  /* 학습서 물음을 그대로 쓰면 「학습서가 묻습니다」 · 학습서 풀이에서 뽑아 내가 쓴 물음이면 reflect_label=「오늘의 물음」(학습서 물음인 척하지 않는다) */
  const n = LINES(S('reflect')), fs = n <= 3 ? 76 : n <= 4 ? 70 : 62, y0 = MID(120 + n * fs * 1.4 + 50 + 36);
  fade(el(sc, S('reflect_label') || '학습서가 묻습니다', `top:${y0}px;font-size:44px;font-weight:700;color:var(--honey2)`, 'c'), T.o(.05));
  const q = el(sc, HON(S('reflect')), `top:${y0 + 120}px;font-size:${fs}px;line-height:1.4;font-weight:900;color:#fff`, 'c serif');
  tw(q, Math.max(T.o(.4), T.p(S('reflect_at')) - .2), .6, {o:[0,1], y:[30,0]}, 'out');
  fade(el(sc, S('reflect_src'), `top:${y0 + 120 + n * fs * 1.4 + 50}px;font-size:28px;font-weight:700;color:rgba(255,255,255,.6)`, 'c'), T.o(1));
 }},
 step: { min: 5, tin: 'fade', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, IMG(S('img'))); tw(f, T.o(0), T.len - .25, {s:[1.0,1.06]}, 'io');
  el(sc, '', `left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(180deg,rgba(249,247,244,.92) 0%,rgba(249,247,244,.82) 45%,rgba(249,247,244,0) 75%)`, 'abs');
  fade(PILL(sc, '오늘 한 걸음', 200, 360, 'var(--honey)', 40), T.o(0));
  const n = LINES(S('step'));
  up(el(sc, HY(S('step')), 'top:330px;font-size:64px;line-height:1.42;font-weight:900;color:var(--navy)', 'c serif'), Math.max(T.o(.4), T.p(S('step_at')) - .3));
  /* 출처는 SRC 가 두 줄로(어디서/무슨 말). 인용이 길어 또 꺾이면 고르게(balance)·낱말 단위로(keep-all). 외톨이 줄은 check-stills 가 잡는다(12/9) */
  fade(el(sc, SRC(S('step_src')), `top:${330 + n * 64 * 1.42 + 40}px;left:90px;right:90px;white-space:normal;text-wrap:balance;word-break:keep-all;font-size:26px;line-height:1.5;font-weight:700;color:var(--mute)`, 'c'), T.o(1));
 }},
 end: { min: 4.5, tin: 'fade', build(sc, T) {
  BG(sc, 'var(--cream)'); const f = FULL(sc, IMG('sky-full.jpg')); tw(f, T.o(0), T.len - .25, {s:[1.0,1.05]}, 'io');
  up(el(sc, '복음과 365일', 'top:300px;font-size:104px;font-weight:900;color:var(--navy)', 'c serif'), T.o(.1));
  const d = S('day'), x0 = 140, w = 800;
  fade(el(sc, `<b style="color:var(--honey)">${d}</b> / 365일`, 'top:460px;font-size:44px;font-weight:900;color:var(--navy)', 'c'), T.o(.35));
  const tr = el(sc, '<i></i>', `left:${x0}px;top:540px;width:${w}px`, 'track'); fade(tr, T.o(.35), .3);
  tr.firstChild.style.width = Math.max(1.2, d / 365 * 100) + '%';
  tw(tr.firstChild, T.o(.5), .8, {sx:[0,1]}, 'out'); tr.firstChild.style.transformOrigin = 'left';
  fade(el(sc, S('book_line'), 'top:600px;font-size:38px;font-weight:700;color:var(--mute)', 'c'), T.o(.6));
  up(el(sc, S('next'), `left:${(W - 560) / 2}px;top:700px;width:560px;background:#fff;color:var(--navy);font-size:40px;box-shadow:0 8px 24px rgba(30,58,95,.12)`, 'pill'), T.o(.9));
  up(el(sc, '<img src="bee-logo.png" alt="" style="width:100%">', `left:${W / 2 - 150}px;top:850px;width:300px`, 'abs'), T.o(1.1), .5);
  /* 주 1회(7일째마다) 소그룹 안내 — group 이 있는 날만 · 밝은 하늘 위라 흰 상자(12/9 — 주황 글자가 안 읽힘) */
  if (S('group')) up(el(sc, HY(S('group')), 'left:110px;top:1000px;width:860px;padding:22px 24px;background:rgba(255,255,255,.92);border-radius:28px;box-shadow:0 8px 24px rgba(30,58,95,.12);font-size:36px;line-height:1.45;font-weight:700;color:var(--navy)', 'c'), T.o(1.4));
 }}
};
const ORDER = ['hook', 'verse', 'book', 'reflect', 'step', 'end'];
