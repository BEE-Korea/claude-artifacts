#!/usr/bin/env bash
# 그리스도인의 삶 4~7편 한 번에 (12/9 관리자 「나머지도 만들어 보자」): 편마다 녹음 → 받아쓰기 대조 → 조립 → 장면 넘침 → 렌더 → 텔레그램.
#   사용: make-rest.sh 4 5 6 7  · 다시 돌려도 된다(녹음된 줄은 narrate.py 가 건너뛰고, 렌더된 편은 건너뜀). 유튜브는 관리자 확인 뒤.
#   Gemini 목소리 하루 100회 한도(태평양 자정 = 17:00 KST 풀림)에 걸리면 🟡 알림 후 멈춤 → 다음 날 다시.
set -u
R=$HOME/claude-artifacts; M=$R/motion; C=$M/cl-shorts; OUT=$C/out; LOG=$C/make-rest.log
say(){ python3 ~/scripts/telegram-send.py "$@" >>"$LOG" 2>&1; }
declare -A TITLE=([4]='「오래 기도했는데, 응답이 없습니다」' [5]='「이유를 모르겠는 고난」' [6]='「전도하려 할수록 멀어집니다」' [7]='「또 같은 죄에 넘어졌습니다」')
for N in "$@"; do
  A=$M/audio/cl-c$N/ko; MP4=$OUT/cl-c$N-ko-short.mp4
  echo "== $N $(date +%T)" >>"$LOG"
  if [ -s "$MP4" ] && [ "$MP4" -nt "$M/cl-c$N.script.json" ] && [ "$MP4" -nt "$C/c$N/build.js" ]; then echo "$N 렌더 있음" >>"$LOG"; continue; fi
  cd "$R" && NARR_TEMPO=1.16 GEMINI_BUDGET_WON=3600 timeout 1500 python3 -u tools/narrate.py motion/cl-c$N.script.json ko gemini Kore >>"$LOG" 2>&1
  if grep -q '"_fake"' "$M/cl-c$N.narr-ko.js" 2>/dev/null || [ ! -s "$A/end.wav" ]; then
    say --alert yellow 그리스도인의삶쇼츠 "${N}편 녹음 못 함" --todo "Gemini 목소리 한도면 17시 뒤 make-rest.sh $* 다시" --detail "$(grep -E '429|Error|Over|quota' "$LOG" | tail -2 | cut -c1-300)"
    exit 1
  fi
  python3 - "$M/cl-c$N.script.json" "$A" >>"$LOG" 2>&1 <<'PY'
import json, sys, subprocess, difflib, re, os
s = json.load(open(sys.argv[1]))["ko"]; key = open(os.path.expanduser("~/.keys/groq")).read().strip()
norm = lambda t: re.sub(r"[^가-힣0-9a-zA-Z]", "", t)
rows = []
for k, v in s.items():
    t = v["text"] if isinstance(v, dict) else v
    r = subprocess.run(["curl", "-s", "https://api.groq.com/openai/v1/audio/transcriptions", "-H", f"Authorization: Bearer {key}",
                        "-F", f"file=@{sys.argv[2]}/{k}.wav", "-F", "model=whisper-large-v3", "-F", "language=ko"], capture_output=True, text=True)
    h = json.loads(r.stdout).get("text", "")
    q = difflib.SequenceMatcher(None, norm(t), norm(h)).ratio()
    rows.append(f"{'⚠️' if q < .85 else '✅'} {k} {q:.2f} | {h}")
open(os.path.join(sys.argv[2], "_whisper.txt"), "w").write("\n".join(rows) + "\n"); print("\n".join(rows))
PY
  bash "$C/assemble.sh" $N "${TITLE[$N]}" >>"$LOG" 2>&1
  cd "$R" && N=cl-c$N node /tmp/claude-1000/cl1/still.cjs >"$C/c$N/_check.txt" 2>&1
  grep -q '"over":\[\]' "$C/c$N/_check.txt" || say --alert yellow 그리스도인의삶쇼츠 "${N}편 장면 시간 넘침" --todo "Claude 세션에서 c$N/build.js 손보기" --detail "$(head -c 300 "$C/c$N/_check.txt")"
  tools/make-motion.sh cl-c$N ko short "$OUT" >>"$LOG" 2>&1
  if [ -s "$MP4" ] && [ "$MP4" -nt "$A/end.wav" ]; then
    say --file "$MP4" "그리스도인의 삶 ${N}편 첫판 — ${TITLE[$N]} (Codex 그림 · 유튜브는 관리자 확인 뒤)"
    say "${N}편 받아쓰기 대조 (⚠️ = 다시 들어 볼 줄)
$(cat "$A/_whisper.txt")"
  else
    say --alert red 그리스도인의삶쇼츠 "${N}편 렌더 실패" --todo "Claude 세션에서 make-rest.log 확인" --detail "$(tail -3 "$LOG")"; exit 1
  fi
done
echo "done $* $(date +%T)" >>"$LOG"
