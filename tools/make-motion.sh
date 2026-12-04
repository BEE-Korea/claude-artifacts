#!/usr/bin/env bash
# 모션 영상 한 판 만들기:  tools/make-motion.sh <이름> <ko|en> <wide|short> [출력 폴더]
#   1) 화면 렌더(소리 없는 mp4 + 표지 json)  2) 소리 합성(soundtrack.py)  3) 합치기
#   + 웹 재생용 mp3 → motion/audio/<이름>/mix-<lang>-<fmt>.mp3 (HTML 이 같이 튼다)
# 내레이션은 먼저: python3 tools/narrate.py motion/<이름>.script.json <lang> <엔진> <목소리>
set -euo pipefail
cd "$(dirname "$0")/.."
NAME=$1 LANG_=$2 FMT=$3 OUT=${4:-/tmp/motion-out}
mkdir -p "$OUT"
BASE="$OUT/$NAME-$LANG_-$FMT"
node tools/render-motion.cjs "motion/$NAME.html" "$BASE.silent.mp4" --q "lang=$LANG_&fmt=$FMT"
# 수학 라이브러리 스레드 1개(12/4): VM 이 바쁘면 여러 스레드가 서로 기다리며 헛돌아 37분+ → 1개로 56초
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 python3 tools/soundtrack.py "$BASE.silent.mp4.json" "motion/audio/$NAME/$LANG_" "$BASE.wav"
ffmpeg -loglevel error -y -i "$BASE.silent.mp4" -i "$BASE.wav" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$BASE.mp4"
ffmpeg -loglevel error -y -i "$BASE.wav" -b:a 128k "motion/audio/$NAME/mix-$LANG_-$FMT.mp3"
rm -f "$BASE.silent.mp4" "$BASE.wav"
echo "→ $BASE.mp4 ($(du -h "$BASE.mp4" | cut -f1))"
