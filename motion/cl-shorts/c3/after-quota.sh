#!/usr/bin/env bash
# 3편 이어 만들기 (12/9): 10:38 Gemini 목소리 모델 「하루 100회」 한도에 걸림(풀림 ≈ 17:00 KST).
#   17:05 부터 녹음(실패하면 20분마다 다시, 23시까지) → 받아쓰기 대조 → 조립 → 장면 넘침 검사 → 렌더 → 텔레그램.
#   다시 돌려도 된다(녹음된 줄은 narrate.py 가 건너뛴다). 막히면 🔴/🟡 텔레그램. 유튜브는 관리자 확인 뒤(여기서 올리지 않음).
set -u
R=$HOME/claude-artifacts; M=$R/motion; C=$M/cl-shorts; OUT=$C/out; LOG=$C/c3/after-quota.log; A=$M/audio/cl-c3/ko
say(){ python3 ~/scripts/telegram-send.py "$@" >>"$LOG" 2>&1; }
until [ "$(date +%H%M)" -ge 1705 ]; do sleep 30; done
echo "start $(date)" >>"$LOG"
ok=0
while [ "$(date +%H%M)" -lt 2300 ]; do
  cd "$R" && NARR_TEMPO=1.16 GEMINI_BUDGET_WON=3600 timeout 1200 python3 -u tools/narrate.py motion/cl-c3.script.json ko gemini Kore >>"$LOG" 2>&1
  if ! grep -q '"_fake"' "$M/cl-c3.narr-ko.js" && [ -s "$A/end.wav" ]; then ok=1; break; fi
  echo "narrate 아직 — 20분 뒤 $(date)" >>"$LOG"; sleep 1200
done
if [ $ok != 1 ]; then
  say --alert yellow 그리스도인의삶쇼츠 "3편 녹음 못 함 — Gemini 목소리 한도" --todo "내일 Claude 세션에서 c3/after-quota.sh 다시" --detail "$(grep -E '429|Error|Over' "$LOG" | tail -2)"
  exit 1
fi
# 받아쓰기 대조 (Groq whisper) — 줄마다 닮음 비율, 0.85 아래면 표시
python3 - "$M/cl-c3.script.json" "$A" >>"$LOG" 2>&1 <<'PY'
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
open(os.path.join(sys.argv[2], "_whisper.txt"), "w").write("\n".join(rows) + "\n")
print("\n".join(rows))
PY
cd "$C" && c3/assemble.sh >>"$LOG" 2>&1
cd "$R" && N=cl-c3 node /tmp/claude-1000/cl1/still.cjs >"$C/c3/_check.txt" 2>&1
grep -q '"over":\[\]' "$C/c3/_check.txt" || say --alert yellow 그리스도인의삶쇼츠 "3편 장면 시간 넘침" --todo "Claude 세션에서 build.js 손보기" --detail "$(head -c 300 "$C/c3/_check.txt")"
tools/make-motion.sh cl-c3 ko short "$OUT" >>"$LOG" 2>&1
if [ -s "$OUT/cl-c3-ko-short.mp4" ] && [ "$OUT/cl-c3-ko-short.mp4" -nt "$A/end.wav" ]; then
  say --file "$OUT/cl-c3-ko-short.mp4" "그리스도인의 삶 3편 첫판 — 이 결정이, 하나님의 뜻일까요? (Codex 그림 · 유튜브는 관리자 확인 뒤)"
  say "3편 받아쓰기 대조 (⚠️ = 다시 들어 볼 줄)
$(cat "$A/_whisper.txt")"
  say "$(cat "$C/c3/youtube.txt")"
  echo "done $(date)" >>"$LOG"; exit 0
fi
say --alert red 그리스도인의삶쇼츠 "3편 렌더 실패" --todo "Claude 세션에서 after-quota.log 확인" --detail "$(tail -3 "$LOG")"
exit 1
