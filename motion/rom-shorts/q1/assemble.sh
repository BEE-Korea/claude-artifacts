#!/usr/bin/env bash
# rom-q1.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + q1/scenes.js + q1/build.js
cd "$(dirname "$0")/../.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e 's#<title>갈라디아서 — 질문 7</title>#<title>로마서 — 질문 1</title>#' -e 's#<meta name="description" content="[^"]*">#<meta name="description" content="로마서 과목 소개 쇼츠 1편 「나는 누구였고, 지금은 누구일까?」 — 화면 글 rom-shorts/q1/scenes.js · 장면 q1/build.js · 기획 rom-shorts/최종기획.md (bee-intro 엔진)">#' -e 's#gal-q7#rom-q1#g'
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat rom-shorts/q1/scenes.js
sed -n '97,141p' $G; cat rom-shorts/q1/build.js; echo
sed -n '219,$p' $G | sed 's#gal-q7#rom-q1#g'; } > rom-q1.html && echo "→ motion/rom-q1.html"
