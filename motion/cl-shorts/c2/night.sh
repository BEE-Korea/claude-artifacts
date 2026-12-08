#!/usr/bin/env bash
# 2편 밤 작업(12/8 관리자 「알아서 해줘 … 난 잘게」): 00:30 Codex 한도 풀린 뒤 그림 2장 → 조립·렌더 → 텔레그램.
#   Codex 가 못 그리면 agy 그림판(이미 렌더한 out/cl-c2-agy-ko-short.mp4)을 보내고 🟡 알림. 다시 돌려도 된다(그림이 있으면 Codex 건너뜀).
set -u
R=$HOME/claude-artifacts; C=$R/motion/cl-shorts; D=$C/img/codex-c2; OUT=$C/out; LOG=$D/night.log
say(){ python3 ~/scripts/telegram-send.py "$@" >>"$LOG" 2>&1; }
until [ "$(date +%H%M)" -ge 0030 ] && [ "$(date +%H%M)" -lt 1200 ]; do sleep 30; done
echo "start $(date)" >>"$LOG"
if [ ! -s "$D/1-worship.png" ] || [ ! -s "$D/2-doctor.png" ]; then
  timeout 1800 codex exec --skip-git-repo-check -s workspace-write -C "$D" < "$D/prompt.txt" > "$D/codex.log" 2>&1; echo "codex exit $?" >>"$LOG"
fi
if [ -s "$D/1-worship.png" ] && [ -s "$D/2-doctor.png" ]; then
  python3 - "$D" "$C/img" <<'PY'
import sys; from PIL import Image
d,img=sys.argv[1],sys.argv[2]
for a,b in [("1-worship","c2-worship"),("2-doctor","c2-doctor")]:
    Image.open(f"{d}/{a}.png").convert("RGB").resize((1024,1536)).save(f"{img}/{b}.jpg",quality=92)
h=900; ims=[Image.open(f"{img}/{n}") for n in ["cover-001.jpg","c2-worship-agy.jpg","c2-worship.jpg","c2-doctor-agy.jpg","c2-doctor.jpg"]]
ims=[i.convert("RGB").resize((600,h)) for i in ims]; c=Image.new("RGB",(600*5+40,h),"white")
for k,i in enumerate(ims): c.paste(i,(k*610,0))
c.save(f"{d}/compare.jpg",quality=85)
PY
  cd "$C" && c2/assemble.sh >>"$LOG" 2>&1 && cd "$R" && \
  tools/make-motion.sh cl-c2 ko short "$OUT" >>"$LOG" 2>&1
  if [ -s "$OUT/cl-c2-ko-short.mp4" ] && [ "$OUT/cl-c2-ko-short.mp4" -nt "$D/2-doctor.png" ]; then
    say --photo "$D/compare.jpg" "2편 그림 비교 — 왼쪽부터: 학습서 표지 · 예배당(agy) · 예배당(Codex) · 의사(agy) · 의사(Codex). 영상에는 Codex 그림을 넣었습니다"
    say --file "$OUT/cl-c2-ko-short.mp4" "그리스도인의 삶 2편 첫판 — 느낌이 안 오는데, 제 믿음이 약한 걸까요? (Codex 그림 · 유튜브는 관리자 확인 뒤)"
    say "$(cat "$C/c2/youtube.txt")"
    echo "done codex $(date)" >>"$LOG"; exit 0
  fi
  say --alert yellow 그리스도인의삶쇼츠 "2편 Codex 그림판 렌더 실패" --todo "night.log 확인 — agy 그림판을 대신 보냄" --detail "$(tail -3 "$LOG")"
else
  say --alert yellow 그리스도인의삶쇼츠 "Codex 그림 못 받음 — agy 그림판을 보냄" --todo "아침에 Codex 다시 또는 agy 판 그대로" --detail "$(tail -3 "$D/codex.log" 2>/dev/null)"
fi
[ -s "$OUT/cl-c2-agy-ko-short.mp4" ] && say --file "$OUT/cl-c2-agy-ko-short.mp4" "그리스도인의 삶 2편 첫판 (agy 그림판) — 느낌이 안 오는데, 제 믿음이 약한 걸까요?" && say "$(cat "$C/c2/youtube.txt")"
echo "done agy-fallback $(date)" >>"$LOG"
