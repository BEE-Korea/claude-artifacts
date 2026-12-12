#!/usr/bin/env bash
# 홍보 쇼츠 한 편 = 한국어판 + 영어판 따로 (12/12 관리자 「하나씩 한국어/영어 각각 하나씩」)
#   사용: bee-shorts/make.sh 1 「이틀을 걸어와 무엇을 부탁했을까?」
#   순서: 조립 → 장면 넘침·가로 잘림(ko·en) → 렌더(ko·en) → 텔레그램. 녹음은 먼저(narrate.py · 받아쓰기 whisper.py) — 이 스크립트는 녹음하지 않는다
#   무거운 일이라 관리자 작업이 먼저(홈 규칙 #20): systemd-run --user -p CPUWeight=10 … 로 띄운다. 다시 돌려도 된다(덮어씀)
set -u
N=$1; Q=$2; R=$HOME/claude-artifacts; M=$R/motion; B=$M/bee-shorts; OUT=$B/out; LOG=$B/make.log
say(){ python3 ~/scripts/telegram-send.py "$@" >>"$LOG" 2>&1; }
mkdir -p "$OUT"; echo "== $N $(date '+%F %T')" >>"$LOG"
bash "$B/assemble.sh" $N "$Q" >>"$LOG" 2>&1
cd "$R" || exit 1
for L in ko en; do
  N=bee-s$N L=$L node "$B/still.cjs" >"$B/s$N/_check-$L.txt" 2>&1
  node tools/check-clip.cjs motion/bee-s$N.html lang=$L >>"$B/s$N/_check-$L.txt" 2>&1
  if ! grep -q '"over":\[\]' "$B/s$N/_check-$L.txt" || ! grep -q '가로 잘림 0건' "$B/s$N/_check-$L.txt"; then
    say --alert yellow 홍보쇼츠 "${N}편 $L 장면 검사 걸림 — 렌더는 계속" --todo "Claude 세션에서 s$N/_check-$L.txt 보고 build.js 손보기" --detail "$(head -c 400 "$B/s$N/_check-$L.txt")"
  fi
done
for L in ko en; do
  MP4=$OUT/bee-s$N-$L-short.mp4
  tools/make-motion.sh bee-s$N $L short "$OUT" >>"$LOG" 2>&1
  if [ -s "$MP4" ] && [ "$MP4" -nt "$M/bee-s$N.html" ]; then
    [ $L = ko ] && C="홍보 쇼츠 ${N}편 한국어판 첫판 — $Q" || C="홍보 쇼츠 ${N}편 영어판 첫판 (English) — $Q"
    say --file "$MP4" "$C (유튜브는 관리자 확인 뒤)"
  else
    say --alert red 홍보쇼츠 "${N}편 $L 렌더 실패" --todo "Claude 세션에서 bee-shorts/make.log 확인" --detail "$(tail -3 "$LOG")"
  fi
done
echo "done $N $(date '+%F %T')" >>"$LOG"
