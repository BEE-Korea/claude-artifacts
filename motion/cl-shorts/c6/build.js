const SCENES = {
 hook: { min: 4, tin: 'fade', lead: 1.0, build(sc, T) {
  PIC(sc, T, 'c6-table.jpg'); TOPFADE(sc, 760);
  BADGE(sc, S('h_t'), 150, T.o(0), 460);
  up(el(sc, S('h_a'), 'top:250px;font-size:58px;font-weight:900;color:var(--mute)', 'c serif'), T.p('전도하려') - .2);
  POP(el(sc, S('h_b'), 'top:340px;font-size:66px;font-weight:900;color:var(--navy)', 'c serif'), T.p('가족과') - .3, .45);
  POP(el(sc, HY(S('h_c')), 'top:450px;font-size:80px;line-height:1.2;font-weight:900;color:var(--navy)', 'c serif'), T.p('평범한') - .3, .45);
  cue(T.o(T.len - XF), 'break');
 }},
 who: { min: 8, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--cream)');
  QC(sc, 'w_q', 200, 54, T.o(.05));
  QC(sc, 'w_q2', 500, 54, T.p('그러나 신약') - .3);
  fade(el(sc, S('w_src'), 'top:690px;font-size:30px;font-weight:700;color:var(--mute)', 'c'), T.p('그러나 신약') + .4);
  const tr = T.p('에베소서') - .3;
  REF(sc, S('w_ref'), 900, tr, 360);
  const v = el(sc, UL(S('w_v')), 'top:1000px;font-size:54px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, tr + .1, .4);
  wipe(v.querySelector('[data-ul]'), T.p('봉사의') - .1, .6);
 }},
 target: { min: 7, tin: 'dip', build(sc, T) {
  BG(sc, 'var(--navy)'); cue(T.o(0), 'boom');
  fade(el(sc, S('t_t'), 'left:240px;top:260px;width:600px;background:var(--honey);color:#fff;font-size:38px', 'pill'), T.o(0), .2);
  QN(sc, 't_q', 400, 54, T.p('사람들은') - .3);
  const a = el(sc, `<span style="position:relative">${S('t_a')}<i class="strike"></i></span>`, 'left:150px;top:1020px;width:360px;background:rgba(255,255,255,.14);color:#fff;font-size:46px;padding:20px 0', 'pill');
  const b = el(sc, S('t_b'), 'left:570px;top:1020px;width:360px;background:var(--honey);color:#fff;font-size:46px;padding:20px 0', 'pill');
  const ta = T.p('전도의 대상') - .2; POP(a, ta); cue(ta, 'pop');
  tw(a.querySelector('.strike'), ta + .7, .4, {o:[0,1], sx:[0,1]}, 'io');
  POP(b, ta + 1.0); cue(ta + 1.0, 'pop');
 }},
 serve: { min: 7, tin: 'dip', build(sc, T) {
  PIC(sc, T, 'c6-soup.jpg', 1.0, 1.1, '540px 1300px'); TOPFADE(sc, 980);
  QC(sc, 's_q', 160, 48, T.o(.05));
  const c = (k, x, t, bg) => { const e = el(sc, S(k), `left:${x}px;top:640px;width:260px;background:${bg};color:#fff;font-size:50px;padding:18px 0`, 'pill'); POP(e, t); cue(t, 'pop'); };
  const t1 = T.p('복음 증거와') - .3;
  c('s_1', 170, t1, 'var(--navy)'); c('s_2', 650, t1 + .4, 'var(--honey)');
  up(el(sc, S('s_n'), 'left:440px;top:650px;width:200px;font-size:46px;font-weight:900;color:var(--navy);text-align:center', 'abs serif'), T.p('둘 다') - .2);
 }},
 jesus: { min: 7, tin: 'dip', build(sc, T) {
  PIC(sc, T, 'c6-feet.jpg', 1.0, 1.06, '540px 1400px'); TOPFADE(sc, 620);  // 막 10:45 = 발을 씻기시는 예수님(Codex 12/9) · 끝 화면은 이 과 표지 cover-035
  REF(sc, S('j_ref'), 150, T.o(0), 380);
  const v = el(sc, UL(S('j_v')), 'top:250px;font-size:48px;line-height:1.5;font-weight:900;color:var(--navy)', 'c serif'); fade(v, T.o(.1), .4);
  wipe(v.querySelector('[data-ul]'), T.p('도리어') - .1, .5);
  const n = el(sc, HON(S('j_q')), 'left:60px;top:1640px;width:960px;background:var(--navy);color:#fff;font-size:34px;line-height:1.5;padding:20px 0;border-radius:28px', 'pill'); POP(n, T.p('그 은혜를') - .2); cue(T.p('그 은혜를') - .2, 'boom');
 }},
 end: ENDSC('cover-035.jpg', 64, -420)
};
const ORDER = ['hook','who','target','serve','jesus','end'];
