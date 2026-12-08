#!/usr/bin/env bash
# cl-c1.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + c1/scenes.js + c1/build.js
cd "$(dirname "$0")/../.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e 's#<title>갈라디아서 — 질문 7</title>#<title>그리스도인의 삶 — 영적 성숙을 향한 여행 1</title>#' -e 's#<meta name="description" content="[^"]*">#<meta name="description" content="그리스도인의 삶 — 영적 성숙을 향한 여행 1편 「내 신앙, 그래프로 그리면 어떤 모양일까요?」 — 화면 글 cl-shorts/c1/scenes.js · 장면 c1/build.js · 기획 cl-shorts/round1/추천안.md (bee-intro 엔진)">#' -e 's#gal-q7#cl-c1#g'
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat cl-shorts/c1/scenes.js
sed -n '97,141p' $G; cat cl-shorts/c1/build.js; echo
sed -n '219,$p' $G | sed 's#gal-q7#cl-c1#g'; } > cl-c1.html && echo "→ motion/cl-c1.html"
