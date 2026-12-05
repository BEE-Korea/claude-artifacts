#!/usr/bin/env bash
# rom-q3.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + q3/scenes.js + q3/build.js
cd "$(dirname "$0")/../.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e 's#<title>갈라디아서 — 질문 7</title>#<title>로마서 — 질문 3</title>#' -e 's#<meta name="description" content="[^"]*">#<meta name="description" content="로마서 과목 소개 쇼츠 3편 「죄인에게 무죄를 선언하는 재판관?」 — 화면 글 rom-shorts/q3/scenes.js · 장면 q3/build.js · 기획 rom-shorts/최종기획.md (bee-intro 엔진)">#' -e 's#gal-q7#rom-q3#g'
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat rom-shorts/q3/scenes.js
sed -n '97,141p' $G; cat rom-shorts/q3/build.js; echo
sed -n '219,$p' $G | sed 's#gal-q7#rom-q3#g'; } > rom-q3.html && echo "→ motion/rom-q3.html"
