#!/bin/bash
# 결혼 쇼츠 agy 그림 줄 — img/agy-c*/prompt-<이름>.txt 마다 <이름>.jpg 하나(있으면 건너뜀 · 멱등)
# 그림 한도(429)에 걸리면 20분 기다렸다 다시 · 07:30 넘으면 멈추고 알림 · 다 그리면 알림 (12/9 밤 관리자 「agy와 상의해서 다 만들어줘」)
cd /home/beekorea/claude-artifacts/motion/cm-shorts/img || exit 1
SEND=/home/beekorea/scripts/telegram-send.py
LOG=/home/beekorea/claude-artifacts/motion/cm-shorts/draw-queue.log
while :; do
  left=0
  for p in agy-c5/prompt-*.txt agy-c4/prompt-*.txt agy-c3/prompt-*.txt agy-c2/prompt-*.txt; do  # 12/10 관리자 「그림들 비율좀 맞춰라」 → 8등신으로 다시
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
  # 12/10 관리자 「추천대로 가는데」 — 낮에도 멈추지 않고 한도가 풀릴 때까지 20분마다 다시(처음 막힐 때 한 번만 알림)
  [ -z "$TOLD" ] && { python3 $SEND --alert yellow 결혼쇼츠 "agy 그림 한도 — $left 장 남음, 20분마다 다시 시도" --detail "$(tail -3 $LOG)"; TOLD=1; }
  sleep 1200
done
