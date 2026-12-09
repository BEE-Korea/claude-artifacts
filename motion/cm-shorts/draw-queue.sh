#!/bin/bash
# 결혼 쇼츠 agy 그림 줄 — img/agy-c*/prompt-<이름>.txt 마다 <이름>.jpg 하나(있으면 건너뜀 · 멱등)
# 그림 한도(429)에 걸리면 20분 기다렸다 다시 · 07:30 넘으면 멈추고 알림 · 다 그리면 알림 (12/9 밤 관리자 「agy와 상의해서 다 만들어줘」)
cd /home/beekorea/claude-artifacts/motion/cm-shorts/img || exit 1
SEND=/home/beekorea/scripts/telegram-send.py
LOG=/home/beekorea/claude-artifacts/motion/cm-shorts/draw-queue.log
while :; do
  left=0
  for p in agy-c[4-9]/prompt-*.txt agy-c3/prompt-*.txt; do  # 3편 clear 는 덤이라 맨 뒤
    d=$(dirname "$p"); n=$(basename "$p" .txt); n=${n#prompt-}
    [ -f "$d/$n.jpg" ] && continue
    left=$((left+1))
    echo "$(date '+%F %T') ▶ $d/$n" >> $LOG
    (cd "$d" && timeout 1500 agy -p "$(cat prompt-$n.txt)" --dangerously-skip-permissions --add-dir "$PWD" > "agy-$n.log" 2>&1)
    if [ -f "$d/$n.jpg" ]; then echo "$(date '+%F %T') ✅ $d/$n" >> $LOG; left=$((left-1)); continue; fi
    if grep -qiE "429|exhausted|quota" "$d/agy-$n.log"; then echo "$(date '+%F %T') ⏸ 한도 — 20분 뒤" >> $LOG; break; fi
    echo "$(date '+%F %T') ⚠️ $d/$n 실패(한도 아님)" >> $LOG
  done
  [ $left -eq 0 ] && { python3 $SEND --alert ok 결혼쇼츠 "agy 그림 줄 끝" --detail "$(tail -5 $LOG)"; exit 0; }
  if [ "$(date +%H%M)" -ge 0730 ] && [ "$(date +%H%M)" -lt 2300 ]; then python3 $SEND --alert yellow 결혼쇼츠 "agy 그림 $left 장 남음 — 한도" --todo "관리자 확인 뒤 다시" --detail "$(tail -5 $LOG)"; exit 1; fi
  sleep 1200
done
