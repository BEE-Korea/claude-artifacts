#!/usr/bin/env bash
# 그리스도인의 결혼 쇼츠 한 편씩: 녹음 → 받아쓰기 대조 → 조립 → 장면 넘침 → 렌더 → 텔레그램 (그삶 make-rest.sh 를 본뜸)
#   사용: make.sh 1 「결혼에도, 설계도가 있을까요?」  · 다시 돌려도 된다(녹음된 줄은 narrate.py 가 건너뜀). 유튜브는 관리자 확인 뒤.
#   Gemini 목소리 하루 100회 한도(17:00 KST 풀림)에 걸리면 🟡 알림 후 멈춤. 지갑 상한은 GEMINI_BUDGET_WON(부르는 쪽이 정함 — 관리자 승인 금액)
set -u
N=$1; Q=$2; R=$HOME/claude-artifacts; M=$R/motion; C=$M/cm-shorts; OUT=$C/out; LOG=$C/make.log
A=$M/audio/cm-c$N/ko; MP4=$OUT/cm-c$N-ko-short.mp4
say(){ python3 ~/scripts/telegram-send.py "$@" >>"$LOG" 2>&1; }
echo "== $N $(date +%T)" >>"$LOG"
cd "$R" && NARR_TEMPO=1.16 timeout 1500 python3 -u tools/narrate.py motion/cm-c$N.script.json ko gemini Kore >>"$LOG" 2>&1
if grep -q '"_fake"' "$M/cm-c$N.narr-ko.js" 2>/dev/null || [ ! -s "$A/end.wav" ]; then
  say --alert yellow 결혼쇼츠 "${N}편 녹음 못 함" --todo "Gemini 목소리 한도·지갑 상한이면 Claude 세션에서 다시" --detail "$(grep -E '429|Error|Over|quota|상한' "$LOG" | tail -2 | cut -c1-300)"
  exit 1
fi
python3 - "$M/cm-c$N.script.json" "$A" >>"$LOG" 2>&1 <<'PY'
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
bash "$C/assemble.sh" $N "$Q" >>"$LOG" 2>&1
cd "$R" && N=cm-c$N node /tmp/claude-1000/cl1/still.cjs >"$C/c$N/_check.txt" 2>&1
grep -q '"over":\[\]' "$C/c$N/_check.txt" || say --alert yellow 결혼쇼츠 "${N}편 장면 시간 넘침" --todo "Claude 세션에서 c$N/build.js 손보기" --detail "$(head -c 300 "$C/c$N/_check.txt")"
tools/make-motion.sh cm-c$N ko short "$OUT" >>"$LOG" 2>&1
if [ -s "$MP4" ] && [ "$MP4" -nt "$A/end.wav" ]; then
  say --file "$MP4" "그리스도인의 결혼 ${N}편 첫판 — $Q (유튜브는 관리자 확인 뒤)"
  say "결혼 ${N}편 받아쓰기 대조 (⚠️ = 다시 들어 볼 줄)
$(cat "$A/_whisper.txt")"
else
  say --alert red 결혼쇼츠 "${N}편 렌더 실패" --todo "Claude 세션에서 cm-shorts/make.log 확인" --detail "$(tail -3 "$LOG")"; exit 1
fi
echo "done $N $(date +%T)" >>"$LOG"
