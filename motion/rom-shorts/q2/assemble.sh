#!/usr/bin/env bash
# rom-q2.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + q2/scenes.js + q2/build.js
cd "$(dirname "$0")/../.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e 's#<title>갈라디아서 — 질문 7</title>#<title>로마서 — 질문 2</title>#' -e 's#<meta name="description" content="[^"]*">#<meta name="description" content="로마서 과목 소개 쇼츠 2편 「성경을 더 많이 아는 사람, 더 안전할까?」 — 화면 글 rom-shorts/q2/scenes.js · 장면 q2/build.js · 기획 rom-shorts/최종기획.md (bee-intro 엔진)">#' -e 's#gal-q7#rom-q2#g'
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat rom-shorts/q2/scenes.js
sed -n '97,141p' $G; cat rom-shorts/q2/build.js; echo
sed -n '219,$p' $G | sed 's#gal-q7#rom-q2#g'; } > rom-q2.html && echo "→ motion/rom-q2.html"
