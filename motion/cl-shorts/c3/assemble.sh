#!/usr/bin/env bash
# cl-c3.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + c3/scenes.js + c3/build.js
cd "$(dirname "$0")/../.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e 's#<title>갈라디아서 — 질문 7</title>#<title>그리스도인의 삶 — 영적 성숙을 향한 여행 3</title>#' -e 's#<meta name="description" content="[^"]*">#<meta name="description" content="그리스도인의 삶 — 영적 성숙을 향한 여행 3편 「느낌이 안 오는데, 제 믿음이 약한 걸까요?」 — 화면 글 cl-shorts/c3/scenes.js · 장면 c3/build.js · 대본 cl-shorts/round1/c3-대본-2차.md · round2/agy-1.md (bee-intro 엔진)">#' -e 's#gal-q7#cl-c3#g'
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat cl-shorts/c3/scenes.js
sed -n '97,141p' $G; cat cl-shorts/c3/build.js; echo
sed -n '219,$p' $G | sed 's#gal-q7#cl-c3#g'; } > cl-c3.html && echo "→ motion/cl-c3.html"
